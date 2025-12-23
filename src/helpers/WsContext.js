import React, { useEffect, useMemo, useRef, useState } from 'react'
import * as queryString from 'query-string'
import { useWebSocket } from 'ahooks'
import useSearchAddress from 'hooks/useSearchAddress'
import useLeave from 'hooks/useLeave'
import { WS } from '../constants'
// import Toast from 'apps/hash/mobile/components/Toast'
// import { Toast } from 'antd-mobile'
// import { CenterFlex } from 'components/El'

const WsContext = React.createContext()
const WsProvider = ({ children }) => {
  const { leave } = useLeave()
  const searchAddressState = useSearchAddress()
  const [timeDiff,setTimeDiff] = useState(0)
  const block = useRef({})
  const isExpectedClose = useRef(false)
  const [showWarning, setShowWarning] = useState(true)
  const lastMessageTime = useRef(Date.now())
  const attemptsRef = useRef(0)
  const {
    sendMessage,
    latestMessage,
    connect,
    readyState,
  } = useWebSocket(
    `${WS}?${queryString.stringify(searchAddressState.wsParams)}`,
    {
      onClose: (event, instance) => {
        if (isExpectedClose.current) {
          // console.log('这次是预期内关闭（重连），忽略');
        } else {
          attemptsRef.current += 1
          if (attemptsRef.current >= 3) {
            // Toast.info(
            //   <CenterFlex padding="5px 10px" fontSize="12px">
            //     重新刷新下浏览器进入
            //   </CenterFlex>,
            //   3
            // )
          }
          console.log('websocket连接关闭', attemptsRef.current ,new Date())
        }
        // 重置标记
        isExpectedClose.current = false
      },
      onError: (event, instance) => {
        console.log('websocket连接错误', new Date())
        //
      },
      onOpen: (event, instance) => {
        console.log('websocket连接成功')
        attemptsRef.current = 0
      },
      onMessage: (e) => {
        lastMessageTime.current = Date.now()
        setShowWarning(false)
        const _message = JSON.parse(e.data)?.message
          if(_message?.type === 'block-new'){
          setTimeDiff(Date.now() - new Date(_message?.now).getTime())
          }
      },
      reconnectInterval: 15000,
      reconnectLimit: 3
    }
  )

  const message = useMemo(() => {
    return latestMessage?.data ? JSON.parse(latestMessage?.data)?.message : {}
  }, [latestMessage])
  // 连接状态时检测是否超时
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now()
      const diff = now - lastMessageTime.current
      if (readyState === 0 && diff > 5000) {
        setShowWarning(true)
      }
    }, 1000)
    return () => clearInterval(interval)
  }, [readyState])

  const initLock = useRef(false)
  useEffect(() => {
    if(!initLock.current){
      initLock.current = true
      return
    }
    isExpectedClose.current = true // 标记这次是预期的
    connect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [leave])
  if (message?.type === 'block-new') {
    // timeDiff.current = Date.now() - new Date(message?.now).getTime()
    block.current = message
  } else if (message?.type === 'lottery_v2_broadcast') {
    block.current = message
  }
  // if (message?.type === 'fixed_balance.settled') {
  //   Toast.info("123123", 3)
  // }
  return (
    <WsContext.Provider
      value={{
        searchAddressState,
        message: message || {},
        sendMessage,
        timeDiff,
        block: block.current,
        leave,
        showWarning,
        readyState
      }}
    >
      {children}
    </WsContext.Provider>
  )
}
const WsConsumer = WsContext.Consumer
export { WsProvider, WsConsumer }
export default WsContext
