import { useState, useEffect, useCallback, useRef } from 'react'
// import { Toast } from 'antd-mobile'
import { getEncryptedAppId } from 'slices/login'
import { useDispatch, useSelector } from 'react-redux'

const SCRIPT_TAG_SRC = 'https://turing.captcha.qcloud.com/TJCaptcha.js'
const CAPTCHA_ID = '190536661'
const useTencentCaptcha = () => {
  const dispatch = useDispatch()
  const { captcha } = useSelector(state => state.login)
  const [result, setResult] = useState(null)
  const [scriptLoaded, setScriptLoaded] = useState(
    Boolean(window.TencentCaptcha)
  )
  const [scriptError, setScriptError] = useState(null)

  const captchaRef = useRef(null)
  const captchaValueRef = useRef(captcha)
  const scriptLoadedRef = useRef(scriptLoaded)
  const dispatchRef = useRef(dispatch)
  const initCaptchaRef = useRef()

  // 更新所有 ref
  useEffect(() => {
    captchaValueRef.current = captcha
    scriptLoadedRef.current = scriptLoaded
    dispatchRef.current = dispatch
  }, [captcha, scriptLoaded, dispatch])

  useEffect(() => {
    if (scriptLoaded) return
    if (!document.querySelector(`script[src="${SCRIPT_TAG_SRC}"]`)) {
      const script = document.createElement('script')
      script.src = SCRIPT_TAG_SRC
      script.async = true
      script.onload = () => setScriptLoaded(true)
      script.onerror = e =>
        setScriptError(`腾讯验证码脚本加载错误: ${JSON.stringify(e)}`)
      document.body.appendChild(script)
    } else {
      setScriptLoaded(true)
    }
  }, [scriptLoaded])

  const initCaptcha = useCallback(async () => {
    // 使用 ref 获取最新值，避免依赖项变化
    const currentScriptLoaded = scriptLoadedRef.current

    if (!currentScriptLoaded || !window.TencentCaptcha) return
    try {
      setResult(null)
      await dispatch(getEncryptedAppId())
    } catch (error) {
      setResult(null)
      //   Toast.fail(`验证码初始化失败: ${error.message}`)
    }
  }, [dispatch]) // 移除所有依赖项

  // 更新 initCaptcha ref
  useEffect(() => {
    initCaptchaRef.current = initCaptcha
  }, [initCaptcha])

  const showCaptcha = useCallback(() => {
    // 使用 ref 来获取最新的 captcha 值，避免依赖项变化
    const currentCaptcha = captchaValueRef.current
    if (!currentCaptcha || !window.TencentCaptcha) return Promise.resolve()
    return new Promise(async (resolve, reject) => {
      setResult(null)
      captchaRef.current = new window.TencentCaptcha(
        CAPTCHA_ID,
        res => {
          if (res.ret === 0) {
            setResult(res)
            resolve({ ticket: res.ticket, rand_str: res.randstr })
          } else {
            reject(res)
          }
        },
        {
          userLanguage: 'zh-cn'
        }
      )
      captchaRef.current.show()
    })
  }, []) // 移除 captcha 依赖，使用 ref 获取最新值

  const reloadCaptcha = useCallback(() => {
    if (captchaRef.current) {
      captchaRef.current.destroy()
      captchaRef.current = null
      initCaptchaRef.current()
    }
  }, []) // 移除 initCaptcha 依赖

  useEffect(() => {
    initCaptcha()
    return () => {
      captchaRef.current && captchaRef.current.destroy()
      captchaRef.current = null
    }
  }, [initCaptcha, scriptLoaded]) // 当脚本加载状态变化时重新初始化

  return { scriptError, result, reloadCaptcha, initCaptcha, showCaptcha }
}

export default useTencentCaptcha
