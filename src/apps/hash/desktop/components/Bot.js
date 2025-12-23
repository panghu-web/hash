import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import CenterFlex from './Flex'
import FillImg from './Img'
import Icon from './IconFont'

const Bot = () => {
  const [botVisible, setBotVisible] = useState(true)
  const { bot_url } = useSelector(state => state.hash)
  return botVisible ? (
    <CenterFlex
      height="48px"
      width="120px"
      style={{
        position: 'fixed',
        right: '15px',
        bottom: '50px',
        zIndex: '10'
      }}
    >
      <FillImg
        src={require('../assets/img/bot.gif')}
        height="auto"
        width="120px"
        onClick={() => {
          window._open(bot_url, '_blank')
        }}
      />
      <Icon
        onClick={() => setBotVisible(false)}
        className="icon-guanbi"
        color="#333"
        style={{
          fontSize: '18px',
          position: 'absolute',
          right: '-5px',
          top: '-5px'
        }}
      />
    </CenterFlex>
  ) : null
}
export default Bot
