import React from 'react'
import styled from 'styled-components'
import FillImg from '../../components/Img'
import { Header } from '../../components/Header'
import { useTranslation } from 'react-i18next'

const IMAGES = {
  overseas_id: require('../../assets/img/help/overseas_id.jpg')
}

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 44px 10px 60px;
  overflow: hidden;
  background: #fff;
`

const OverseasID = props => {
  const { t } = useTranslation()
  return (
    <Layout>
      <Header title={t('海外ID修改教程')} />
      <FillImg src={IMAGES.overseas_id} style={{ width: '100%' }} mt="10px" />
    </Layout>
  )
}

export default OverseasID
