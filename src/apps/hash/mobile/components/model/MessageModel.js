/**
 * 消息model
 */
import React from 'react'
import styled from 'styled-components'
import CenterFlex, { BetweenFlex } from '../Flex'
import Icon from '../IconFont'
import Button from '../Button'
import { CommonSpan } from '../Text'

const Layout = styled.div`
  width: 100%;
  height: 100%;
  position: fixed;
  top: 0;
  z-index: 5;
  max-width: 500px;
  display: ${props => (props.mask ? 'block' : 'none')};
  background: rgba(0, 0, 0, 0.3);
  animation: show 0.3s ease-in-out;
  @keyframes show {
    from {
      background: rgba(0, 0, 0, 0);
    }
    to {
      background: rgba(0, 0, 0, 0.3);
    }
  }
`

const Box = styled(BetweenFlex)`
  width: 90%;
  height: auto;
  flex-direction: column;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: saturate(180%) blur(20px);
  border-radius: 10px;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 10;
  overflow: hidden;
`
const All = styled(BetweenFlex)`
  flex-direction: column;
  border-radius: 10px 10px 0 0;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: saturate(180%) blur(20px);
  height: auto;
  max-height: 95%;
  position: absolute;
  width: 100%;
  left: 0;
  bottom: 0;
  z-index: 10;
  overflow: auto;
  animation: move 0.3s ease-in-out;
  @keyframes move {
    from {
      bottom: -100%;
    }
    to {
      bottom: 0;
    }
  }
`
const Header = styled(BetweenFlex)`
  height: 40px;
  padding: 0 10px;
  position: sticky;
  top: 0;
  z-index: 10;
  background: #fff;
`
const LeftHeader = styled.div`
  height: 40px;
  text-align: left;
  line-height: 40px;
`
const RightHeader = styled.div`
  width: 20px;
  height: 20px;
`

const Content = styled(BetweenFlex)`
  flex-direction: column;
`

const ButtonBox = styled(CenterFlex)`
  width: 90%;
  height: 60px;
  display: ${props => (props.buttonShow ? 'block' : 'none')};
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
const Model = ({
  title = '主题',
  Contents,
  confirm = '确定',
  headStyle,
  buttonShow = true,
  confirmHandClick,
  ...props
}) => {
  return (
    <Box {...props} onClick={event => event.stopPropagation()}>
      <Header style={headStyle}>
        <span style={{ width: '20px' }}></span>
        <LeftHeader>
          <CommonSpan color="active" fontSize="18px" fontWeight="bold">
            {title}
          </CommonSpan>
        </LeftHeader>
        <RightHeader
          onClick={() => props.hideMaskClick && props.hideMaskClick()}
        >
          <Icon
            className="icon-guanbi"
            color="#333"
            style={{ fontSize: '20px' }}
          />
        </RightHeader>
      </Header>
      <Content>
        <Contents {...props} />
        <ButtonBox buttonShow={buttonShow}>
          <Button
            variant="primary"
            style={{ border: 'none' }}
            onClick={() => {
              confirmHandClick && confirmHandClick()
            }}
          >
            {confirm}
          </Button>
        </ButtonBox>
      </Content>
    </Box>
  )
}

const ModelBottom = ({
  title = '主题',
  Contents,
  confirm = '确定',
  headStyle,
  buttonShow = true,
  confirmHandClick,
  ...props
}) => {
  return (
    <All {...props} onClick={event => event.stopPropagation()}>
      <Header style={headStyle}>
        <span style={{ width: '20px' }}></span>
        <LeftHeader>
          <CommonSpan color="active" fontSize="18px" fontWeight="bold">
            {title}
          </CommonSpan>
        </LeftHeader>
        <RightHeader
          onClick={() => props.hideMaskClick && props.hideMaskClick()}
        >
          <Icon
            className="icon-guanbi"
            color="#333"
            style={{ fontSize: '20px' }}
          />
        </RightHeader>
      </Header>
      <Content>
        <Contents {...props} />
        <ButtonBox buttonShow={buttonShow}>
          <Button
            variant="primary"
            onClick={() => {
              confirmHandClick && confirmHandClick()
            }}
          >
            {confirm}
          </Button>
        </ButtonBox>
      </Content>
    </All>
  )
}
export const MessageModelBottom = ({ mask, ...props }) => {
  return (
    <Layout mask={mask ? 1 : 0} onClick={() => props.hideClick()}>
      <ModelBottom {...props} />
    </Layout>
  )
}

const MessageModel = ({ mask, ...props }) => {
  return (
    <Layout mask={mask ? 1 : 0} onClick={() => props.hideClick()}>
      <Model {...props} />
    </Layout>
  )
}

export default MessageModel
