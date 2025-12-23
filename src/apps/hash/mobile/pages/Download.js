import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { CommonSpan } from '../components/Text'
import FillImg from '../components/Img'
import { Header } from '../components/Header'
import CenterFlex, { StartFlex } from '../components/Flex'
import { funDownload, browser } from 'utils'
import CONFIG from 'config'
import { useTranslation } from 'react-i18next'

const IMAGES = {
  xiazai: require('../assets/img/download/xiazai.jpg'),
  1: require('../assets/img/download/ios/1.png'),
  2: require('../assets/img/download/ios/2.png'),
  3: require('../assets/img/download/ios/3.png'),
  4: require('../assets/img/download/ios/4.png'),
  5: require('../assets/img/download/ios/5.png'),
  6: require('../assets/img/download/ios/6.png'),
  7: require('../assets/img/download/ios/7.png'),
  8: require('../assets/img/download/ios/8.png'),
  9: require('../assets/img/download/ios/9.png')
}

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 0 0 50px;
  overflow: hidden;
  background: rgba(61, 24, 15, 1);
  font-size: 0;
`

const Download = props => {
  const [isTop, setIsTop] = useState(true)
  const { t } = useTranslation()
  const listener = () =>
    setIsTop(
      !(document.documentElement.scrollTop || document.body.scrollTop > 0)
    )
  useEffect(() => {
    window.addEventListener('scroll', listener)
    return () => {
      window.removeEventListener('scroll', listener)
    }
  })

  return (
    <Layout>
      <Header
        title={t('下载APP')}
        bgc={isTop ? 'transparent' : 'white'}
        textColor={isTop ? 'white' : '#333'}
        serverColor={isTop ? 'white' : '#4080FF'}
      />
      <StartFlex
        style={{ position: 'relative', overflow: 'hidden', fontSize: '0' }}
      >
        <FillImg src={IMAGES.xiazai} />
        <CenterFlex
          flexDirection="column"
          style={{
            position: 'absolute',
            bottom: '10px',
            left: 0,
            width: '100%',
            height: '20px'
          }}
        >
          <CommonSpan color="white" fontSize="18px">
            {t('安装教程')}
          </CommonSpan>
        </CenterFlex>
      </StartFlex>
      <FillImg src={IMAGES['1']} mt="10px" />
      <FillImg src={IMAGES['2']} mt="10px" />
      <FillImg src={IMAGES['3']} mt="10px" />
      <FillImg src={IMAGES['4']} mt="10px" />
      <FillImg src={IMAGES['5']} mt="10px" />
      <FillImg src={IMAGES['6']} mt="10px" />
      <FillImg src={IMAGES['7']} mt="10px" />
      <FillImg src={IMAGES['8']} mt="10px" />
      <FillImg src={IMAGES['9']} mt="10px" />
      <CenterFlex
        height="40px"
        bg="rgba(220, 155, 61, 1)"
        borderRadius="8px"
        color="white"
        fontSize="14px"
        onClick={() => {
          if (browser.versions.ios) {
            funDownload(CONFIG.iosAppUrl)
          } else {
            funDownload(CONFIG.androidAppUrl)
          }
        }}
        style={{
          position: 'fixed',
          bottom: '60px',
          left: '50%',
          width: '90%',
          transform: 'translateX(-50%)'
        }}
      >
        {t('立即下载')}
      </CenterFlex>
    </Layout>
  )
}

export default Download
