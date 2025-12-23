import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { CommonSpan } from '../components/Text'
import FillImg from '../components/Img'
import { Header } from '../components/Header'
import CenterFlex, { BetweenFlex, StartFlex } from '../components/Flex'
import { copyTextToClipboard } from 'utils'
import { Toast } from 'antd-mobile'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import { navigate } from '@reach/router'

const IMAGES = {
  btn: require('../assets/img/promotion_consultation/btn.png'),
  wx: require('../assets/img/promotion_consultation/wx.png'),
  td: require('../assets/img/promotion_consultation/td.png'),
  qq: require('../assets/img/promotion_consultation/qq.png'),
  tg: require('../assets/img/promotion_consultation/tg.png'),
  content1: require('../assets/img/promotion_consultation/content1.jpg'),
  content2: require('../assets/img/promotion_consultation/content2.jpg')
}

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 0 0 50px;
  padding-top: 44px;
  overflow: hidden;
  background: #f6f9ff;
  font-size: 0;
`

const PromotionConsultation = props => {
  const [, setIsTop] = useState(true)
  const { t } = useTranslation()
  const { isAuthenticated } = useSelector(state => state.user)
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

  const list = [
    {
      label: t('纸飞机号：'),
      img: 'tg',
      value: '@v6has',
      url: 'https://t.me/v6has'
    },
    {
      label: t('土豆号：'),
      img: 'td',
      value: 'V6HASH',
      url: 'https://ptcc.in/V6HASH'
    }
    // { label: t('QQ号：'), img: 'qq', value: '2846117410' }
    // { label: t('微信号：'), img: 'wx', value: 'V6HASH' }
  ]

  return (
    <Layout>
      <Header
        title={t('代理模式')}
        bgc={'white'}
        textColor={'#333'}
        serverColor={'#4080FF'}
      />
      <FillImg src={IMAGES.content1} />
      <StartFlex
        style={{ position: 'relative', overflow: 'hidden', fontSize: '0' }}
      >
        <FillImg src={IMAGES.content2} />
        <StartFlex
          flexDirection="column"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%'
          }}
        >
          <CommonSpan color="#3F76FB" fontSize="14px" mt="15px">
            {t('申请负盈利或申请合伙人请联系以下代理专员')}
          </CommonSpan>
          {list.map((s, i) => (
            <CenterFlex
              style={{
                position: 'relative',
                overflow: 'hidden',
                fontSize: '0'
              }}
              height="36px"
              width="322px"
              mt="15px"
              key={i}
            >
              <FillImg src={IMAGES.btn} height="36px" width="322px" />
              <BetweenFlex
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%'
                }}
              >
                <StartFlex
                  style={{ flex: '1' }}
                  onClick={() => {
                    s.url && window._open(s.url, '_blank')
                  }}
                >
                  <FillImg src={IMAGES[s.img]} width="36px" height="36px" />
                  <CommonSpan
                    fontSize="14px"
                    color="white"
                    width="70px"
                    ml="10px"
                  >
                    {s.label}
                  </CommonSpan>
                  <CommonSpan
                    fontSize="14px"
                    color="white"
                    fontWeight="bold"
                    style={{ flex: '1' }}
                  >
                    {s.value}
                  </CommonSpan>
                </StartFlex>
                <CommonSpan
                  fontSize="14px"
                  color="#fff"
                  mr="10px"
                  onClick={() => {
                    copyTextToClipboard(s.value)
                    Toast.success(t('复制成功'), 1)
                  }}
                >
                  {t('复制')}
                </CommonSpan>
              </BetweenFlex>
            </CenterFlex>
          ))}
        </StartFlex>
      </StartFlex>
      <CenterFlex
        height="40px"
        borderRadius="8px"
        color="white"
        fontSize="14px"
        onClick={() => {
          isAuthenticated ? navigate('/user/promote') : navigate('/user/login')
        }}
        style={{
          position: 'fixed',
          bottom: '60px',
          left: '50%',
          width: '90%',
          transform: 'translateX(-50%)',
          background:
            'linear-gradient(180deg, rgba(96, 177, 255, 1) 0%, rgba(63, 118, 251, 1) 100%)',
          boxShadow: '0px 5px 5px rgb(63 118 251 / 35%)',
          borderWidth: '1px',
          borderStyle: 'solid',
          borderColor: 'rgba(255, 255, 255, 1)',
          borderRadius: '8px'
        }}
      >
        {t('立即加入代理')}
      </CenterFlex>
    </Layout>
  )
}

export default PromotionConsultation
