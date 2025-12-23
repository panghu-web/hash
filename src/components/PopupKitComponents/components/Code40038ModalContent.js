import React from 'react'
// import styled from 'styled-components'
import { navigate } from '@reach/router'
import { useTranslation } from 'react-i18next'
import withLogout from 'hoc/withLogout'
import { StartFlex, CenterFlex, BetweenFlex, Text } from 'components/El'
import useStartBehavior from 'hooks/useStartBehavior'

const WithLogoutButton = withLogout(CenterFlex)

const Code40038ModalContent = ({ extra, hideClick }) => {
  const { t } = useTranslation()
  const { startRegister } = useStartBehavior()
  return (
    <StartFlex flexDirection="column" bg="#fff" padding="20px">
      <CenterFlex>
        <Text color="#fe3636" fontSize="14px" lineHeight="20px">
          {t('该地址只能在注册账号的时候进行绑定')}
          <Text color="#575e71" fontSize="14px" lineHeight="20px">
            ，{t('请重新注册账号')}。
          </Text>
        </Text>
      </CenterFlex>
      <BetweenFlex>
        <WithLogoutButton
          mt="20px"
          height="40px"
          color="active"
          fontSize="14px"
          bg="#e1f1ff"
          borderRadius="8px"
          width="48%"
          handleSuccess={() => {
            hideClick()
            startRegister()
          }}
        >
          {t('退出账号')}
        </WithLogoutButton>
        <WithLogoutButton
          mt="20px"
          height="40px"
          color="active"
          fontSize="14px"
          bg="#e1f1ff"
          borderRadius="8px"
          width="48%"
          handleSuccess={() => {
            hideClick()
            navigate('/register', { state: { address: extra?.address || '' } })
          }}
        >
          {t('前往注册新账号')}
        </WithLogoutButton>
      </BetweenFlex>
    </StartFlex>
  )
}

export default Code40038ModalContent
