import React from 'react'
import styled from 'styled-components'
import { AroundFlex, BetweenFlex } from '../Flex'
import { CommonSpan } from '../Text'
import { useSelector } from 'react-redux'
const DataBox = styled(AroundFlex)`
  width: 100%;
  height: 30px;
  line-height: 30px;
  &:nth-child(even) {
    background-color: #fff;
  }
  &:nth-child(odd) {
    background-color: ${p => p.theme.colors.secondBg};
  }
`
const Excision = styled.div`
  width: 33%;
  height: 30px;
  text-align: center;
`
const LittleBox = styled(BetweenFlex)`
  text-align: center;
  position: relative;
`
const ImgBox = styled.div`
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
`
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
const ShowBox = ({ title, active, ...item }) => {
  return (
    <DataBox>
      <Excision>
        <LittleBox>
          <ImgBox> {active && <CurrentTag>当前</CurrentTag>}</ImgBox>
          <CommonSpan fontSize="0" active={active} width="100%">
            VIP{item.level}
          </CommonSpan>
        </LittleBox>
      </Excision>
      <Excision>
        <CommonSpan fontSize="0" color={active ? '#9d7e47' : '#7f7f7f'}>
          {item.deposit}+
        </CommonSpan>
      </Excision>
      <Excision>
        <LittleBox>
          <CommonSpan
            fontSize="0"
            color={active ? '#9d7e47' : '#7f7f7f'}
            width="100%"
          >
            {item.betting}+
          </CommonSpan>
        </LittleBox>
      </Excision>
    </DataBox>
  )
}
const Alone = ({ title, data, ...props }) => {
  const { level } = useSelector(state => state.vip.userInfo)
  //const { level } = useSelector(state => state.user)
  return (
    <div>
      {data.map((item, index) => (
        <ShowBox
          {...item}
          key={index}
          {...props}
          title={title}
          active={level === item.level}
        />
      ))}
    </div>
  )
}
export default Alone
