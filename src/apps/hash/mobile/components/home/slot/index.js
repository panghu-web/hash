/**
 *
 * 这里是电子组件
 */

import React from 'react'
import styled from 'styled-components'
import CenterFlex from '../../Flex'
import Icon from '../../IconFont'
import { CommonSpan } from '../../Text'
import { SlotNumber } from '../../Number'
import SlotData from '../../../data/home/slot.json'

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

const Slot = () => {
  const { title } = SlotData.top.data
  return (
    <Layout>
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
        <SlotNumber component={C} />
        <Xian />
      </CenterFlex>
    </Layout>
  )
}

export default Slot
