import React from 'react'
import styled from 'styled-components'
import { Header } from 'components/Header'
import { useSelector } from 'react-redux'
import { navigate } from '@reach/router'
import { useTranslation } from 'react-i18next'
import { CenterFlex, Button, Img, Text } from 'components/El'
import HelpServer from 'components/HelpServer'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  padding: 60px 10px;
  overflow: hidden;
  background: #f6f9fe;
`

const EmailBound = () => {
  const { t } = useTranslation()
  const { email } = useSelector(state => state.user)
  return (
    <Layout>
      <Header title={t('绑定邮箱')} right={<CenterFlex width="20px" />} />
      <CenterFlex
        bg="#fff"
        boxShadow="0 0 12px 0 #cfdff0"
        height="auto"
        borderRadius="8px"
        flexDirection="column"
        padding="20px 0"
      >
        <Img
          src={require('assets/user/email_bound.png')}
          width="123px"
          height="auto"
          flexDirection="column"
        />
        <Text color="#333" fontSize="14px" mt="20px">
          {t('已绑定邮箱地址')}
        </Text>
        <Text color="#1c9cea" fontSize="14px" mt="5px">
          {email}
        </Text>
        <Button
          width="152px"
          height="40px"
          mt="25px"
          color="#fff"
          fontSize="14px"
          bg="active"
          onClick={() => navigate('/user/set_email')}
        >
          修改邮箱
        </Button>
      </CenterFlex>
      <HelpServer mt="10px" />
    </Layout>
  )
}

export default EmailBound
