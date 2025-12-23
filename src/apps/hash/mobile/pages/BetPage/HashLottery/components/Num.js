import React from 'react'
import styled, { keyframes } from 'styled-components'
import { CenterFlex, StartFlex, Text } from 'components/El'

const IMAGES = {
  numBg: require('assets/hashLottery/num_bg.png'),
  numBgActive: require('assets/hashLottery/num_bg_active.png')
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
  animation: ${p => p.active && ball} 0.32s ease-out 0s forwards;
`
Bg.defaultProps = {
  width: '38px',
  height: '38px',
  fontSize: '18px'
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
  coldHotBadge = null,
  omissionBadge = null,
  badgeStyle = {},
  ...props
}) => {
  return (
    <StartFlex width="auto" height="auto" flexDirection="column">
      <Bg
        active={active}
        bgi={active ? IMAGES.numBgActive : IMAGES.numBg}
        color={active ? '#575E71' : '#a1a1a1'}
        {...props}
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
      {Boolean(omissionBadge) && (
        <CenterFlex
          height="20px"
          fontSize="12px"
          fontWeight="bold"
          color={
            omissionBadge?.isTotal
              ? '#4080ff'
              : omissionBadge?.isMax
              ? '#ff3636'
              : omissionBadge?.isMin
              ? '#24b3a2'
              : '#aab7cf'
          }
        >
          {omissionBadge?.value}
        </CenterFlex>
      )}
      {Boolean(coldHotBadge) && (
        <CenterFlex
          height="20px"
          fontSize="12px"
          fontWeight="bold"
          color={
            coldHotBadge?.isTotal
              ? '#4080ff'
              : coldHotBadge?.isMax
              ? '#ff3636'
              : coldHotBadge?.isMin
              ? '#24b3a2'
              : '#aab7cf'
          }
        >
          {coldHotBadge?.value}
        </CenterFlex>
      )}
    </StartFlex>
  )
}
