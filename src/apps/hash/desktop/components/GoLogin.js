/**
 *
 * 判断用户是否需要跳转到登录页面
 */

import { useContext, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux'
import { hideLogin } from 'slices/login'
import AuthContext from 'helpers/AuthContext'
import useStartBehavior from 'hooks/useStartBehavior'

const GoLogin = () => {
  const { visible } = useSelector(state => state.login)
  const dispatch = useDispatch()
  const { validUser } = useContext(AuthContext)
  const { startLogin } = useStartBehavior()

  useEffect(() => {
    if (visible && !validUser) {
      startLogin()
      dispatch(hideLogin())
    }
  }, [dispatch, visible, validUser, startLogin])

  return null
}
export default GoLogin
