import React, { useContext } from 'react'
import WsContext from 'helpers/WsContext'
import { CenterFlex } from 'components/El'

// const statusMap = {
//   0: 'Connecting（连接中）',
//   1: 'Open（已连接）',
//   2: 'Closing（关闭中）',
//   3: 'Closed（已关闭）'
// }

export default ({ style = {}, ...props }) => {
  const { showWarning, readyState } = useContext(WsContext)
  return (
    <CenterFlex
      width="10px"
      height="10px"
      borderRadius="50%"
      boxShadow="0 0 4px 2px rgba(0, 0, 0, 0.2)"
      bg={
        readyState === 0 //连接中
          ? '#2196F3'
          : readyState === 1 && !showWarning //在线 5秒内收到消息
          ? '#28a745'
          : readyState === 1 && showWarning //在线 5秒内没到消息
          ? '#ffc107'
          : readyState === 2 || readyState === 3 //断线
          ? '#dc3545'
          : '#6c757d' //位置状态
      }
      {...props}
      style={{
        position: 'fixed',
        left: '5px',
        top: '5px',
        zIndex: 5,
        ...style
      }}
    />
  )
}
