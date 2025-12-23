import React from 'react'
import styled from 'styled-components'
import { BetweenFlex } from '../Flex'
import { CommonSpan } from '../Text'
import { CardBox } from '../Box'

const TotalContent = styled.div`
  border-radius: 6px;
  overflow: hidden;
`
const TotalText = styled(BetweenFlex)`
  padding: 10px;
  height: auto;
  &:nth-child(odd) {
    background-color: ${p => p.theme.colors.secondBg};
  }
  &:nth-child(even) {
    background-color: ${p => p.theme.colors.default};
  }
`
const DetailBox = ({ data = {} }) => {
  let now = new Date()
  const sumArr = Object.keys(data).map(i => Number(data[i]))
  const sumVal =
    sumArr.length > 0
      ? sumArr.reduce((a, b) => {
          return a + b
        })
      : 0
  return (
    <CardBox align mt="2">
      <BetweenFlex mb="2">
        <CommonSpan color="#333">权益总览</CommonSpan>
        <CommonSpan fontSize="12px">截至 {now.toLocaleDateString()}</CommonSpan>
      </BetweenFlex>
      <TotalContent>
        <TotalText>
          <CommonSpan fontSize="0">周俸禄</CommonSpan>
          <CommonSpan active fontSize="0">
            ￥{data.wages_discount}
          </CommonSpan>
        </TotalText>
        <TotalText>
          <CommonSpan fontSize="0">转账充值奖励</CommonSpan>
          <CommonSpan active fontSize="0">
            ￥{data.depositcard_discount}
          </CommonSpan>
        </TotalText>
        <TotalText>
          <CommonSpan fontSize="0">返水奖励</CommonSpan>
          <CommonSpan active fontSize="0">
            ￥{data.fs_discount}
          </CommonSpan>
        </TotalText>
        <TotalText>
          <CommonSpan fontSize="0">VIP晋级礼包</CommonSpan>
          <CommonSpan active fontSize="0">
            ￥{data.levelup_discount}
          </CommonSpan>
        </TotalText>
        <TotalText>
          <CommonSpan fontSize="0">总计</CommonSpan>
          <CommonSpan active fontSize="0">
            ￥{sumVal}
          </CommonSpan>
        </TotalText>
      </TotalContent>
    </CardBox>
  )
}

export default DetailBox
