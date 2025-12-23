import React from 'react'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { setVisible } from 'slices/ui'
import MessageModel from 'components/MessageModel'
import { CenterFlex, BetweenFlex, StartFlex, Text, Img } from 'components/El'
import useStartBehavior from 'hooks/useStartBehavior'

const RetrieveAccountResetPwsSuccessContent = ({
  handleCancel,
  hideClick,
  extra
}) => {
  const { t } = useTranslation()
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
          onClick={() => {
            hideClick()
            handleCancel()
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
          onClick={() => {
            hideClick()
            startLogin()
          }}
        >
          {t('前往登录')}
        </CenterFlex>
      </BetweenFlex>
    </StartFlex>
  )
}
const RetrieveAccountResetPwsSuccess = ({ handleCancel }) => {
  const { t } = useTranslation()
  const { visible, type, extra } = useSelector(state => state.ui)
  const dispatch = useDispatch()
  const show = visible && type === 'RetrieveAccountResetPwsSuccess'
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t('温馨提示')}
      buttonShow={false}
      Contents={RetrieveAccountResetPwsSuccessContent}
      extra={extra}
      handleCancel={handleCancel}
      hideMaskClick={() => {
        dispatch(setVisible(false))
        handleCancel()
      }}
      hideClick={() => {
        dispatch(setVisible(false))
        handleCancel()
      }}
      style={{
        height: 'auto',
        width: '86%',
        background: 'none'
      }}
    />
  ) : null
}

export default RetrieveAccountResetPwsSuccess
