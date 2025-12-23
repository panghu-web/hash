import React, { useState } from 'react'
import styled from 'styled-components'
import { Toast } from 'antd-mobile'
import { navigate, useLocation } from '@reach/router'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Header } from 'components/Header'
import withData from 'hoc/withData'
import { ListLoading } from 'components/Loading'
import {
  copyTextToClipboard,
  installGoogleAuthenticator
  // setLocalCache
} from 'utils'
import { Flex, CenterFlex, BetweenFlex, Button, Text, Img } from 'components/El'
// import { setShowModal } from 'slices/ui'
import { fetchGoogleqr } from 'slices/security'
import useCheckBinding from 'hooks/useCheckBinding'
import IconFont from 'components/IconFont'
import QRCodeModal from './components/QRCodeModal'
import BackupModal from './components/BackupModal'
// import useStartBehavior from 'hooks/useStartBehavior'

const g1 = require('assets/user/authenticator/g1.jpg')
const g2 = require('assets/user/authenticator/g2.jpg')

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  padding: 44px 0 0 0;
  overflow: hidden;
  background: #f6f9fe;
`
const ItemBox = styled(Flex)`
  flex-direction: column;
  height: auto;
  padding: 0 16px;
  counter-increment: increment;
`
const Title = styled(Flex)`
  align-items: center;
  height: auto;
  padding: 12px 0;
  color: #575e71;
  font-size: 14px;
  font-weight: 600;

  &::before {
    content: counter(increment);
    display: flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    margin-right: 10px;
    border-radius: 9px;
    background-color: #e1f1ff;
    font-size: 12px;
    color: #ce1c0d;
  }
`

const Ellipsis = styled(Text)`
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
`

const Authenticator = () => {
  const { t } = useTranslation()
  const { qrData } = useSelector(state => state.security)
  const { handleCheckBindingWp } = useCheckBinding()
  // const { startAccountManage } = useStartBehavior()
  const [visible, setVisible] = useState(false)
  const {
    state: { type, tfa_key }
  } = useLocation()
  const [visibleBackup, setVisibleBackup] = useState(false)
  return (
    <Layout>
      <Header
        title={t('谷歌验证器')}
        bgc={'white'}
        textColor={'#333'}
        serverColor={'#4080FF'}
      />
      <CenterFlex
        height="auto"
        padding="10px"
        bg="#ffe8e8"
        color="#ff3636"
        fontSize="12px"
      >
        {t('请勿泄露此谷歌密钥，以免增加账号安全风险。')}
      </CenterFlex>
      <ItemBox>
        <Title>{t('打开谷歌验证器，然后点')} +</Title>
        <CenterFlex height="auto" px="52.5px">
          <Flex
            height="136px"
            bg="#fff"
            borderRadius="8px"
            style={{
              boxShadow: '0 0 10px 1px #eaf0ff'
            }}
          >
            <Img src={g1} height="100%" my="8px" />
          </Flex>
        </CenterFlex>
      </ItemBox>
      <ItemBox>
        <Title>{t('选择输入设置密钥')}</Title>
        <CenterFlex height="auto" px="52.5px">
          <Flex
            height="136px"
            bg="#fff"
            borderRadius="8px"
            style={{
              boxShadow: '0 0 10px 1px #eaf0ff'
            }}
          >
            <Img src={g2} height="100%" my="8px" />
          </Flex>
        </CenterFlex>
      </ItemBox>
      {qrData.secret_key && (
        <ItemBox>
          <Title>{t('输入以下设置密钥')}</Title>
          <CenterFlex flexDirection="column" height="auto" px="52.5px">
            <CenterFlex
              height="auto"
              padding="13px 10px"
              bg="#fff"
              borderRadius="8px"
              overflow="hidden"
              style={{
                boxShadow: '0 0 10px 1px #eaf0ff'
              }}
            >
              <Ellipsis fontSize="14px" maxWidth="85%">
                {qrData.secret_key}
              </Ellipsis>
              <IconFont
                className={'icon-copy1'}
                color="#324558"
                style={{ fontSize: '12px', marginLeft: '8' }}
                onClick={() => {
                  copyTextToClipboard(qrData.secret_key)
                  Toast.success(t('复制成功'), 5)
                }}
              />
            </CenterFlex>
            <CenterFlex
              height="auto"
              mt="10px"
              padding="13px 10px"
              bg="#FFF5F4"
              borderRadius="8px"
              color="active"
              fontSize="14px"
              fontWeight="600"
              onClick={() => setVisible(true)}
            >
              {t('显示二维码')}
            </CenterFlex>
          </CenterFlex>
        </ItemBox>
      )}

      <BetweenFlex
        height="60px"
        bg="#fff"
        padding="10px 5px"
        style={{
          position: 'fixed',
          left: '50%',
          transform: 'translateX(-50%)',
          bottom: 0,
          maxWidth: 500,
          zIndex: 5
        }}
      >
        <Button
          mx="5px"
          color="white"
          fontSize="14px"
          fontWeight="bold"
          type="button"
          onClick={() => installGoogleAuthenticator()}
        >
          <CenterFlex bg={'#FFF5F4'} height="40px" borderRadius="8px">
            <Text fontSize="14px" color="active" ml="5px">
              {t('下载谷歌验证器')}
            </Text>
          </CenterFlex>
        </Button>
        <Button
          mx="5px"
          color="white"
          fontSize="14px"
          fontWeight="bold"
          type="button"
          onClick={() => setVisibleBackup(true)}
        >
          <CenterFlex bg={'active'} height="40px" borderRadius="8px">
            <Text fontSize="14px" color="white" ml="5px">
              {t('下一步')}
            </Text>
          </CenterFlex>
        </Button>
      </BetweenFlex>
      <QRCodeModal visible={visible} onClose={() => setVisible(false)} />
      <BackupModal
        type={type}
        visible={visibleBackup}
        onClose={() => setVisibleBackup(false)}
        onNext={() => {
          setVisibleBackup(false)
          handleCheckBindingWp(() => {
            navigate(`/user/security`, {
              state: {
                type,
                tfa_key
              }
            })
          })
        }}
      />
    </Layout>
  )
}

export default withData({
  action: fetchGoogleqr,
  Loading: ListLoading
})(Authenticator)
// export default Authenticator
