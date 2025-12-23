/**
 * 规则页面组件
 */
import React from 'react'
import styled from 'styled-components'
import { AroundFlex, BetweenFlex } from '../Flex'
import { CommonSpan } from '../Text'
import Usdt from '../../pages/help/Usdt'

const ColumnTitle = styled(AroundFlex)`
  background: ${props => props.theme.colors.golds[3]};
  line-height: ${props => (props.lineHeight ? props.lineHeight : '30px')};
  height: ${props => (props.height ? props.height : '30px')};
`

const RulesHeader = ({ data }) => {
  return (
    <ColumnTitle>
      {data.map((item, index) => (
        <CommonSpan size="small" color="black" key={index}>
          {item.title}
        </CommonSpan>
      ))}
    </ColumnTitle>
  )
}

const RuleTipLayout = styled.div`
  width: 95%;
  margin: 0 10px;
  margin-top: 54px;
  line-height: 20px;
`
export const RuleTip = ({ value }) => {
  return (
    <RuleTipLayout>
      <CommonSpan active size="small">
        {value}
      </CommonSpan>
    </RuleTipLayout>
  )
}

const DataBox = styled.div`
  width: 100%;
  margin-bottom: 15px;
`
const DataTitle = styled.div`
  margin-bottom: 10px;
`

/***
 * hide:控制箭头的显示隐藏
 */
export const ShowBox = ({ level, content, render }) => {
  return (
    <DataBox>
      <DataTitle>
        <CommonSpan active>{level}</CommonSpan>
      </DataTitle>
      <CommonSpan fontSize="0" lineHeight="1.5">
        {render ? render() : content}
      </CommonSpan>
    </DataBox>
  )
}

export const RulesContent = ({ data, ...props }) => {
  return (
    <div>
      {data.map((item, index) => (
        <ShowBox {...item} key={index} {...props} />
      ))}
    </div>
  )
}

const Jump = styled(BetweenFlex)`
  flex-direction: column;
  display: ${props => (props.flag ? 'block' : 'none')};
`
const JumpUp = styled.div`
  width: 100%;
`
const JumpDown = styled.div`
  width: 100%;
  text-align: center;
  line-height: 30px;
  background: ${props => props.theme.colors.golds[3]};
`
/**
 * title:按钮中的字体控制
 * Component：传入组件
 */

const NoData = () => <div>无数据</div>
export const JumpBox = ({
  title,
  Component = NoData,
  flag,
  search,
  ...props
}) => {
  return (
    <Jump flag={flag}>
      {props.level === 'USDT支付' ? (
        <Usdt {...search} />
      ) : (
        <div>
          <JumpUp>
            <Component {...props} />
          </JumpUp>
          <JumpDown>
            <CommonSpan color="black">{title}</CommonSpan>
          </JumpDown>
        </div>
      )}
    </Jump>
  )
}

export default RulesHeader
