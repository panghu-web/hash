import React from 'react'
import styled from 'styled-components'
import { Header } from '../components/Header'
import { useTranslation } from 'react-i18next'
import { StartFlex } from '../components/Flex'
import { CommonSpan } from '../components/Text'
import FillImg from '../components/Img'
import CONFIG from 'config'

const IMAGES = {
  img1: require('../assets/img/verify_balance/1.jpg'),
  img2: require('../assets/img/verify_balance/2.jpg'),
  img3: require('../assets/img/verify_balance/3.jpg'),
  img4: require('../assets/img/verify_balance/4.jpg'),
  img5: require('../assets/img/verify_balance/5.jpg'),
  img6: require('../assets/img/verify_balance/6.jpg')
}

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 44px 0 60px;
  overflow: hidden;
  background: #f6f9ff;
`

const VerifyBalance = () => {
  const { t } = useTranslation()
  return (
    <Layout>
      <Header title={t('如何验证余额')} />
      <StartFlex
        flexDirection="column"
        padding="0 10px"
        style={{ alignItems: 'flex-start' }}
        mt="20px"
      >
        <CommonSpan fontSize="14px" color="active" fontWeight="bold">
          {t('方法一：')}
        </CommonSpan>
        <CommonSpan fontSize="12px" color="#333" lineHeight="20px" mt="1">
          {t('1、推荐前往')}
          <CommonSpan
            fontSize="12px"
            color="active"
            lineHeight="20px"
            onClick={() => {
              window._open(
                'https://tronscan.io/#/address/TNjZYR1NKSAs3vQATagfDZE9MzERhV5nxc/contracts',
                '_blank'
              )
            }}
          >
            {t('【波场官网https://tronscan.io/】')}
          </CommonSpan>
          {t('，搜索地址查看地址资产状况')}
        </CommonSpan>
        <FillImg src={IMAGES.img1} mt="10px" />
        <CommonSpan fontSize="12px" color="#333" lineHeight="20px" mt="10px">
          {t('2、')}
          <CommonSpan fontSize="12px" color="active" lineHeight="20px">
            {CONFIG.site_name}
            {t('哈希官方奖池地址')}
          </CommonSpan>
          {t('如下图所示')}
        </CommonSpan>
        <FillImg src={IMAGES.img2} mt="10px" />
        <CommonSpan fontSize="12px" color="#333" lineHeight="20px" mt="10px">
          {t('3、点击')}
          <CommonSpan fontSize="12px" color="active" lineHeight="20px">
            {t('“资产总览”')}
          </CommonSpan>
        </CommonSpan>
        <FillImg src={IMAGES.img3} mt="10px" />
        <CommonSpan fontSize="12px" color="#333" lineHeight="20px" mt="10px">
          {t('4、')}
          <CommonSpan fontSize="12px" color="active" lineHeight="20px">
            {t('奖池余额')}
          </CommonSpan>
          {t('如下图所示')}
        </CommonSpan>
        <FillImg src={IMAGES.img4} mt="20px" />
        <CommonSpan fontSize="14px" color="active" fontWeight="bold">
          {t('方法二：')}
        </CommonSpan>
        <CommonSpan fontSize="12px" color="#333" lineHeight="20px" mt="1">
          {t('1、在活动详情页点击')}
          <CommonSpan fontSize="12px" color="active" lineHeight="20px">
            {t('“前往公链查询”')}
          </CommonSpan>
        </CommonSpan>
        <FillImg src={IMAGES.img5} mt="10px" />
        <CommonSpan fontSize="12px" color="#333" lineHeight="20px" mt="1">
          {t('2、点击')}
          <CommonSpan fontSize="12px" color="active" lineHeight="20px">
            {t('“在 tronscan.io 查看”')}
          </CommonSpan>
        </CommonSpan>
        <FillImg src={IMAGES.img6} mt="10px" />
        <CommonSpan fontSize="12px" color="#333" lineHeight="20px" mt="10px">
          {t('3、')}
          <CommonSpan fontSize="12px" color="active" lineHeight="20px">
            {CONFIG.site_name}
            {t('哈希官方奖池地址')}
          </CommonSpan>
          {t('如下图所示')}
        </CommonSpan>
        <FillImg src={IMAGES.img2} mt="10px" />
        <CommonSpan fontSize="12px" color="#333" lineHeight="20px" mt="10px">
          {t('4、点击')}
          <CommonSpan fontSize="12px" color="active" lineHeight="20px">
            {t('“资产总览”')}
          </CommonSpan>
        </CommonSpan>
        <FillImg src={IMAGES.img3} mt="10px" />
        <CommonSpan fontSize="12px" color="#333" lineHeight="20px" mt="10px">
          {t('5、')}
          <CommonSpan fontSize="12px" color="active" lineHeight="20px">
            {t('奖池余额')}
          </CommonSpan>
          {t('如下图所示')}
        </CommonSpan>
        <FillImg src={IMAGES.img4} mt="20px" />
      </StartFlex>
    </Layout>
  )
}
export default VerifyBalance
