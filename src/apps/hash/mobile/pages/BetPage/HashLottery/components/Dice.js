import React from 'react'
import styled, { keyframes } from 'styled-components'
import { CenterFlex, StartFlex } from 'components/El'

const IMAGES = {
  sn: require('assets/hashLottery/sn.svg'),
  s1: require('assets/hashLottery/s1.svg'),
  s2: require('assets/hashLottery/s2.svg'),
  s3: require('assets/hashLottery/s3.svg'),
  s4: require('assets/hashLottery/s4.svg'),
  s5: require('assets/hashLottery/s5.svg'),
  s6: require('assets/hashLottery/s6.svg')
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
  font-weight: 600;
  animation: ${p => p.active && ball} 0.32s ease-out 0s forwards;
`
Bg.defaultProps = {
  width: '30px',
  height: '30px'
}

export default ({ active = true, content = '', ...props }) => {
  const list = content?.split('') || []
  return (
    <StartFlex
      width="auto"
      height="auto"
      padding="5px"
      bg={active ? '#7aa2eb' : 'transparent'}
      border="1px solid #EDF3FB"
      borderRadius="4px"
      style={{
        gap: '10px'
      }}
      {...props}
    >
      {list.map((s, i) => {
        return <Bg key={i} active={active} bgi={IMAGES[`s${s}`]} />
      })}
    </StartFlex>
  )
}
