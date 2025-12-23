import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { CenterFlex, BetweenFlex, StartFlex, Text } from 'components/El'
import { useTranslation } from 'react-i18next'
import MessageModel from 'components/MessageModel'
import { removeLocalCache } from 'utils'
import withLogout from 'hoc/withLogout'
import Content from './Content'

const Layout = styled.div`
  position: relative;
  min-height: 750px;
  box-sizing: border-box;
  width: 100%;
  padding: 44px 0 60px;
  overflow: hidden;
`

const WithLogoutButton = withLogout(CenterFlex)
const LogoutTipModal = ({ hideClick }) => {
  const { t } = useTranslation()
  return (
    <StartFlex flexDirection="column" bg="#fff" padding="20px">
      <CenterFlex>
        <Text color="#575e71" fontSize="14px">
          {t('是否退出登录')}？
        </Text>
      </CenterFlex>
      <BetweenFlex height="40px" mt="20px">
        <CenterFlex
          color="active"
          fontSize="14px"
          bg="#FFF5F4"
          borderRadius="8px"
          width="48%"
          onClick={hideClick}
        >
          {t('取消')}
        </CenterFlex>
        <WithLogoutButton
          color="white"
          fontSize="14px"
          bg="active"
          borderRadius="8px"
          width="48%"
          onClick={() => {
            hideClick()
          }}
        >
          {t('确定')}
        </WithLogoutButton>
      </BetweenFlex>
    </StartFlex>
  )
}
const BorderBottom = styled.div`
  padding-bottom: 20px;
  border-bottom: 1px solid #e7ebf9;
  width: 100%;
  margin-bottom: 20px;
`
const Title = () => (
  <BorderBottom>
    <Text color={'#575e71'} fontSize={'20px'}>
      安全中心
    </Text>
  </BorderBottom>
)
export default () => {
  const { t } = useTranslation()

  const [visible, setVisible] = useState(false)

  useEffect(() => {
    removeLocalCache('tfa_key')
  }, [])
  return (
    <Layout>
      <StartFlex flexDirection="column" px="15px" height="auto">
        <Title />

        <Content />
      </StartFlex>

      <MessageModel
        mask={visible}
        model={visible}
        title={t('温馨提示2')}
        buttonShow={false}
        Contents={LogoutTipModal}
        hideMaskClick={() => {
          setVisible(false)
        }}
        hideClick={() => {
          setVisible(false)
        }}
        style={{
          height: 'auto',
          width: '86%',
          background: 'none'
        }}
      />
    </Layout>
  )
}
