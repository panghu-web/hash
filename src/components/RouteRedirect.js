import { useEffect } from 'react'
import { useLocation, navigate } from '@reach/router'
import { useDispatch, useSelector } from 'react-redux'
import useStartBehavior from 'hooks/useStartBehavior'

const RouteRedirect = () => {
  const location = useLocation()
  const dispatch = useDispatch()
  const { startLogin, startRegister } = useStartBehavior()
  const { data_security_lock = {} } = useSelector(state => state.user)
  const { locked } = data_security_lock || {}
  useEffect(() => {
    const pathname = location.pathname
    const searchParams = new URLSearchParams(location.search)

    // 检查是否访问登录或注册路由
    if (pathname === '/login') {
      // 重定向到首页并打开登录弹框
      navigate('/', { replace: true })
      startLogin()
    } else if (pathname === '/register') {
      // 重定向到首页并打开注册弹框
      navigate('/', { replace: true })
      startRegister()
    }
    // 检查URL参数
    else if (searchParams.get('login') === '1') {
      // 移除URL参数并打开登录弹框
      searchParams.delete('login')
      const newSearch = searchParams.toString()
      const newUrl = pathname + (newSearch ? `?${newSearch}` : '')
      navigate(newUrl, { replace: true })
      startLogin()
    } else if (searchParams.get('register') === '1') {
      // 移除URL参数并打开注册弹框
      searchParams.delete('register')
      const newSearch = searchParams.toString()
      const newUrl = pathname + (newSearch ? `?${newSearch}` : '')
      navigate(newUrl, { replace: true })
      startRegister()
    }
  }, [location.pathname, location.search, dispatch, startLogin, startRegister])
  useEffect(() => {
    if (location.pathname === '/user/betRecord' && locked) {
      navigate('/')
    }
  }, [location.pathname, locked])
  return null // 这个组件不渲染任何内容
}

export default RouteRedirect
