import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { sendHijackStatistical } from 'slices/user'
import { urldecode /*,DeleteCookie */ } from 'utils'

/**
 * jpt origin=hijack_platform
 * 劫持页未注册的情况跳转到首页或者活动页之后统计jpt情况
 * 统计成功之后保存session状态，防止会员刷新页面造成重复统计
 */
// export const HijackPlatform = () => {
//   const originType = 'hijack_platform'
//   const { origin } = urldecode(window.location.search)
//   const dispatch = useDispatch()
//   const status = window.sessionStorage.getItem('origin') === null //是否统计过  true 统计过  false 未统计过
//   const hijack = origin && origin === originType //判断是否为劫持页注册成功跳转过来
//   useEffect(() => {
//     hijack &&
//       status &&
//       dispatch(sendHijackStatistical({ stage: 'jpt' }))
//         .then(() => {
//           window.sessionStorage.setItem('origin', true)
//           console.log('jpt')
//         })
//         .catch(console.warn)
//   }, [dispatch, hijack, status])
//   return null
// }

/**
 * origin=hijack
 * 劫持页注册成功的情况跳转到token认证页面认证成功后跳转到存款页统计
 * jc_arrivals：已註冊且抵達存款頁,但是5秒内就离开了
 * jc_valid：抵達存款頁5秒以上
 * 统计成功之后保存session状态，防止会员刷新页面造成重复统计
 */
// export const Hijack = () => {
//   const originType = 'hijack'
//   const { origin } = urldecode(window.location.search)
//   const dispatch = useDispatch()
//   const hijack =
//     (origin && origin === originType) ||
//     window.sessionStorage.getItem('hijack') === 'jc' //判断是否为劫持页注册成功跳转过来
//   useEffect(() => {
//     const status = window.sessionStorage.getItem('origin') === null //是否统计过  true 统计过  false 未统计过
//     let timeId = null
//     if (hijack && status) {
//       timeId = setTimeout(() => {
//         dispatch(sendHijackStatistical({ stage: 'jc_valid' }))
//           .then(() => {
//             window.sessionStorage.setItem('origin', true)
//             window.sessionStorage.removeItem('hijack')
//           })
//           .catch(console.warn)
//       }, 5000)
//     }

//     return () => {
//       const status = window.sessionStorage.getItem('origin') === null //是否统计过  true 统计过  false 未统计过
//       if (hijack && status) {
//         clearTimeout(timeId)
//         dispatch(sendHijackStatistical({ stage: 'jc_arrivals' }))
//           .then(() => {
//             window.sessionStorage.setItem('origin', true)
//             window.sessionStorage.removeItem('hijack')
//           })
//           .catch(console.warn)
//       }
//     }
//   }, [dispatch, hijack])
//   return null
// }

/**
 * jc_valid  jc_arrivals
 * 在存款页时 五秒以上统计：jc_valid    五秒内离开统计：jc_arrivals
 * */
export const Hijack = () => {
  const dispatch = useDispatch()
  useEffect(() => {
    let flag = false
    let timeId = setTimeout(() => {
      dispatch(sendHijackStatistical({ stage: 'jc_valid' }))
        .then(() => {
          flag = true
        })
        .catch(console.warn)
    }, 5000)
    return () => {
      clearTimeout(timeId)
      !flag &&
        dispatch(sendHijackStatistical({ stage: 'jc_arrivals' })).catch(
          console.warn
        )
    }
  }, [dispatch])
  return null
}

/*
 * jpt origin=hijack_platform
 * 劫持页在未注册的情况跳转到首页、活动页、注册页埋点保存session，如果注册成功会获取这个session，然后统计jpt
 */
export const HijackPlatform = () => {
  const originType = 'hijack_platform'
  const { origin } = urldecode(window.location.search)
  const hijack = origin === originType //判断是否为劫持页注册成功跳转过来
  useEffect(() => {
    if (hijack) {
      window.sessionStorage.setItem('hijack_platform', 'jpt')
    }
  }, [hijack])
  return null
}
