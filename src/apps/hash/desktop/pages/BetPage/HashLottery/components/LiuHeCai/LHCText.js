import React from 'react'
import styled, { keyframes } from 'styled-components'
import { CenterFlex, StartFlex, Text } from 'components/El'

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
  gap: 2px;
  border-radius: 8px;
  animation: ${p => p.active && ball} 0.32s ease-out 0s forwards;
  flex-direction: column;
  overflow: hidden;
  cursor: pointer;
  &.active {
    &:before {
      content: '';
      position: absolute;
      right: 0;
      bottom: 0;
      width: 0;
      height: 0;
      border-bottom: 20px solid #4080ff;
      border-left: 20px solid transparent;
    }
    &:after {
      content: '';
      position: absolute;
      right: 1px;
      bottom: 6px;
      width: 8px;
      height: 4px;
      border: 1px solid #fff;
      border-top: none;
      border-right: none;
      transform: rotate(-55deg);
      background-color: transparent;
      z-index: 9;
    }
  }
`
Bg.defaultProps = {
  height: '56px'
}

export default ({ active = true, isBlockMode = false, item, ...props }) => {
  return (
    <StartFlex width="auto" height="auto" flexDirection="column">
      <Bg
        {...props}
        active={active}
        className={active ? 'active' : ''}
        {...(isBlockMode
          ? {
              boxShadow: '0 0 12px 0 #cfdff0',
              bg: '#fff'
            }
          : {})}
        border={`1px solid ${
          active ? '#4080ff' : isBlockMode ? 'transparent' : '#575e71'
        }`}
        color={
          item.fixedColor ? item.fixedColor : active ? 'active' : '#575e71'
        }
      >
        <Text fontSize="16px" fontWeight="600">
          {item.formatValue || item.value}
        </Text>
        <Text fontSize="12px">{item.odds || item.label}</Text>
      </Bg>
    </StartFlex>
  )
}
