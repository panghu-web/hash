import React, { useRef, useEffect } from 'react'

const ScrollView = React.forwardRef(
  (
    {
      children,
      height = 'auto',
      style = {},
      autoScroll = false,
      scrollSpeed = 1,
      ...rest
    },
    ref
  ) => {
    const containerRef = useRef(null)
    const isDown = useRef(false)
    const isDragging = useRef(false)
    const startX = useRef(0)
    const scrollLeft = useRef(0)
    const resumeScrollTimeout = useRef(null)

    const onMouseDown = e => {
      isDown.current = true
      isDragging.current = false
      startX.current = e.pageX - containerRef.current.offsetLeft
      scrollLeft.current = containerRef.current.scrollLeft
      document.body.style.userSelect = 'none'
    }
    const onMouseMove = e => {
      if (!isDown.current) return
      const x = e.pageX - containerRef.current.offsetLeft
      const walk = x - startX.current
      if (Math.abs(walk) > 5) isDragging.current = true
      containerRef.current.scrollLeft = scrollLeft.current - walk
    }
    const onMouseUp = () => {
      isDown.current = false
      setTimeout(() => {
        isDragging.current = false
      }, 0)
      document.body.style.userSelect = ''
      // 拖动结束后延迟一会再恢复自动滚动
      if (resumeScrollTimeout.current) clearTimeout(resumeScrollTimeout.current)
      resumeScrollTimeout.current = setTimeout(() => {
        isDragging.current = false
      }, 300)
    }

    const onTouchStart = e => {
      isDown.current = true
      isDragging.current = false
      // 兼容多指，只取第一个触点
      const touch = e.touches[0]
      startX.current = touch.pageX - containerRef.current.offsetLeft
      scrollLeft.current = containerRef.current.scrollLeft
    }
    const onTouchMove = e => {
      if (!isDown.current) return
      const touch = e.touches[0]
      const x = touch.pageX - containerRef.current.offsetLeft
      const walk = x - startX.current
      if (Math.abs(walk) > 5) isDragging.current = true
      containerRef.current.scrollLeft = scrollLeft.current - walk
    }
    const onTouchEnd = () => {
      isDown.current = false
      setTimeout(() => {
        isDragging.current = false
      }, 0)
      // 拖动结束后延迟一会再恢复自动滚动
      if (resumeScrollTimeout.current) clearTimeout(resumeScrollTimeout.current)
      resumeScrollTimeout.current = setTimeout(() => {
        isDragging.current = false
      }, 300)
    }

    // 自动滚动逻辑
    useEffect(() => {
      if (!autoScroll) return
      let frameId
      let scrollLeftCache = 0 // 用于累积小数
      const scroll = () => {
        if (!containerRef.current) return
        const el = containerRef.current
        // 只有内容超出容器时才滚动
        if (el.scrollWidth <= el.clientWidth) {
          frameId = requestAnimationFrame(scroll)
          return
        }
        // 拖动时不自动滚动
        if (isDown.current || isDragging.current) {
          // 拖动时同步缓存，保证拖动结束后从当前位置继续
          scrollLeftCache = el.scrollLeft
          frameId = requestAnimationFrame(scroll)
          return
        }
        if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 1) {
          el.scrollLeft = 0
          scrollLeftCache = 0
        } else {
          scrollLeftCache = (scrollLeftCache || el.scrollLeft) + scrollSpeed
          el.scrollLeft = scrollLeftCache
        }
        frameId = requestAnimationFrame(scroll)
      }
      frameId = requestAnimationFrame(scroll)
      return () => {
        if (frameId) cancelAnimationFrame(frameId)
        if (resumeScrollTimeout.current)
          clearTimeout(resumeScrollTimeout.current)
      }
    }, [autoScroll, scrollSpeed])

    return (
      <div
        ref={el => {
          containerRef.current = el
          if (typeof ref === 'function') ref(el)
          else if (ref) ref.current = el
        }}
        style={{
          overflowX: 'auto',
          overflowY: 'hidden',
          height,
          width: '100%',
          WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          ...style
        }}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        {...rest}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            width: 'max-content',
            height: '100%'
          }}
        >
          {React.Children.map(children, child =>
            React.isValidElement(child)
              ? React.cloneElement(child, { scrollDraggingRef: isDragging })
              : child
          )}
        </div>
        <style>
          {`
          /* 隐藏滚动条 */
          div::-webkit-scrollbar { display: none; }
        `}
        </style>
      </div>
    )
  }
)

export default ScrollView
