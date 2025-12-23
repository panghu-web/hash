import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { hideErrorModal } from 'slices/ui'
import MessageModel, { MessageModelBottom } from 'components/MessageModel'
import { BetweenFlex, CenterFlex, Text, AroundFlex } from 'components/El'
import ExceptionTipsContent from './PopupKitComponents/components/ExceptionTipsContent'
import { GoogleAuthenticator } from './PopupKitComponents'
import InitialBindingPasswordModalContent from './PopupKitComponents/components/InitialBindingPasswordModalContent'
import ForceUpdateModalContent from './PopupKitComponents/components/ForceUpdateModalContent'

// 直接复用原有的 MessageModalContent 组件
const ErrorModalContent = ({ hideClick, extra = {} }) => {
  const {
    onConfirm,
    onCancel,
    confirmText = '确认',
    cancelText = '取消',
    text = '',
    message = '',
    danger_text = '',
    Custom = null,
    contentStyle = {},
    template = null
  } = extra

  return (
    <BetweenFlex
      flexDirection="column"
      padding="10px 12px 0"
      height="auto"
      style={contentStyle}
    >
      <CenterFlex flexDirection="column">
        <Text
          color="#575e71"
          fontSize="14px"
          textAlign="center"
          lineHeight="20px"
        >
          {text}
        </Text>
        <Text
          color="#575e71"
          fontSize="14px"
          textAlign="center"
          lineHeight="20px"
          {...(template
            ? { dangerouslySetInnerHTML: { __html: template } }
            : { children: message })}
        ></Text>
        <Text
          color="#ff3636"
          fontSize="14px"
          textAlign="center"
          lineHeight="20px"
        >
          {danger_text}
        </Text>
        {typeof Custom === 'function' ? (
          <Custom
            onConfirm={onConfirm}
            onCancel={onCancel}
            hideClick={hideClick}
          />
        ) : (
          Custom
        )}
      </CenterFlex>
      {(onConfirm || onCancel) && (
        <AroundFlex height="36px" mt="15px">
          {onCancel && (
            <CenterFlex
              width="45%"
              bg="#e1f1ff"
              borderRadius="8px"
              color="active"
              style={{
                cursor: 'pointer'
              }}
              onClick={() => {
                hideClick()
                onCancel('cancel')
              }}
            >
              <Text>{cancelText}</Text>
            </CenterFlex>
          )}
          {onConfirm && (
            <CenterFlex
              width="45%"
              bg="active"
              borderRadius="8px"
              color="#fff"
              style={{
                cursor: 'pointer'
              }}
              onClick={() => {
                hideClick()
                onConfirm('confirm')
              }}
            >
              <Text>{confirmText}</Text>
            </CenterFlex>
          )}
        </AroundFlex>
      )}
    </BetweenFlex>
  )
}

// 错误弹框组件，叠加在原有弹框之上
const ErrorModal = () => {
  const dispatch = useDispatch()
  const { errorModal } = useSelector(state => state.ui)
  const { visible, type, extra = {} } = errorModal
  
  // 根据弹框类型设置默认标题
  const getDefaultTitle = () => {
    switch (type) {
      case 'ExceptionTips':
        return '异常提示'
      case 'googleAuthenticator':
        return '谷歌验证码'
      case 'InitialBindingPasswordModal':
        return '安全设置'
      case 'ForceUpdateModal':
        return '安全更新'
      default:
        return '温馨提示'
    }
  }
  
  const {
    title = getDefaultTitle(),
    maxWidth,
    modalLocation = 'center',
    zIndex = 9999 // 更高的层级，确保在其他弹框之上
  } = extra

  // 支持所有类型的错误弹框，不仅仅是 Message
  const show = visible && type
  const Model = modalLocation === 'center' ? MessageModel : MessageModelBottom
  const _maxWidth = maxWidth || (modalLocation === 'center' ? '460px' : '100%')

  // 根据不同类型渲染不同内容
  const getContents = () => {
    switch (type) {
      case 'Message':
        return ErrorModalContent
      case 'ExceptionTips':
        return ExceptionTipsContent
      case 'googleAuthenticator':
        // GoogleAuthenticator 是完整组件，需要特殊处理
        return ({ hideClick, extra }) => (
          <GoogleAuthenticator 
            values={extra} 
            onClose={hideClick}
          />
        )
      case 'InitialBindingPasswordModal':
        return InitialBindingPasswordModalContent
      case 'ForceUpdateModal':
        return ForceUpdateModalContent
      default:
        return ErrorModalContent
    }
  }

  const handleHideClick = () => {
    dispatch(hideErrorModal())
    // 如果有自定义的关闭回调，也执行它
    if (extra.onClose) {
      extra.onClose()
    }
  }

  return show ? (
    <Model
      mask={show}
      model={show}
      title={title}
      Contents={getContents()}
      extra={{ ...extra, hideClick: handleHideClick }}
      buttonShow={false}
      hideMaskClick={handleHideClick}
      hideClick={handleHideClick}
      style={{
        maxWidth: _maxWidth,
        zIndex: zIndex
      }}
    />
  ) : null
}

export default ErrorModal
