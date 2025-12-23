import styled from 'styled-components'
import React from 'react'
import { BetweenFlex, ColumnCenterFlex, Img, Text, Button } from 'components/El'
import { isIosEquipment } from 'utils'
import Icon from 'components/IconFont2'
import { useSelector } from 'react-redux'
import { navigate } from '@reach/router'
import { TENANT_ID } from 'constants.js'

const IMAGES = {
  bg: require('../../assets/img/install/bg.png'),
  person2: require('../../assets/img/install/person2.png'),
  v6: {
    icon: require('../../assets/img/install/icon.v6.png'),
    person: require('../../assets/img/install/person.v6.png'),
    text: require('../../assets/img/install/text.v6.png')
  },
  m8: {
    icon: require('../../assets/img/install/icon.v6.png'),
    person: require('../../assets/img/install/person.m8.png'),
    text: require('../../assets/img/install/text.m8.png')
  }
}
const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  overflow: hidden;
  background: url(${IMAGES.bg});
  background-size: cover;
  background-repeat: no-repeat;
  padding: 22px 16px;
  display: flex;
  flex-direction: column;
`
export default () => {
  const isIos = isIosEquipment()
  const { android_download_url } = useSelector(state => state.hash)
  return (
    <Layout>
      <ColumnCenterFlex>
        <Img
          src={IMAGES[TENANT_ID]?.icon}
          width="72px"
          height="auto"
          borderRadius="8px"
        />
        <ColumnCenterFlex padding="0 28px" margin="10px 0">
          <Img src={IMAGES[TENANT_ID]?.text} height="auto" />
          <Img margin="10px 0" src={IMAGES[TENANT_ID]?.person} height="auto" />
          <Img src={IMAGES.person2} height="auto" />
        </ColumnCenterFlex>
      </ColumnCenterFlex>
      {/* 按钮组 */}
      {isIos ? (
        <BetweenFlex
          mt="10px"
          style={{
            gap: '10px'
          }}
        >
          <Button
            bg="#5180f6"
            width="50%"
            onClick={() => {
              navigate('/IOSEazyInstall')

              // window.open(ios_download_url, '_blank')
            }}
          >
            <Icon className="icon-ios" fontSize="14px" color="#fff" />

            <Text ml="5px" color="#fff" fontSize="14px">
              官方下载
            </Text>
          </Button>
          <Button
            bg="#24b3a2"
            width="50%"
            onClick={() => {
              navigate('/IOSFastInstall')
            }}
          >
            <Icon className="icon-ios" fontSize="14px" color="#fff" />

            <Text ml="5px" color="#fff" fontSize="14px">
              精简下载
            </Text>
          </Button>
        </BetweenFlex>
      ) : (
        <BetweenFlex
          margin="auto 0 0"
          style={{
            gap: '10px'
          }}
        >
          <Button
            bg="#5180f6"
            width="100%"
            onClick={() => {
              window.open(android_download_url, '_blank')
            }}
          >
            <Icon className="icon-android" fontSize="14px" color="#fff" />

            <Text ml="5px" color="#fff" fontSize="14px">
              立即下载
            </Text>
          </Button>
        </BetweenFlex>
      )}
    </Layout>
  )
}
