import { useEffect, useRef, useState } from 'react'

export default (
  initial = { left: 20, top: 100 },
  elementWidth = 60,
  onStick,
  onClick
) => {
  const [position, setPosition] = useState(initial)
  const positionRef = useRef(initial) // ✅ 存最新 position
  const ref = useRef(null)
  const dragging = useRef(false)
  const moved = useRef(false)
  const startPos = useRef({ x: 0, y: 0 })
  const dragThreshold = 3

  const updatePosition = newPos => {
    positionRef.current = newPos
    setPosition(newPos)
  }

  const handleDown = e => {
    dragging.current = true
    moved.current = false
    const clientX = e.clientX ?? e.touches?.[0]?.clientX
    const clientY = e.clientY ?? e.touches?.[0]?.clientY
    startPos.current = { x: clientX, y: clientY }

    const rect = ref.current?.getBoundingClientRect()
    if (rect) {
      const offsetX = clientX - rect.left
      const offsetY = clientY - rect.top
      ref.current._offset = { x: offsetX, y: offsetY }
    }
  }

  const handleMove = e => {
    if (!dragging.current) return
    const clientX = e.clientX ?? e.touches?.[0]?.clientX
    const clientY = e.clientY ?? e.touches?.[0]?.clientY

    const dx = clientX - startPos.current.x
    const dy = clientY - startPos.current.y
    if (Math.abs(dx) > dragThreshold || Math.abs(dy) > dragThreshold) {
      moved.current = true
    }

    const offset = ref.current?._offset || { x: 0, y: 0 }
    const newLeft = clientX - offset.x
    const newTop = clientY - offset.y
    const maxLeft = window.innerWidth - elementWidth
    const maxTop = window.innerHeight - (ref.current?.offsetHeight || 50)

    updatePosition({
      left: Math.max(0, Math.min(newLeft, maxLeft)),
      top: Math.max(0, Math.min(newTop, maxTop))
    })
  }

  const handleUp = () => {
    if (!dragging.current) return
    dragging.current = false

    if (moved.current) {
      const middle = window.innerWidth / 2
      const isLeft = positionRef.current.left < middle

      const scrollbarWidth =
        window.innerWidth - document.documentElement.clientWidth
      const finalLeft = isLeft
        ? 0
        : window.innerWidth - elementWidth - scrollbarWidth

      updatePosition({ left: finalLeft, top: positionRef.current.top })

      if (onStick) {
        onStick(isLeft ? 'left' : 'right')
      }
    }
  }

  const handleClick = e => {
    if (moved.current) {
      e.preventDefault()
      e.stopPropagation()
    } else if (onClick) {
      onClick(e)
    }
  }

  useEffect(() => {
    document.addEventListener('mousemove', handleMove)
    document.addEventListener('mouseup', handleUp)
    document.addEventListener('touchmove', handleMove, { passive: false })
    document.addEventListener('touchend', handleUp)

    return () => {
      document.removeEventListener('mousemove', handleMove)
      document.removeEventListener('mouseup', handleUp)
      document.removeEventListener('touchmove', handleMove)
      document.removeEventListener('touchend', handleUp)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []) // ✅ 不依賴 position，保持一次綁定

  return {
    ref,
    onMouseDown: handleDown,
    onTouchStart: handleDown,
    onClick: handleClick,
    isDraggingRef: moved, // ✅ 暴露出去讓子元素用
    style: {
      position: 'fixed',
      left: position.left,
      top: position.top,
      touchAction: 'none',
      cursor: 'grab',
      userSelect: 'none'
    }
  }
}
