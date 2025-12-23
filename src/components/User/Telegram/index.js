import React from 'react'
import styled from 'styled-components'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Header } from 'components/Header'
import { CenterFlex, Text, Img } from 'components/El'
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

export default () => {
  const { t } = useTranslation()
  const { t_username } = useSelector(state => state.user)
  const { bot_username } = useSelector(state => state.hash)
  return (
    <Layout>
      <Header title={t('绑定Telegram')} right={<CenterFlex width="20px" />} />
      <CenterFlex
        flexDirection="column"
        bg="#fff"
        borderRadius="8px"
        padding="10px"
        height="auto"
      >
        <Img
          src={require('assets/user/telegram.png')}
          width="126px"
          height="auto"
          style={{ borderRadius: '50%' }}
        />
        <Text color="#909fbb" fontSize="14px" mt="10px">
          {t('Telegram已绑定')}
        </Text>
        <Text color="active" fontSize="14px" mt="5px">
          @{t_username}
        </Text>
        <CenterFlex
          width="137px"
          height="40px"
          borderRadius="8px"
          bg="active"
          color="white"
          fontSize="14px"
          mt="20px"
          mb="10px"
          onClick={() => {
            window._open(`https://t.me/${bot_username}`, '_blank')
          }}
        >
          {t('修改Telegram')}
        </CenterFlex>
      </CenterFlex>
      <HelpServer mt="10px" />
    </Layout>
  )
}
