import React from 'react'
import styled, { keyframes } from 'styled-components'
import { CenterFlex, Text } from 'components/El'

const IMAGES = {
  textBg: require('assets/hashLottery/text_bg.png'),
  textBgActive: require('assets/hashLottery/text_bg_active.png'),
  long_textBg: require('assets/hashLottery/long_text_bg.png'),
  long_textBgActive: require('assets/hashLottery/long_text_bg_active.png')
}
const ball = keyframes`
        0% {
    transform: scale(.5);
        opacity: .5;
    }
    100% {
        transform: scale(1);
        opacity: 1;
    }
`
const Bg = styled(CenterFlex)`
  position: relative;
  background: url(${p => p.bgi}) no-repeat center;
  background-size: 100%;
  color: ${p => p.color};
  text-align: center;
  font-family: numberFont;
  font-weight: 600;
  padding-top: 4px;
  animation: ${p => p.active && ball} 0.32s ease-out 0s forwards;
  cursor: pointer;
`
Bg.defaultProps = {
  width: '60px',
  height: '30px',
  fontSize: '14px',
  lineHeight: '14px'
}

const Badge = styled(Text)`
  width: 14px;
  height: 14px;
  font-size: 10px;
  border-radius: 7px;
  position: absolute;
  font-weight: normal;
  line-height: 12px;
  right: -3px;
  top: -3px;
`

export default ({
  active = true,
  content = '',
  badge = null,
  badgeStyle = {},
  specialStyle = {},
  isLong = false,
  ...props
}) => {
  return (
    <Bg
      active={active}
      bgi={
        active
          ? IMAGES[`${isLong ? 'long_' : ''}textBgActive`]
          : IMAGES[`${isLong ? 'long_' : ''}textBg`]
      }
      color={active ? '#575E71' : '#a1a1a1'}
      {...props}
      style={{
        ...(isLong
          ? {
              width: '98px',
              height: '30px'
            }
          : {}),
        ...specialStyle
      }}
    >
      {content}
      {Boolean(badge) && (
        <Badge
          color="#fff"
          bg={
            badge?.isTotal
              ? '#4080ff'
              : badge?.isMax
              ? '#ff3636'
              : badge?.isMin
              ? '#24b3a2'
              : '#aab7cf'
          }
          style={badgeStyle}
        >
          {badge?.value}
        </Badge>
      )}
    </Bg>
  )
}
