import React from 'react'
import styled from 'styled-components'
import Header from '../../components/desktop/Header'
import Weiget from '../Home/Weiget'
import Footer from '../../components/Footer/index'
import { Button, CenterFlex, ColumnCenterFlex, Img, Text } from 'components/El'
import Icon from 'components/IconFont2'
import { useSelector } from 'react-redux'
import { QRCodeSVG } from 'qrcode.react'
import { TENANT_ID } from 'constants.js'
import CONFIG from 'config'

const IMAGES = {
  bg: require('../../assets/img/install/bg.jpg'),
  qrCode: require('../../assets/img/install/qrCode.png'),
  v6: {
    person: require('../../assets/img/install/person.v6.png'),
    text: require('../../assets/img/install/text.v6.png')
  },
  m8: {
    person: require('../../assets/img/install/person.m8.png'),
    text: require('../../assets/img/install/text.m8.png')
  }
}

const Layout = styled.div`
  position: absolute;
  width: 100%;
  min-width: 1200px;
  min-height: 100vh;
  box-sizing: border-box;
  background-color: #f6f9fe;
  top: 0;
  left: 0;
  padding-bottom: 60px;
  background: url(${IMAGES.bg}) no-repeat;
  background-size: 100% 100%;
  padding-top: 120px;
`

const QrcodeBlock = ({ link, size = 128, img }) => {
  return (
    <div>
      <QRCodeSVG
        value={link}
        size={size}
        errorCorrectionLevel="H" // 容错级别设置为最高
        imageSettings={{
          src: img,
          x: undefined,
          y: undefined,
          height: 40,
          width: 40,
          excavate: true
        }}
      />
      {/*<CenterFlex*/}
      {/*  style={{*/}
      {/*    border: '1px solid #5180f6',*/}
      {/*    borderRadius: '8px',*/}
      {/*    padding: '8px',*/}
      {/*    gap: '10px',*/}
      {/*    margin: '20px 0'*/}
      {/*  }}*/}
      {/*>*/}
      {/*  <img src={IMAGES.android} alt="" />*/}
      {/*  <Text color={'#5180f6'} fontSize={'18px'} onClick={()=>{*/}
      {/*    navigate('/install')*/}
      {/*  }}>*/}
      {/*    APP下载*/}
      {/*  </Text>*/}
      {/*</CenterFlex>*/}
    </div>
  )
}

const Content = () => {
  const { android_download_url, ios_download_url } = useSelector(
    state => state.hash
  )
  return (
    <CenterFlex margin="auto" height="auto" width="auto">
      <ColumnCenterFlex width="auto">
        <Img src={IMAGES[TENANT_ID]?.text} width="360px" height="auto" />
        <ColumnCenterFlex
          bg="rgba(255, 255, 255, 0.38);"
          borderRadius="8px"
          margin="20px 0"
          border="1px solid #fff"
          padding="20px"
        >
          <QrcodeBlock
            link={window.location.href}
            size={260}
            img={CONFIG.m_logo}
          />
          <Button
            margin="20px 0"
            bg="#5180f6"
            borderRadius="8px"
            onClick={() => {
              window._open(android_download_url, '_blank')
            }}
          >
            <Icon className="icon-android" fontSize="14px" color="#fff" />
            <Text ml="5px" fontSize="14px" color="#fff">
              Android下载
            </Text>
          </Button>
          <Button
            bg="#5180f6"
            borderRadius="8px"
            onClick={() => {
              window._open(ios_download_url, '_blank')
            }}
          >
            <Icon className="icon-ios" fontSize="14px" color="#fff" />

            <Text ml="5px" fontSize="14px" color="#fff">
              IOS下载
            </Text>
          </Button>
        </ColumnCenterFlex>
      </ColumnCenterFlex>
      <Img
        marginLeft="20px"
        src={IMAGES[TENANT_ID]?.person}
        height="auto"
        width="auto"
      />
    </CenterFlex>
  )
}
export default () => {
  return (
    <Layout>
      <Header />
      <Weiget />
      <Content />
      <Footer bg="transparent" />
    </Layout>
  )
}
