import React from 'react'
// import styled from 'styled-components'
import { navigate } from '@reach/router'
import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { setShowModal } from 'slices/ui'
import { StartFlex, CenterFlex, BetweenFlex, Text, Img } from 'components/El'

const UnboundFundPasswordModalContent = ({ hideClick }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  return (
    <StartFlex flexDirection="column" bg="#fff" padding="0 20px 20px">
      <Img src={require('assets/safety/fp.png')} height="auto" width="100%" />
      <CenterFlex height="auto" mt="20px">
        <Text color="#575e71">
          {t('为了您的资金安全，请设置您的资金密码。')}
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
            dispatch(
              setShowModal({
                type: 'FUND_PASSWORD_BIND_CANCEL'
              })
            )
          }}
        >
          {t('以后再说')}
        </CenterFlex>
        <CenterFlex
          color="white"
          fontSize="14px"
          bg="active"
          borderRadius="8px"
          width="48%"
          onClick={() => {
            navigate('/user/set_wp')
            hideClick()
          }}
        >
          {t('去设置')}
        </CenterFlex>
      </BetweenFlex>
    </StartFlex>
  )
}
export default UnboundFundPasswordModalContent
