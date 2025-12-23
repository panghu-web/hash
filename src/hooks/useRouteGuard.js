const { useSelector } = require('react-redux')
const { default: useStartBehavior } = require('./useStartBehavior')
const { useEffect } = require('react')

// 路由前拦截
const useRouteGuard = authRoutes => {
  const { isAuthenticated } = useSelector(state => state.user)
  const { startLogin } = useStartBehavior()
  // 白名单（不需要鉴权的子路由）
  const whitelist = ['/user/energy_rental', '/user/exchange', '/exchange']
  useEffect(() => {
    const originalPushState = window.history.pushState

    window.history.pushState = function(state, title, url) {
      if (url) {
        const targetPath = typeof url === 'string' ? url : url.pathname || url

        console.log(targetPath, 'targetPath')
        // 检查是否需要鉴权
        const needsAuth = authRoutes.some(route => targetPath.startsWith(route))

        // 提取路径部分（去除查询参数）
        const pathWithoutQuery = targetPath.split('?')?.[0]
        const isWhitelisted = whitelist.some(whiteRoute =>
          pathWithoutQuery.startsWith(whiteRoute)
        )

        if (needsAuth && !isAuthenticated && !isWhitelisted) {
          console.log('🚫 拦截路由跳转:', targetPath)
          startLogin()
          return
        }
      }

      return originalPushState.apply(this, arguments)
    }

    return () => {
      window.history.pushState = originalPushState
    }
  }, [authRoutes, isAuthenticated, startLogin, whitelist])
}

export default useRouteGuard
