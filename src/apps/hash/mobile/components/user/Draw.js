/**
 * 到底啦
 */

import React from 'react'
import styled from 'styled-components'
import FillImg from '../Img'
import { BetweenFlex } from '../Flex'
import { CommonSpan } from '../Text'

const ImgLine = {
  line: require('../../assets/img/user/draw.png')
}

const Show = styled.div`
  width: 100%;
  height: 20px;
  margin: 10px 0;
  display: ${props => (props.arrive ? 'none' : 'block')};
`
const Box = styled(BetweenFlex)``
const Line = styled.div`
  text-align: center;
`
//到底啦组件
const Draw = ({ arrive }) => (
  <Show arrive={arrive}>
    <Box>
      <Line style={{ width: '25%', marginLeft: '10%' }}>
        <FillImg src={ImgLine.line} />
      </Line>
      <Line style={{ width: '20%' }}>
        <CommonSpan style={{ color: '#666666' }}>到底啦</CommonSpan>
      </Line>
      <Line style={{ width: '25%', marginRight: '10%' }}>
        <FillImg src={ImgLine.line} />
      </Line>
    </Box>
  </Show>
)

export default Draw
