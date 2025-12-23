/**
 * 规则页面组件
 */
import React, { useState } from 'react'
import styled from 'styled-components'
import { AroundFlex, BetweenFlex } from '../Flex'
import { CommonSpan } from '../Text'
import Icon from '../IconFont'
import { useSelector } from 'react-redux'
export const Layout = styled.div`
  width: 100%;
  min-height: 100%;
  padding: 44px 10px 70px;
  box-sizing: border-box;
`
export const ListBox = styled.div`
  border-radius: 10px;
  overflow: hidden;
  margin-top: 20px;
`
const ColumnTitle = styled(AroundFlex)`
  background-color: ${p => p.theme.colors['text-gray']};
  line-height: ${props => (props.lineHeight ? props.lineHeight : '30px')};
  height: ${props => (props.height ? props.height : '30px')};
`

const RulesHeader = ({ data }) => {
  return (
    <ColumnTitle>
      {data.map((item, index) => (
        <CommonSpan fontSize="0" color="#333" key={index}>
          {item.title}
        </CommonSpan>
      ))}
    </ColumnTitle>
  )
}

export const RuleTip = ({ value }) => {
  return (
    <CommonSpan color="#8E8E99" fontSize="0" lineHeight="20px">
      {value}
    </CommonSpan>
  )
}
const DataBoxWrap = styled.div`
  &:nth-child(even) {
    background-color: #fff;
  }
  &:nth-child(odd) {
    background-color: ${p => p.theme.colors.secondBg};
  }
`
const DataBox = styled(AroundFlex)`
  width: 100%;
  height: 30px;
  line-height: 30px;
`

const Excision = styled.div`
  width: 50%;
  height: 30px;
  text-align: center;
`
const LittleBox = styled.div`
  text-align: center;
  position: relative;
`
const ImgBox = styled.div`
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
`
const ArrowBox = styled.div`
  position: absolute;
  right: 0;
  top: 0;
`
const Div = styled.div`
  display: inline-block;
  transform: ${props => (props.flag ? 'rotate(270deg)' : 'rotate(90deg)')};
  transition: ${props => (props.flag ? '0.3s' : '0.3s')};
`
const Arrow = ({ flag }) => (
  <CommonSpan fontSize="0" marginRight="5px">
    <Div flag={flag}>
      <Icon className="icon-return" size="small" />
    </Div>
  </CommonSpan>
)
const CurrentTag = styled.div`
  background-color: rgb(202, 249, 130);
  color: #2b3e0b;
  font-size: 10px;
  line-height: 20px;
  padding: 0 7px;
  border-top-right-radius: 10px;
  border-bottom-right-radius: 10px;
`
/***
 * hide:控制箭头的显示隐藏
 */
const ShowBox = ({ title, field, Mode, active, ...item }) => {
  const [flag, setFlag] = useState(false)
  return (
    <DataBoxWrap>
      <DataBox
        onClick={() => {
          setFlag(!flag)
        }}
      >
        <Excision>
          <LittleBox>
            <ImgBox>{active && <CurrentTag>当前</CurrentTag>}</ImgBox>
            <CommonSpan fontSize="0" active={active}>
              VIP{item.level}
            </CommonSpan>
          </LittleBox>
        </Excision>
        <Excision>
          <LittleBox>
            <CommonSpan fontSize="0" active={active}>
              {item[field]}
            </CommonSpan>
            <ArrowBox>
              <Arrow flag={flag} />
            </ArrowBox>
          </LittleBox>
        </Excision>
      </DataBox>
      <JumpBox title={title} Component={Mode} flag={flag} {...item} />
    </DataBoxWrap>
  )
}

export const RulesContent = ({ title, data, field, ...props }) => {
  const { level } = useSelector(state => state.vip.userInfo)
  //const { level } = useSelector(state => state.user)
  return (
    <>
      {data.map((item, index) => (
        <ShowBox
          {...item}
          key={index}
          field={field}
          {...props}
          title={title}
          active={level === item.level}
        />
      ))}
    </>
  )
}

const Jump = styled(BetweenFlex)`
  flex-direction: column;
  display: ${props => (props.flag ? 'flex' : 'none')};
  align-items: center;
  padding: 10px 0;
`

/**
 * title:按钮中的字体控制
 * Component：传入组件
 */

const NoData = () => <div>无数据</div>
export const JumpBox = ({ title, Component = NoData, flag, ...props }) => {
  return (
    <Jump flag={flag}>
      <Component {...props} />
      <CommonSpan active fontSize="0">
        {title}
      </CommonSpan>
    </Jump>
  )
}

export default RulesHeader
