import React from 'react'
import styled from 'styled-components'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { CenterFlex, Text, Img } from 'components/El'
import HelpServer from 'components/HelpServer'
import { TitleTop } from 'components/Header'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  padding: 0 10px 60px;
`

export default () => {
  const { t } = useTranslation()
  const { t_username } = useSelector(state => state.user)
  const { bot_username } = useSelector(state => state.hash)
  return (
    <Layout>
      <TitleTop title={'绑定Telegram'} />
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
