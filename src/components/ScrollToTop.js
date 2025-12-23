/**
 * 使滚动条滚动到顶部组件
 */

import { useEffect } from 'react'

const ScrollToTop = ({ children, location }) => {
  useEffect(() => {
    window.scrollTo(0, 0)
    const elm = document?.querySelector('#scrollElm')
    elm && (elm.scrollTop = 0)
  }, [location.pathname])
  return children || null
}

export default ScrollToTop
