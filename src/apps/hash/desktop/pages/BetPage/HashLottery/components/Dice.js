import React from 'react'
import styled, { keyframes } from 'styled-components'
import { CenterFlex } from 'components/El'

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
  background: url(${p => p.bgi}) no-repeat center center;
  background-size: 100%;
  color: ${p => p.color};
  text-align: center;
  font-weight: 600;
  animation: ${p => p.active && ball} 0.32s ease-out 0s forwards;
  margin: 0 auto;
`
Bg.defaultProps = {
  width: '30px',
  height: '30px'
}

const Box = styled(CenterFlex)`
  cursor: pointer;
  position: relative;
  height: auto;
  width: auto;
  gap: 10px;
  padding: 5px;
  border: 1px solid #edf3fb;
  border-radius: 4px;
  ${p =>
    p.isNewLine &&
    `
      display: grid;
      grid-auto-rows: max-content;
      grid-template-columns: repeat(2, 1fr); /* 让第二行自动变 2 列 */
      > *:nth-child(n+2) {
        grid-column: span 1; 
      }

      > *:nth-child(1) {
         grid-column: span 2; /* 第一行占 2 列 */
      }
  
  `}
`

export default ({
  active = true,
  isNewLine = false,
  content = '',
  ...props
}) => {
  const list = content?.split('') || []
  return (
    <Box
      bg={active ? '#7aa2eb' : 'transparent'}
      isNewLine={isNewLine}
      {...props}
    >
      {list.map((s, i) => {
        return <Bg key={i} active={active} bgi={IMAGES[`s${s}`]} />
      })}
    </Box>
  )
}
