import React from 'react'
// import styled from 'styled-components'
// import { useSelector, useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { CenterFlex, StartFlex, BetweenFlex, Text } from 'components/El'

const SelectedModal = ({ hideClick }) => {
  const { t } = useTranslation()
  return (
    <StartFlex flexDirection="column" bg="#fff" padding="20px">
      <CenterFlex>
        <Text color="#575e71" fontSize="14px">
          {t('请选择您的验证方式')}
        </Text>
      </CenterFlex>
      <BetweenFlex height="40px" mt="20px">
        <CenterFlex
          color="active"
          fontSize="14px"
          bg="#e1f1ff"
          borderRadius="8px"
          width="48%"
          onClick={() => hideClick('large')}
        >
          {t('大额转账验证')}
        </CenterFlex>
        <CenterFlex
          color="white"
          fontSize="14px"
          bg="active"
          borderRadius="8px"
          width="48%"
          onClick={() => hideClick('small')}
        >
          {t('小额转账验证')}
        </CenterFlex>
      </BetweenFlex>
    </StartFlex>
  )
}
export default SelectedModal
