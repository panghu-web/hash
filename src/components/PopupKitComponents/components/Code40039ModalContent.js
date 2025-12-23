import React from 'react'
// import styled from 'styled-components'
import { navigate } from '@reach/router'
import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { setShowModal } from 'slices/ui'
import { StartFlex, CenterFlex, BetweenFlex, Text } from 'components/El'
import { hasMobile } from 'utils'
import useStartBehavior from 'hooks/useStartBehavior'

const Code40039ModalContent = ({ hideClick }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { startLogin } = useStartBehavior()
  return (
    <StartFlex flexDirection="column" bg="#fff" padding="20px">
      <CenterFlex>
        <Text color="#575e71" fontSize="14px" lineHeight="20px">
          {t('该地址已被绑定')}！
        </Text>
      </CenterFlex>
      <BetweenFlex mt="20px" height="40px">
        <CenterFlex
          color="active"
          fontSize="14px"
          bg="#e1f1ff"
          borderRadius="8px"
          width="48%"
          onClick={() => {
            dispatch(
              setShowModal({
                type: 'CARDS_BIND_CANCEL'
              })
            )
          }}
        >
          {t('稍后找回')}
        </CenterFlex>
        <CenterFlex
          color="#fff"
          fontSize="14px"
          bg="active"
          borderRadius="8px"
          width="48%"
          onClick={() => {
            hasMobile() ? navigate('/securityRetrieveAccount') : startLogin()
            hideClick()
          }}
        >
          {t('找回账号')}
        </CenterFlex>
      </BetweenFlex>
    </StartFlex>
  )
}
export default Code40039ModalContent
