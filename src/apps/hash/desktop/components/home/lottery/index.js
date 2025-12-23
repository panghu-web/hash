/**
 *
 * 这里是彩票组件
 */

import React from 'react'
import styled from 'styled-components'
import CenterFlex from '../../Flex'
import { CommonSpan } from '../../Text'
import Icon from '../../IconFont'
import Lotterydata from '../../../data/home/lottery.json'
import { LotteryNumber } from '../../Number'

const Layout = styled.div`
  width: 100%;
  height: 100%;
`
const Xian = styled.div`
  width:30px;
  border:1px solid ${props => props.theme.colors.golds[3]}
  margin-right:8px;
`

const C = props => (
  <CommonSpan
    active
    fontSize={window.screen.width <= 320 ? '16px' : '19px'}
    fontWeight="600"
    mr="2"
  >
    {props.children.toLocaleString()}
  </CommonSpan>
)

const Content = ({ data }) => {
  const { title } = data
  return (
    <CenterFlex>
      <Xian />
      <Icon
        className="icon-caijin"
        active
        style={{ fontSize: '24px' }}
        mr="2"
      />
      <CommonSpan
        active
        fontSize={window.screen.width <= 320 ? '13px' : '16px'}
        fontWeight="600"
        mr="1"
      >
        {title}
      </CommonSpan>
      <LotteryNumber component={C} />
      <Xian />
    </CenterFlex>
  )
}

const Lottery = () => (
  <Layout>
    <Content data={Lotterydata.top.data} />
  </Layout>
)

export default Lottery
