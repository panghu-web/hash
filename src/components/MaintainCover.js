import React from 'react'
import { CenterFlex, Img, Text } from 'components/El'
import { formatDateTime } from 'utils'

export default ({ gameGame = '', maintain_start, maintain_end }) => {
  return (
    <CenterFlex
      flexDirection="column"
      bg="rgba(0, 0, 0, 0.6)"
      padding="0 10px"
      style={{
        position: 'absolute',
        top: '0',
        left: '0'
      }}
    >
      <Text fontSize="18px" fontWeight="bold" color="#fff">
        游戏维护中...
      </Text>
      <Img
        src={require('assets/weihu.png')}
        width="82px"
        height="auto"
        margin="10px 0"
      />
      <Text fontSize="12px" color="#fff" lineHeight="20px">
        {gameGame}于 {formatDateTime(maintain_start)}到
        {formatDateTime(maintain_end)}
        进行系统维护，请耐心等待，感谢各位玩家的支持！
      </Text>
    </CenterFlex>
  )
}
