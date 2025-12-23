import React from 'react'
// import styled from 'styled-components'
import { navigate } from '@reach/router'
import { useTranslation } from 'react-i18next'
import { StartFlex, CenterFlex, BetweenFlex, Text } from 'components/El'

// 风险用户弹窗
const RiskyUsersAddressModalContent = ({ hideClick, extra }) => {
  const { t } = useTranslation()
  // withdrawal: 提款页唤起大小额验证, 验证成功返回原页面 isAuthenticator: 谷歌验证器唤起大小额验证
  const {
    wp_password,
    withdrawal = false,
    isAuthenticator = false,
    isBindAddressCheck = false
  } = extra
  return (
    <StartFlex flexDirection="column" bg="#fff" padding="20px">
      <CenterFlex>
        <Text color="#575e71">
          <Text color="#ff3636">{t('需验证您的TRC20地址')}</Text>
          {t('，请选择您的验证方式：')}
        </Text>
      </CenterFlex>
      <BetweenFlex height="40px" mt="20px">
        <CenterFlex
          color="active"
          fontSize="14px"
          bg="#e1f1ff"
          borderRadius="8px"
          width="48%"
          onClick={() => {
            navigate('/user/users_address', {
              replace: isAuthenticator,
              state: {
                type: 'large',
                withdrawal,
                isAuthenticator,
                wp_password,
                isBindAddressCheck
              }
            })
            hideClick()
          }}
        >
          {t('大额转账验证')}
        </CenterFlex>
        <CenterFlex
          color="active"
          fontSize="14px"
          bg="#e1f1ff"
          borderRadius="8px"
          width="48%"
          onClick={() => {
            navigate('/user/users_address', {
              replace: isAuthenticator,
              state: {
                type: 'small',
                withdrawal,
                isAuthenticator,
                wp_password,
                isBindAddressCheck
              }
            })
            hideClick()
          }}
        >
          {t('小额转账验证')}
        </CenterFlex>
      </BetweenFlex>
    </StartFlex>
  )
}

export default RiskyUsersAddressModalContent
