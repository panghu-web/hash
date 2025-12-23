/**
 *
 * 平台维护组件
 */

import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { closePlatformMaintain } from 'slices/platform'
import styled from 'styled-components'
import { BetweenFlex } from '../Flex'
import Icon from '../IconFont'
import { AutoImg } from '../Img'

const Img = {
  bg: require('../../assets/img/fix/bg.png'),
  railing: require('../../assets/img/fix/railing.png')
}
const Layout = styled.div`
  width: 100%;
  height: 100%;
  position: fixed;
  top: 0;
  z-index: 5;
  left: 0;
  display: ${props => (props.mask ? 'block' : 'none')};
  background: rgba(0, 0, 0, 0.5);
`

const Box = styled(BetweenFlex)`
  width: 90%;
  height: 40%;
  flex-direction: column;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 10;
`

const RightHeader = styled.div`
  width: 20px;
  height: 20px;
  position: absolute;
  right: 0;
  top: -20px;
`

const Content = styled.div`
  position: relative;
`

const Border = styled(BetweenFlex)`
  position: absolute;
  height: 30px;
  right: 10px;
  bottom: 30%;
  width: auto;
`
const Title = styled.div`
  height: 100%;
  border: 1px solid #e4e4e4;
  border-radius: 20px;
  color: #162038;
  font-size: 14px;
  font-weight: 700;
  background: #fff;
  text-align: center;
  line-height: 30px;
  padding: 0 10px;
`
const Time = styled.div`
  height: 100%;
  font-size: 12px;
  text-align: center;
  line-height: 30px;
  font-weight: 700;
  color: #e4e4e4;
`
const Font = styled.div`
  height: 100%;
  text-align: center;
  line-height: 30px;
  font-weight: 700;
  color: #e4e4e4;
`
const BoxButton = styled.div`
  width: 50%;
  height: 30px;
  position: absolute;
  bottom: 15px;
  right: 10px;
  background: ${p => p.theme.colors.active};
  color: ${p => p.theme.colors.primaryText};
  text-align: center;
  line-height: 30px;
  border-radius: 20px;
  font-weight: 700;
`
/**
 *
 * title：标题
 * Contents：内容
 * confirm：确定按钮
 * headStyle：表头样式
 * buttonShow：控制按钮显示隐藏
 * confirmHandClick:按钮事件
 * hideMaskClick：关闭事件
 */

const Contents = ({ maintain_start, maintain_end, hideMaskClick }) => {
  const dispatch = useDispatch()
  return (
    <>
      <RightHeader onClick={() => hideMaskClick()}>
        <Icon className="icon-cuo" color="#edcc5e" />
      </RightHeader>
      <AutoImg src={Img.bg} />
      <Border>
        <Title>维护时间</Title>
        <Time> {maintain_start}</Time>
        <Font>至</Font>
        <Time>{maintain_end}</Time>
      </Border>
      <BoxButton
        onClick={() => {
          dispatch(closePlatformMaintain())
        }}
      >
        选择其他游戏平台
      </BoxButton>
    </>
  )
}

const Model = ({
  title = '主题',
  Contents,
  confirm = '确定',
  headStyle,
  buttonShow = true,
  confirmHandClick,
  hideMaskClick,
  ...props
}) => {
  return (
    <Box {...props} onClick={event => event.stopPropagation()}>
      <Content>
        <Contents {...props} hideMaskClick={hideMaskClick} />
      </Content>
    </Box>
  )
}

const MessageModel = ({ mask, hideClick, ...props }) => {
  return (
    <Layout mask={mask ? 1 : 0} onClick={() => hideClick()}>
      <Model {...props} />
    </Layout>
  )
}
const PlatformMaintain = () => {
  const dispatch = useDispatch()
  const {
    visible,
    maintain_start,
    maintain_end
  } = useSelector(({ platform }) => ({ ...platform }))
  return (
    <div>
      {visible && (
        <MessageModel
          mask={visible}
          title="提示信息"
          hideMaskClick={() => dispatch(closePlatformMaintain())}
          hideClick={() => dispatch(closePlatformMaintain())}
          Contents={Contents}
          maintain_start={maintain_start}
          maintain_end={maintain_end}
          style={{ height: 'auto' }}
        />
      )}
    </div>
  )
}
export default PlatformMaintain
