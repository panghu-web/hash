/* eslint-disable no-throw-literal */
import { showLoading } from '../slices/loading'
import { setAPIError, setError } from '../slices/error'
import { clearUser } from '../slices/user'
import { API, POLL_INTERVAL, MAX_POLL_TIMES } from '../constants'
import { showLogin } from '../slices/login'
import store from '../store'
import { decrypt, encrypt } from 'encryption'
import * as queryString from 'query-string'
import { setShowModal } from 'slices/ui'
// import { navigate } from '@reach/router'

const search = queryString.parse(window.location.search) || {}
if (search?.isDev === 'yes') {
  window.sessionStorage.setItem('isDev', 'yes')
}

const defaultHeaders = {}

const codeMessage = {
  200: '服务器成功返回请求的数据。',
  201: '新建或修改数据成功。',
  202: '一个请求已经进入后台排队（异步任务）。',
  204: '删除数据成功。',
  400: '发出的请求有错误，服务器没有进行新建或修改数据的操作。',
  401: '账号未登录或登录已过期，请重新登录',
  403: '检测到账号异常，请联系客服',
  404: '发出的请求针对的是不存在的记录，服务器没有进行操作。',
  406: '请求的格式不可得。',
  410: '请求的资源被永久删除，且不会再得到的。',
  422: '当创建一个对象时，发生一个验证错误。',
  429: '请求太频繁了',
  430: '请联系客服找回',
  500: '服务器发生错误，请检查服务器。',
  502: '网关错误。',
  503: '服务不可用，服务器暂时过载或维护。',
  504: '网关超时。'
}
export const throwMenu = {
  40060: (error = {}) => {
    store.dispatch(
      setShowModal({
        type: 'SecurityLockTips',
        extra: {
          current: '当前功能',
          affterSuccess: () => {
            // navigate('/user/email', { state: { ...extra, type } })
          }
        }
      })
    )
  },

  40099: (error = {}) => {
    store.dispatch(
      setShowModal({
        type: 'Message',
        extra: {
          maxWidth: '600px',
          template: `
            <div style="height:100px;display:flex;align-items:center;justify-content:center;">
              <div style="width:100%;overflow:hidden;text-overflow:ellipsis;font-size:14px;@media screen and (min-width:769px){font-size:16px}">
                ${error.message}
              </div>
            </div>
            `,
          onConfirm: a => {}
        },
        overlay: true
      })
    )
  },
  40002: (error = {}) => {
    store.dispatch(
      setShowModal({
        type: 'Message',
        extra: {
          maxWidth: '600px',
          template: `
            <div style="height:100px;display:flex;align-items:center;justify-content:center;">
              <div style="width:100%;overflow:hidden;text-overflow:ellipsis;font-size:14px;@media screen and (min-width:769px){font-size:16px}">
                ${error.message}
              </div>
            </div>
            `,
          onConfirm: a => {}
        },
        overlay: true
      })
    )
  },
  40036: (error = {}) => {
    store.dispatch(
      setShowModal({
        type: 'Message',
        extra: {
          maxWidth: '600px',
          template: `
            <div style="height:100px;display:flex;align-items:center;justify-content:center;">
              <div style="width:100%;overflow:hidden;text-overflow:ellipsis;font-size:14px;@media screen and (min-width:769px){font-size:16px}">
                ${error.message}
              </div>
            </div>
            `,
          onConfirm: a => {}
        },
        overlay: true
      })
    )
  },
  40062: (error = {}) => {
    store.dispatch(
      setShowModal({
        type: 'Message',
        extra: {
          maxWidth: '600px',
          template: `
            <div style="height:100px;display:flex;align-items:center;justify-content:center;">
              <div style="width:100%;overflow:hidden;text-overflow:ellipsis;font-size:14px;@media screen and (min-width:769px){font-size:16px}">
                ${error.message}
              </div>
            </div>
            `,
          onConfirm: a => {}
        },
        overlay: true
      })
    )
  },
  40067: (error = {}) => {
    store.dispatch(
      setShowModal({
        type: 'ExceptionTips',
        extra: error,
        overlay: true
      })
    )
  },

  40068: (error = {}) => {
    store.dispatch(
      setShowModal({
        type: 'ExceptionTips',
        extra: error,
        overlay: true
      })
    )
  },
  40069: (error = {}) => {
    store.dispatch(
      setShowModal({
        type: 'ExceptionTips',
        extra: error,
        overlay: true
      })
    )
  },
  40070: (error = {}) => {
    store.dispatch(
      setShowModal({
        type: 'ExceptionTips',
        extra: error,
        overlay: true
      })
    )
  },
  70001: errortext => {
    store.dispatch(
      setShowModal({
        type: 'Message',
        extra: {
          maxWidth: '600px',
          template: `
            <div style="height:100px;display:flex;align-items:center;justify-content:center;">
              <div style="width:100%;overflow:hidden;text-overflow:ellipsis;font-size:14px;@media screen and (min-width:769px){font-size:16px}">
                ${errortext}
              </div>
            </div>
            `,
          onConfirm: a => {}
        },
        overlay: true
      })
    )
  },
  70002: errortext => {
    store.dispatch(
      setShowModal({
        type: 'Message',
        extra: {
          maxWidth: '600px',
          template: `
            <div style="height:100px;display:flex;align-items:center;justify-content:center;">
              <div style="width:100%;overflow:hidden;text-overflow:ellipsis;font-size:14px;@media screen and (min-width:769px){font-size:16px}">
                ${errortext}
              </div>
            </div>
            `,
          onConfirm: a => {}
        },
        overlay: true
      })
    )
  }
}
/**
 * construct our API url address
 *
 * @param url {string}  API we request
 * @returns {string}
 */

function buildURL(url) {
  const api = API
  // return url.startsWith(api) ? url : `${api}${url}`
  return url.startsWith('http://') || url.startsWith('https://')
    ? url
    : `${api}${url}`
}

/**
 * Promise style timeout
 * @param ms {number}
 * @returns {Promise<any>}
 */
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

/**
 * 检查重试机制
 * 10次
 * @param max number 最大重试次数
 */
const checkThrottle = max => count => {
  if (count >= max) {
    const errortext = '请求超时'
    const error = new Error(errortext)
    error.status = 500
    error.message = errortext
    throw error
  }
}

const maxThrottle = checkThrottle(MAX_POLL_TIMES)

/**
 * 封装支持轮询协议接口的 fetch 请求器
 *
 * @param url {string}
 * @param options {object}
 * @param interval {number}
 * @param count {number} 重试次数
 * @returns {Promise<Response>}
 */

//以下接口无需参数加密
const ignoreEncryptPath = /\/api\/wallets\/balance|\/api\/wallets\/transactions_out/

const ignoreEncryptExtendParamFn = url => {
  if (window.sessionStorage.getItem('isDev') === 'yes') {
    return `${url}${
      url?.includes('?') ? '&' : '?'
    }force_no_encrypt=fa343aaa-80c7-410d-b936-be5935bf5147-8h7k9z4`
  }
  return url
}

// 等待 is_encrypt 被赋值
const waitForEncryptFlag = () => {
  return new Promise(resolve => {
    const checkEncryptFlag = () => {
      const { is_encrypt } = store.getState()?.hash || {}
      if (is_encrypt !== null) {
        resolve(is_encrypt)
      } else {
        requestAnimationFrame(checkEncryptFlag)
      }
    }
    checkEncryptFlag()
  })
}

export const poll = async (
  url,
  options,
  interval = POLL_INTERVAL,
  count = 0
) => {
  // 当 is_encrypt 为 null 时 需等待 is_encrypt 的值被赋值
  let { is_encrypt = null } = store.getState()?.hash || {}

  if (!url.includes('/api/sites/info/') && is_encrypt === null) {
    is_encrypt = await waitForEncryptFlag()
  }
  const _options = { ...options }
  if (
    is_encrypt &&
    _options.body &&
    !ignoreEncryptPath.test(url) &&
    window.sessionStorage.getItem('isDev') !== 'yes'
  ) {
    _options.body = JSON.stringify({
      'x-data': encrypt(_options.body)
    })
  }
  try {
    return await fetch(ignoreEncryptExtendParamFn(buildURL(url)), _options)
      .then(response => checkStatus(response, options))
      .then(response => {
        if (response.status === 202) {
          maxThrottle(count)
          return response.json().then(({ location }) =>
            sleep(interval).then(() =>
              poll(
                ignoreEncryptExtendParamFn(buildURL(location)),
                {
                  ...options,
                  method: 'GET',
                  body: null
                },
                interval,
                count + 1
              )
            )
          )
        }
        return response
      })
      .catch(error => {
        console.log(error)
        throw error
      })
  } catch (error) {
    console.log(error)
    throw error
  }
}

/**
 * 检查服务器下发状态码，处理超过300以上的错误
 *
 * @param {Promise} response  服务器下发的响应对象
 */
async function checkStatus(response, options) {
  if (response.redirected && response.ok && response.url) {
    window.location.replace(response.url)
    throw new Error('')
  }
  if (response.status >= 200 && response.status < 300) {
    return await response
  }

  let errortext = codeMessage[response.status] || response.statusText
  let payload = {}
  let code
  let extra = {}
  if (response.status === 400) {
    try {
      const data = await response.json()
      errortext = data.message
      payload = data.payload
      code = data.code
      extra = data.extra || {}
    } catch (e) {}
  }
  const error = new Error(errortext)
  error.code = code
  error.status = response.status
  error.response = response
  error.message = errortext
  error.payload = payload
  error.extra = extra
  error.options = options
  throw error
}

/**
 * Requests a URL, returning a promise.
 *
 * @param  {string} url       API地址
 * @param dataLoaded          数据加载完成的actionCreator
 * @param loadError           错误发生时触发的 actionCreator
 * @param beforeFetch         请求发起前触发的 actionCreator
 * @param afterSuccess        请求结束后触发的 actionCreator
 * @param  {object} [options] 传递给 "fetch" 的参数列表
 * @param isLoading           请求加载过程中的 actionCreator
 * @return {object}           An object containing either "data" or "err"
 */
export default function request({
  url,
  dataLoaded,
  loadError,
  beforeFetch,
  afterSuccess,
  finshedSuccess,
  options,
  isLoading = showLoading,
  timeout = 30000 // 默认超时 30 秒
}) {
  const defaultOptions = {
    credentials: 'include'
  }
  const controller = new AbortController()
  const signal = controller.signal
  const newOptions = { ...defaultOptions, ...options, signal }
  const { token, token_type } = store.getState()?.user || {}
  newOptions.headers = {
    ...defaultHeaders,
    ...newOptions.headers
    // Authorization: `Bearer ${getToken()}`
  }

  if (token) {
    newOptions.headers.Authorization = `${token_type} ${token}`
  }

  // 剔除脱敏的address参数
  if (!newOptions.method || newOptions.method === 'GET') {
    try {
      const urlObj = new URL(url, window.location.origin)
      let hasChanged = false

      // 检查URL参数中的address字段
      urlObj.searchParams.forEach((value, key) => {
        try {
          if (
            key === 'address' &&
            typeof value === 'string' &&
            value.includes('****')
          ) {
            urlObj.searchParams.delete(key)
            hasChanged = true
          }

          //  JSON address
          if (
            typeof value === 'string' &&
            (value.startsWith('{') || value.startsWith('['))
          ) {
            try {
              const parsed = JSON.parse(value)
              const processAddressField = obj => {
                try {
                  if (typeof obj !== 'object' || obj === null) return obj

                  if (Array.isArray(obj)) {
                    return obj.map(item => {
                      try {
                        return processAddressField(item)
                      } catch (e) {
                        console.warn('处理数组项失败，保持原值:', e)
                        return item
                      }
                    })
                  }

                  const processed = { ...obj }
                  Object.keys(processed).forEach(objKey => {
                    try {
                      if (
                        objKey === 'address' &&
                        typeof processed[objKey] === 'string' &&
                        processed[objKey].includes('****')
                      ) {
                        delete processed[objKey]
                        hasChanged = true
                      } else if (
                        typeof processed[objKey] === 'object' &&
                        processed[objKey] !== null
                      ) {
                        processed[objKey] = processAddressField(
                          processed[objKey]
                        )
                      }
                    } catch (e) {
                      console.warn(`处理对象属性${objKey}失败，保持原值:`, e)
                    }
                  })
                  return processed
                } catch (e) {
                  console.warn('处理对象失败，返回原值:', e)
                  return obj
                }
              }

              const processedData = processAddressField(parsed)
              if (hasChanged) {
                urlObj.searchParams.set(key, JSON.stringify(processedData))
              }
            } catch (e) {
              // JSON解析失败，保持原参数不变
              console.warn(
                `参数${key}不是有效JSON或处理失败，保持原值:`,
                e.message
              )
            }
          }
        } catch (e) {
          console.warn(`处理URL参数${key}失败，保持原值:`, e)
        }
      })

      // 如果有变化，更新url
      if (hasChanged) {
        url = urlObj.pathname + urlObj.search
      }
    } catch (e) {
      console.warn('处理GET请求URL参数失败，使用原始URL:', e)
    }
  }

  // if (newOptions.method === 'POST' || newOptions.method === 'PUT') {
  if (
    newOptions.method === 'POST' ||
    newOptions.method === 'PUT' ||
    newOptions.method === 'DELETE'
  ) {
    if (!(newOptions.body instanceof FormData)) {
      newOptions.headers = {
        Accept: 'application/json',
        'Content-Type': 'application/json; charset=utf-8',
        ...newOptions.headers
      }

      // 🔥 添加请求拦截逻辑：处理address字段包含****的情况
      if (newOptions.body && typeof newOptions.body === 'object') {
        try {
          const processAddressField = obj => {
            try {
              if (typeof obj !== 'object' || obj === null) return obj

              const processed = { ...obj }

              // 递归处理嵌套对象
              Object.keys(processed).forEach(key => {
                try {
                  if (
                    key === 'address' &&
                    typeof processed[key] === 'string' &&
                    processed[key].includes('****')
                  ) {
                    // 删除包含****的address字段
                    console.log(
                      `🔥 请求拦截: 删除包含脱敏的address字段="${processed[key]}"`
                    )
                    delete processed[key]
                  } else if (
                    typeof processed[key] === 'object' &&
                    processed[key] !== null
                  ) {
                    // 递归处理嵌套对象和数组
                    processed[key] = Array.isArray(processed[key])
                      ? processed[key].map(item => {
                          try {
                            return processAddressField(item)
                          } catch (e) {
                            console.warn('处理数组项失败，保持原值:', e)
                            return item
                          }
                        })
                      : processAddressField(processed[key])
                  }
                } catch (e) {
                  console.warn(`处理请求体属性${key}失败，保持原值:`, e)
                }
              })

              return processed
            } catch (e) {
              console.warn('处理请求体对象失败，返回原值:', e)
              return obj
            }
          }

          newOptions.body = processAddressField(newOptions.body)
        } catch (e) {
          console.warn('处理请求体失败，使用原始请求体:', e)
        }
      }

      newOptions.body = JSON.stringify(newOptions.body)
    } else {
      // newOptions.body is FormData
      newOptions.headers = {
        Accept: 'application/json',
        ...newOptions.headers
      }

      // 🔥 处理FormData中的address字段
      if (newOptions.body instanceof FormData) {
        try {
          const formData = new FormData()
          for (let [key, value] of newOptions.body.entries()) {
            try {
              if (
                key === 'address' &&
                typeof value === 'string' &&
                value.includes('****')
              ) {
                console.log(
                  `🔥 请求拦截(FormData): 删除包含脱敏的address字段="${value}"`
                )
                // 不添加到新的FormData中，相当于删除
              } else {
                formData.append(key, value)
              }
            } catch (e) {
              console.warn(`处理FormData字段${key}失败，保持原值:`, e)
              formData.append(key, value)
            }
          }
          newOptions.body = formData
        } catch (e) {
          console.warn('处理FormData失败，使用原始FormData:', e)
        }
      }
    }
  }

  const action = async dispatch => {
    if (beforeFetch) {
      dispatch(beforeFetch())
    }

    dispatch(isLoading(true))

    if (loadError) dispatch(loadError(null))

    const timeoutId = setTimeout(() => {
      controller.abort() // 超时后中止请求
    }, timeout)

    // 兜底机制：确保 loading 状态一定会被重置
    const safetyTimeoutId = setTimeout(() => {
      console.warn('请求兜底保护触发，强制重置 loading 状态')
      dispatch(isLoading(false))
    }, timeout + 10000) // 比正常超时多10秒

    /* 处理错误 */
    const parseError = error => {
      const { status, message, extra = {}, code } = error
      // 如果是请求取消错误，直接抛出原始错误
      if (error.name === 'AbortError') {
        console.log(error, error.message)
        throw new Error(`请求超时。 ${url}`) // 保留原始错误，方便上层捕获
      }
      if (status === 400) {
        const e = { status, message, extra, code }
        loadError ? dispatch(loadError(e)) : dispatch(setAPIError(e))
      } else if (status === 401) {
        dispatch(clearUser())
        // 判断是否为其他设备登录触发
        if (window.sessionStorage.getItem('IS_Other_Device_Login') === 'yes') {
          dispatch(
            setShowModal({
              type: 'Message',
              extra: {
                maxWidth: '500px',
                message: `账号已在其他设备登录`,
                onConfirm: () => {
                  window.sessionStorage.removeItem('IS_Other_Device_Login')
                }
              }
            })
          )
          return
        }
        // ✅ 如果当前路径是 /（首页），不做任何处理
        if (window.location.pathname === '/') {
          return
        }
        // navigate('/login')
        dispatch(clearUser())
        dispatch(showLogin())
      } else if (status === 403) {
        // dispatch(routerRedux.push('/exception/403'));
      } else if (status === 412) {
        // 平台游戏维护中
      } else if (status >= 404 && status < 422) {
        // dispatch(routerRedux.push('/exception/404'));
      } else {
        const e = { status, message, extra, code }
        if (error.name !== 'AbortError')
          loadError ? dispatch(loadError(e)) : dispatch(setError(e))
      }
      error.message =
        message === 'Failed to fetch' && !status
          ? '网络异常，请检查网络'
          : error.message

      // 处理 异类状态码 不走 throw 错误
      if (throwMenu[error.code]) {
        throwMenu[error.code](error)
        throw false
      }
      throw error
    }

    const parseResponse = response =>
      response.status === 204 ? response.text() : response.json()

    try {
      const response = await poll(buildURL(url), newOptions).then(parseResponse)
      let _data = response
      try {
        _data = {
          ...(response?.['x-data']
            ? JSON.parse(decrypt(response?.['x-data']))
            : response)
        }
      } catch (error) {
        console.warn(console.error)
      }

      if (dataLoaded) {
        dispatch(dataLoaded(_data))
      }
      if (afterSuccess) {
        dispatch(afterSuccess(_data))
      }
      if (finshedSuccess) {
        dispatch(finshedSuccess(_data))
      }

      return _data
    } catch (error) {
      parseError(error)
    } finally {
      dispatch(isLoading(false))
      clearTimeout(timeoutId) // 清除超时定时器
      clearTimeout(safetyTimeoutId) // 清除兜底定时器
    }
  }

  action.controller = controller
  return action
}
