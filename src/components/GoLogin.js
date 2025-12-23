/**
 *
 * 判断用户是否需要跳转到登录页面
 */

import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { hideLogin } from 'slices/login'
import useStartBehavior from 'hooks/useStartBehavior'
const GoLogin = () => {
  const { visible } = useSelector(state => state.login)
  const dispatch = useDispatch()
  const { isAuthenticated } = useSelector(state => state.user)
  const { startLogin } = useStartBehavior()
  useEffect(() => {
    if (visible && !isAuthenticated) {
      startLogin()
      dispatch(hideLogin())
    }
  }, [dispatch, visible, isAuthenticated, startLogin])

  return null
}
export default GoLogin
