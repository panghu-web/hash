import React, {
  useRef,
  useEffect,
  useCallback,
  forwardRef,
  useImperativeHandle,
  useState,
  useMemo,
  useLayoutEffect
} from 'react'
import styled from 'styled-components'

const Wrapper = styled.div`
  width: 100%;
  height: auto;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
`
const TabsWrapper = styled.div`
  flex: 1;
  height: auto;
  box-sizing: border-box;
  overflow-x: auto;
  padding-top: 12px;
  padding-bottom: 12px;
  white-space: nowrap;
  height: auto;
  touch-action: manipulation;
  &::-webkit-scrollbar {
    display: none;
  }
`
const TabItemView = styled.div`
  display: inline-flex;
  box-sizing: border-box;
  width: auto;
  height: auto;
  cursor: pointer;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`
const TabItemDefault = styled.div`
  height: auto;
  padding: 6px 0;
  margin: 0 15px;
  display: flex;
  justify-content: center;
  align-items: center;
  box-sizing: border-box;
  color: ${p => (p.active ? p.theme.colors.active : p.theme.colors.text)};
  font-weight: ${p => (p.active ? 'bold' : 'normal')};
  font-size: 14px;
  text-align: center;
  user-select: none;
  border-top: 3px solid transparent;
  border-bottom: 3px solid
    ${p => (p.active ? p.theme.colors.active : 'transparent')};
`

const IconWrapper = styled.div`
  width: auto;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  color: ${p => p.theme.colors.text};
  font-size: 12px;
  margin: 0 6px;
  font-family: Arial, sans-serif;
`

export default forwardRef(
  (
    {
      tabs,
      activeKey,
      onChange,
      onEdgeChange,
      renderTab,
      prevIcon = null,
      nextIcon = null,
      showShortcutButton = false,
      visibleCount = null, // 新增
      tabStyle = {},
      style = {}
    },
    ref
  ) => {
    const layoutRef = useRef(null)
    const wrapperRef = useRef(null)
    const [edgeState, setEdgeState] = useState({ left: true, right: false })

    const tabRefs = useRef({})
    const [pendingScrollKey, setPendingScrollKey] = useState(null)

    // 判断 Tabs 是否在可视区
    const isTabsInViewport = () => {
      const el = layoutRef.current
      if (!el) return false
      const rect = el.getBoundingClientRect()
      return rect.bottom > 0 && rect.top < window.innerHeight
    }

    // 切换tab时调用
    const sorollTab = useCallback(() => {
      if (isTabsInViewport()) {
        if (
          tabRefs.current &&
          tabRefs.current[activeKey] &&
          typeof tabRefs.current[activeKey].scrollIntoView === 'function'
        ) {
          tabRefs.current[activeKey].scrollIntoView({
            behavior: 'smooth',
            inline: 'center',
            block: 'nearest'
          })
        }
        setPendingScrollKey(null)
      } else {
        setPendingScrollKey(activeKey)
      }
    }, [activeKey])

    useEffect(() => {
      sorollTab()
    }, [sorollTab])

    // 监听页面滚动，Tabs 进入可视区时自动定位
    useEffect(() => {
      if (!pendingScrollKey) return
      const handler = () => {
        if (isTabsInViewport()) {
          if (tabRefs.current?.[pendingScrollKey]?.scrollIntoView) {
            tabRefs.current[pendingScrollKey].scrollIntoView({
              behavior: 'auto',
              inline: 'center',
              block: 'nearest'
            })
          }
          setPendingScrollKey(null)
        }
      }
      window.addEventListener('scroll', handler, true)
      return () => window.removeEventListener('scroll', handler, true)
    }, [pendingScrollKey])

    const checkEdge = useCallback(() => {
      const el = wrapperRef.current
      if (!el) return
      const isLeft = el.scrollLeft <= 0
      // 容差调大
      const isRight = el.scrollWidth - el.clientWidth - el.scrollLeft < 40
      setEdgeState(prev => {
        if (prev.left !== isLeft || prev.right !== isRight) {
          if (typeof onEdgeChange === 'function') {
            onEdgeChange({ left: isLeft, right: isRight })
          }
          return { left: isLeft, right: isRight }
        }
        return prev
      })
    }, [onEdgeChange])
    useEffect(() => {
      checkEdge()
      window.addEventListener('resize', checkEdge)
      return () => window.removeEventListener('resize', checkEdge)
    }, [tabs, checkEdge])
    const _showShortcutButton = useMemo(
      () =>
        Boolean(showShortcutButton) || Boolean(prevIcon) || Boolean(nextIcon),
      [showShortcutButton, prevIcon, nextIcon]
    )

    // 滚动到指定tab
    const scrollToTabKey = useCallback(key => {
      if (
        tabRefs.current &&
        tabRefs.current[key] &&
        typeof tabRefs.current[key].scrollIntoView === 'function'
      ) {
        tabRefs.current[key].scrollIntoView({
          behavior: 'smooth',
          inline: 'center',
          block: 'nearest'
        })
      }
    }, [])
    // 滚动到最左
    const scrollToLeft = useCallback(() => {
      if (
        wrapperRef.current &&
        typeof wrapperRef.current.scrollTo === 'function'
      ) {
        wrapperRef.current.scrollTo({ left: 0, behavior: 'smooth' })
      }
    }, [])
    // 滚动到最右
    const scrollToRight = useCallback(() => {
      const el = wrapperRef.current
      if (el) {
        el.scrollTo({
          left: el.scrollWidth - el.clientWidth + 40,
          behavior: 'smooth'
        })
      }
    }, [])
    // 向左滚动指定像素
    const scrollLeftBy = useCallback((px = 260) => {
      const el = wrapperRef.current
      if (el) {
        el.scrollTo({
          left: Math.max(0, el.scrollLeft - px),
          behavior: 'smooth'
        })
      }
    }, [])
    // 向右滚动指定像素
    const scrollRightBy = useCallback((px = 260) => {
      const el = wrapperRef.current
      if (el) {
        el.scrollTo({
          left: Math.min(el.scrollWidth - el.clientWidth, el.scrollLeft + px),
          behavior: 'smooth'
        })
      }
    }, [])

    useImperativeHandle(ref, () => ({
      scrollToTabKey,
      scrollToLeft,
      scrollToRight,
      scrollLeftBy,
      scrollRightBy,
      getEdgeState: () => edgeState,
      wrapper: wrapperRef.current,
      tabRefs: tabRefs.current
    }))

    const leftIconRef = useRef(null)
    const rightIconRef = useRef(null)
    const [tabsWrapperWidth, setTabsWrapperWidth] = useState(0)
    useLayoutEffect(() => {
      const wrapperWidth = layoutRef.current?.offsetWidth || 0
      const leftIconWidth = leftIconRef.current?.offsetWidth || 0
      const rightIconWidth = rightIconRef.current?.offsetWidth || 0
      // 只有显示时才减去
      const tabsWidth = wrapperWidth - leftIconWidth - rightIconWidth
      setTabsWrapperWidth(tabsWidth)
    }, [tabs, edgeState, _showShortcutButton])

    return (
      <Wrapper ref={layoutRef}>
        {!edgeState?.left && _showShortcutButton && (
          <IconWrapper
            ref={leftIconRef}
            onClick={() => {
              //   scrollLeftBy()
              scrollToLeft()
            }}
          >
            {prevIcon || '<<'}
          </IconWrapper>
        )}
        <TabsWrapper ref={wrapperRef} onScroll={checkEdge} style={style}>
          {tabs.map((tab, index) => (
            <TabItemView
              key={tab.key}
              active={activeKey === tab.key}
              ref={el => (tabRefs.current[tab.key] = el)}
              onClick={event => onChange(tab.key, tab, index, event)}
              style={
                visibleCount && tabsWrapperWidth > 0
                  ? {
                      width: `${tabsWrapperWidth / visibleCount}px`,
                      minWidth: `${tabsWrapperWidth / visibleCount}px`,
                      maxWidth: `${tabsWrapperWidth / visibleCount}px`,
                      flex: `0 0 ${tabsWrapperWidth / visibleCount}px`
                    }
                  : {}
              }
            >
              {renderTab ? (
                renderTab({
                  tab,
                  index,
                  active: activeKey === tab.key
                })
              ) : (
                <TabItemDefault active={activeKey === tab.key} style={tabStyle}>
                  {tab.title}
                </TabItemDefault>
              )}
            </TabItemView>
          ))}
        </TabsWrapper>
        {!edgeState?.right && _showShortcutButton && (
          <IconWrapper
            ref={rightIconRef}
            onClick={() => {
              // scrollRightBy()
              scrollToRight()
            }}
          >
            {nextIcon || '>>'}
          </IconWrapper>
        )}
      </Wrapper>
    )
  }
)
