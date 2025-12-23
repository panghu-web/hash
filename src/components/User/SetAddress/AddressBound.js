import React from 'react'
import styled from 'styled-components'
import { Header } from 'components/Header'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { CenterFlex, Img, Text } from 'components/El'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  padding: 60px 10px;
  overflow: hidden;
  background: #f6f9fe;
`

export default () => {
  const { t } = useTranslation()
  const { address } = useSelector(state => state.user)
  return (
    <Layout>
      <Header title={t('绑定TRC20地址')} right={<CenterFlex width="20px" />} />
      <CenterFlex
        bg="#fff"
        boxShadow="0 0 12px 0 #cfdff0"
        height="auto"
        borderRadius="8px"
        flexDirection="column"
        padding="20px 0"
      >
        <Img
          src={require('assets/user/address_bound.png')}
          width="123px"
          height="auto"
          flexDirection="column"
        />
        <Text color="#333" fontSize="14px" mt="20px">
          {t('已绑定TRC20地址')}
        </Text>
        <Text color="#1c9cea" fontSize="14px" mt="5px">
          {address}
        </Text>
      </CenterFlex>
    </Layout>
  )
}
