import React from 'react'
import { CenterFlex, Text, Img } from 'components/El'
import { useTranslation } from 'react-i18next'

export default () => {
  const { t } = useTranslation()
  return (
    <CenterFlex
      width="100%"
      maxWidth="500px"
      height="100vh"
      bg="rgba(0,0,0,0.3)"
      style={{
        position: 'fixed',
        top: 0,
        zIndex: 10
      }}
    >
      <CenterFlex
        width="120px"
        height="120px"
        bg="rgba(0, 0, 0, 0.8)"
        borderRadius="12px"
        padding="10px"
        flexDirection="column"
      >
        <Img src={require('assets/bet/fp.png')} width="44px" height="auto" />
        <Text color="#fff" fontSize="14px" mt="5px">
          {t('当前已封盘')}
        </Text>
        <Text color="#fff" fontSize="14px" mt="3px">
          {t('请稍后下注')}
        </Text>
      </CenterFlex>
    </CenterFlex>
  )
}
