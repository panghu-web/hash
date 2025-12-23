import React from 'react'
import styled from 'styled-components'
import { CenterFlex, BetweenFlex, Button, Text } from 'components/El'
import Icon from 'components/IconFont'

const isMQ = window.location.pathname === '/hashLottery'

const Layout = styled.div`
  width: 100%;
  left: 50%;
  transform: translateX(-50%);
  height: 100%;
  position: fixed;
  top: 0;
  z-index: ${props => props.zIndex || 5};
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
  max-width: 500px;
  ${isMQ &&
    `
       @media (max-width: 500px) {
        max-width: 500px;
       }
       @media (min-width: 501px) {
        max-width:500px;
      }
    `}
  flex-direction: column;
  background: rgba(255, 255, 255, 0.9);
  //backdrop-filter: saturate(180%) blur(20px);
  border-radius: 10px;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 10;
`
const All = styled(BetweenFlex)`
  flex-direction: column;
  border-radius: 10px 10px 0 0;
  background-image: ${props =>
    props.backgroundImage ? `url(${props.backgroundImage})` : 'none'};
  background-repeat: no-repeat;
  background-position: top center;
  background-size: cover;

  /* backdrop-filter: saturate(180%) blur(20px); */
  height: auto;
  max-width: 500px;
  ${isMQ &&
    `
       @media (max-width: 500px) {
        max-width: 500px;
       }
       @media (min-width: 501px) {
        max-width: 500px;
      }
    `}
  max-height: 95%;
  position: absolute;
  width: 100%;
  left: 50%;
  transform: translateX(-50%);
  bottom: 0;
  z-index: 10;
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
`
const LeftHeader = styled.div`
  height: 40px;
  text-align: left;
  line-height: 40px;
`
const RightHeader = styled(CenterFlex)`
  width: 40px;
  height: 40px;
  position: absolute;
  right: 0;
  top: 0;
  z-index: 999;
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
  showTitle = true,
  showCloseIcon = true,
  confirmHandClick,
  ...props
}) => {
  return (
    <Box {...props} onClick={event => event.stopPropagation()}>
      {showCloseIcon && (
        <RightHeader
          onClick={() => {
            props.hideMaskClick && props.hideMaskClick()
            props.hideClick && props.hideClick()
          }}
        >
          <Icon
            className="icon-guanbi"
            color="#6476a0"
            style={{ fontSize: '24px' }}
          />
        </RightHeader>
      )}
      {showTitle && (
        <Header
          style={{
            background: '#f6f9fe',
            height: '40px',
            borderRadius: showCloseIcon ? '10px 10px 0 0' : '10px',
            position: 'sticky',
            top: 0,
            zIndex: 2,
            borderBottom: '1px solid #e7ebf9',
            ...headStyle
          }}
        >
          <span style={{ width: '20px' }}></span>
          <LeftHeader>
            {typeof title === 'object' && title}
            {typeof title === 'string' && (
              <Text color="#575e71" fontSize="14px" fontWeight="600">
                {title}
              </Text>
            )}
          </LeftHeader>
          <span style={{ width: '20px' }}></span>
        </Header>
      )}
      <Content
        style={{
          borderRadius: showTitle ? '0 0 10px 10px' : '10px',
          paddingBottom: '10px',
          background: '#fff',
          overflowX: 'auto'
        }}
      >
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
  showTitle = true,
  showCloseIcon = true,
  confirmHandClick,
  backgroundImage = '',
  ...props
}) => {
  return (
    <All
      backgroundImage={backgroundImage}
      {...props}
      onClick={event => event.stopPropagation()}
    >
      {showCloseIcon && (
        <RightHeader
          onClick={() => {
            props.hideMaskClick && props.hideMaskClick()
            props.hideClick && props.hideClick()
          }}
        >
          <Icon
            className="icon-guanbi"
            color="#6476a0"
            style={{ fontSize: '24px' }}
          />
        </RightHeader>
      )}
      {showTitle && (
        <Header
          style={{
            background: '#f6f9fe',
            height: '40px',
            borderRadius: '10px 10px 0 0',
            position: 'sticky',
            top: 0,
            zIndex: 2,
            borderBottom: '1px solid #e7ebf9',
            ...headStyle
          }}
        >
          <span style={{ width: '20px' }}></span>
          <LeftHeader>
            {typeof title === 'object' && title}
            {typeof title === 'string' && (
              <Text color="#575e71" fontSize="14px" fontWeight="600">
                {title}
              </Text>
            )}
          </LeftHeader>
          <span style={{ width: '20px' }}></span>
        </Header>
      )}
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
export const MessageModelBottom = props => {
  const { mask, hideClick, extra = {} } = props
  const {
    maskClosable = false,
    showTitle = true,
    showCloseIcon = true,
    backgroundImage = ''
  } = extra || {}
  return (
    <Layout
      mask={mask ? 1 : 0}
      zIndex={props?.style?.zIndex || 5}
      onClick={() => maskClosable && hideClick()}
    >
      <ModelBottom
        {...props}
        showTitle={showTitle}
        showCloseIcon={showCloseIcon}
        backgroundImage={backgroundImage}
      />
    </Layout>
  )
}

const MessageModel = props => {
  const { mask, hideClick, extra = {} } = props
  const { maskClosable = true, showTitle = true, showCloseIcon = true } =
    extra || {}
  return (
    <Layout
      mask={mask ? 1 : 0}
      zIndex={props?.style?.zIndex || 5}
      onClick={() => !maskClosable && hideClick()}
    >
      <Model {...props} showTitle={showTitle} showCloseIcon={showCloseIcon} />
    </Layout>
  )
}

export default MessageModel
