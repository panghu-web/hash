import { useCallback, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { bindTg } from 'slices/login'
import * as queryString from 'query-string'
import { Toast } from 'antd-mobile'
import { navigate } from '@reach/router'

const autoPath = ['/user/safety']

const useTgAuth = () => {
  const {
    id,
    first_name,
    username,
    photo_url,
    auth_date,
    hash,
    last_name
  } = queryString.parse(window.location.search)

  const { bot_id, redirect_url } = useSelector(state => state.hash)

  const authTg = useCallback(
    props => {
      const { callBackPath = '/user/safety' } = props || {}
      if (!bot_id || !redirect_url) {
        Toast.fail('请配置telegram中转域名及机器人id', 2)
        return
      }
      const up = new URLSearchParams({
        bot_id,
        origin: `${window.location.origin}${callBackPath}`,
        isAuthJump: true
      })
      const telegramLoginUrl = `${redirect_url}?${up.toString()}`
      window.location = telegramLoginUrl
    },
    [bot_id, redirect_url]
  )

  const dispatch = useDispatch()
  const autoBindTelegram = useCallback(() => {
    if (!autoPath.includes(window.location.pathname) || !id || !hash) return
    dispatch(
      bindTg({
        id,
        first_name,
        username,
        photo_url,
        auth_date,
        hash,
        last_name
      })
    )
      .then(res => {
        navigate(window.location.pathname)
        Toast.success(res.data?.message, 2)
      })
      .catch(error => {
        // navigate(window.location.pathname)
        Toast.fail(error?.message, 2)
      })
  }, [
    dispatch,
    id,
    first_name,
    username,
    photo_url,
    auth_date,
    hash,
    last_name
  ])

  useEffect(() => {
    autoBindTelegram()
  }, [autoBindTelegram])
  return {
    authTg
  }
}

export default useTgAuth
