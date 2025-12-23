/**
 * 劫持页埋点统计组件
 */
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { sendStatistical } from 'slices/user'
import { loadSession, removeSession, saveSession } from 'storage/sessionStorage'
import { urldecode } from 'utils'

/**
 * 保存埋点统计的session值
 */
export const saveStatisticalParams = () => {
  const origin = urldecode(window.location.search).origin
  origin && saveSession({ origin })
}

/**
 * origin==="hijack"  代表从劫持页注册过来的
 * origin==="hijack_platform"  代表从劫持平台页跳转过来
 */

const HijackStatistical = () => {
  let origin =
    loadSession() && loadSession().origin && loadSession().origin.toString()
  const dispatch = useDispatch()

  /**
   *   从劫持页跳转过来分两种情况：
   *   1.用户注册表单过来直接登录
   *   2.用户点机别的链接过来
   */
  const originTypeObj = {
    hijack: () =>
      dispatch(sendStatistical({ attributes: 'arrivals', type: 'jcy' })).catch(
        console.error
      ),
    hijack_platform: () =>
      dispatch(sendStatistical({ attributes: 'arrivals', type: 'jpt' })).catch(
        console.error
      )
  }

  /**
   * 有效用户来源分两种情况
   * 1.用户从劫持页注册表单过来 停留五秒以上
   * 2.用户点击别的链接过来注册成功后 停留五秒以上
   */
  const validObj = {
    hijack: () =>
      dispatch(sendStatistical({ attributes: 'valid', type: 'jcy' })).catch(
        console.error
      ),
    hijack_platform: () =>
      dispatch(sendStatistical({ attributes: 'valid', type: 'jpt' })).catch(
        console.error
      )
  }

  useEffect(() => {
    origin && originTypeObj[origin] && originTypeObj[origin]()
  }, [originTypeObj, origin])

  const validFun = () => {
    setTimeout(() => {
      validObj[origin]()
      removeSession()
    }, 5000)
  }

  origin && validObj[origin] && validFun()

  return null
}

export default HijackStatistical
