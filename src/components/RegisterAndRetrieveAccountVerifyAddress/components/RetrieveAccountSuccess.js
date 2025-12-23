import React from 'react'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { setVisible } from 'slices/ui'
import MessageModel from 'components/MessageModel'
import { CenterFlex, BetweenFlex, StartFlex, Text, Img } from 'components/El'
import { navigate } from '@reach/router'
import useStartBehavior from 'hooks/useStartBehavior'

const RetrieveAccountSuccessContent = ({ hideClick, extra }) => {
  const { t } = useTranslation()
  const { data, checkSuccessData, amount_type } = extra || {}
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
        {amount_type === 'large' ? (
          <>
            <Text color="#575e71" fontSize="14px" lineHeight="20px">
              {t('验证成功')}！
              <Text color="active" fontSize="14px" lineHeight="20px">
                {data?.amount}
              </Text>
              TRX{t('已存入您的钱包余额')}
            </Text>
            <Text color="#575e71" fontSize="14px" lineHeight="20px">
              {t('您的账号是')}：
              <Text color="active" fontSize="14px" lineHeight="20px">
                {checkSuccessData?.data?.username}
              </Text>
            </Text>
          </>
        ) : (
          <>
            <Text color="#575e71" fontSize="14px" lineHeight="20px">
              {t('验证成功！您的账号是')}：
            </Text>
            <Text color="active" fontSize="14px" lineHeight="20px">
              {checkSuccessData?.data?.username}
            </Text>
          </>
        )}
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
            navigate('/retrieve_account_reset_pws', { state: { extra } })
          }}
        >
          {t('重置登录密码')}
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
const RetrieveAccountSuccess = () => {
  const { t } = useTranslation()
  const { visible, type, extra } = useSelector(state => state.ui)
  const dispatch = useDispatch()
  const show = visible && type === 'RetrieveAccountSuccess'
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t('温馨提示')}
      buttonShow={false}
      Contents={RetrieveAccountSuccessContent}
      extra={extra}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
      style={{
        height: 'auto',
        width: '86%',
        background: 'none'
      }}
    />
  ) : null
}

export default RetrieveAccountSuccess
