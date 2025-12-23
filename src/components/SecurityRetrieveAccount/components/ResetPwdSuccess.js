import React from 'react'
import { useTranslation } from 'react-i18next'
// import { useDispatch, useSelector } from 'react-redux'
import MessageModel from 'components/MessageModel'
import { CenterFlex, BetweenFlex, StartFlex, Text, Img } from 'components/El'
import useStartBehavior from 'hooks/useStartBehavior'

const Content = ({ hideClick, outerProps, extra }) => {
  const { t } = useTranslation()
  const { setStep, setEta } = extra || {}
  const { startLogin } = useStartBehavior()
  return (
    <StartFlex flexDirection="column" bg="#fff" padding="20px">
      <CenterFlex flexDirection="column">
        <Img
          src={require('assets/safety/success.png')}
          width="65px"
          height="auto"
          mb="10px"
        />
        <Text color="#575e71" fontSize="14px" lineHeight="20px">
          {t('重置密码成功')}
        </Text>
      </CenterFlex>
      <BetweenFlex height="40px" mt="20px">
        <CenterFlex
          color="#fff"
          fontSize="14px"
          bg="#24b3a2"
          borderRadius="8px"
          width="48%"
          style={{
            cursor: 'pointer'
          }}
          onClick={() => {
            hideClick()
            setEta({})
            setStep('VerifyAddress')
            outerProps.hideClick && outerProps.hideClick()
          }}
        >
          {t('取消')}
        </CenterFlex>
        <CenterFlex
          color="#fff"
          fontSize="14px"
          bg="active"
          borderRadius="8px"
          width="48%"
          style={{
            cursor: 'pointer'
          }}
          onClick={() => {
            hideClick()
            startLogin()
            outerProps.hideClick && outerProps.hideClick()
          }}
        >
          {t('前往登录')}
        </CenterFlex>
      </BetweenFlex>
    </StartFlex>
  )
}
const RSModal = props => {
  const { t } = useTranslation()
  const { visible, extra, setVisible, outerProps } = props
  return visible ? (
    <MessageModel
      mask={visible}
      model={visible}
      title={t('温馨提示')}
      buttonShow={false}
      Contents={Content}
      extra={extra}
      outerProps={outerProps}
      hideMaskClick={() => {
        setVisible(false)
      }}
      hideClick={() => {
        setVisible(false)
      }}
      style={{
        height: 'auto',
        width: '86%',
        background: 'none'
      }}
    />
  ) : null
}

export default RSModal
