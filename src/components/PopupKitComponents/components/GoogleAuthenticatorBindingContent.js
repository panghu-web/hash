import React from 'react'
import { navigate } from '@reach/router'
import { useTranslation } from 'react-i18next'
import { StartFlex, CenterFlex, Text, BetweenFlex } from 'components/El'

const GoogleAuthenticatorBindingContent = ({ hideClick }) => {
  const { t } = useTranslation()
  return (
    <StartFlex flexDirection="column" bg="#fff" padding="20px">
      <CenterFlex height="auto">
        <Text color="#575e71">{t('请绑定谷歌验证器')}</Text>
      </CenterFlex>
      <BetweenFlex height="40px" mt="20px">
        <CenterFlex
          color="active"
          fontSize="14px"
          bg="#e1f1ff"
          borderRadius="8px"
          width="48%"
          onClick={() => {
            hideClick && hideClick()
          }}
        >
          {t('稍后绑定')}
        </CenterFlex>
        <CenterFlex
          color="white"
          fontSize="14px"
          bg="active"
          borderRadius="8px"
          width="48%"
          onClick={() => {
            navigate('/user/authenticator')
            hideClick && hideClick()
          }}
        >
          {t('去绑定')}
        </CenterFlex>
      </BetweenFlex>
    </StartFlex>
  )
}

export default GoogleAuthenticatorBindingContent
