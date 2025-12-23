import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { useSelector } from 'react-redux'
import * as queryString from 'query-string'
import { useTranslation } from 'react-i18next'
import FillImg from '../../components/Img'
import { Header } from '../../components/Header'
// import { Tab, BetAddress } from './HowToPlay'

const IMAGES = {
  saoma: require('../../assets/img/home/saoma.png'),
  wznn: require('../../assets/img/help/graphics/wznn.jpg'),
  niuniu: require('../../assets/img/help/graphics/niuniu.jpg'),
  wsds: require('../../assets/img/help/graphics/wsds.jpg'),
  xyds: require('../../assets/img/help/graphics/xyds.jpg'),
  xyhx: require('../../assets/img/help/graphics/xyhx.jpg'),
  yfcwsds: require('../../assets/img/help/graphics/yfcwsds.jpg'),
  xyzx: require('../../assets/img/help/graphics/xyzx.jpg')
}

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 88px 10px 60px;
  overflow: hidden;
  background: #fff;
`

const Graphics = props => {
  const { t } = useTranslation()
  const [tab, setTab] = useState(queryString.parse(window.location.search).tab)
  const { hashGameMap } = useSelector(state => state.hash)
  const data = hashGameMap[tab]

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [tab])
  return (
    <Layout>
      <Header title={t('投注图文教程')} />
      {/*<Tab tab={tab} setTab={setTab} />*/}
      <FillImg setTab={setTab} src={IMAGES[data.type]} />
      {/*<BetAddress data={data} />*/}
    </Layout>
  )
}

export default Graphics
