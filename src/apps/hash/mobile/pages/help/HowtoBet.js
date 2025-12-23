import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { useSelector } from 'react-redux'
import * as queryString from 'query-string'
import { useTranslation } from 'react-i18next'
import { Header } from 'components/Header'
import TabPage from 'components/Help/TabPage'
import { Img } from '../../../../../components/El'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 44px 0 50px;
  overflow: hidden;
  background: #f6f9fe;
`
const GameRules = ({ modelStore }) => {
  console.log(modelStore?.type, 'modelStore--')

  const data = {
    xyds: [
      require(`assets/help/xyds/1.jpg`),
      require(`assets/help/xyds/2.jpg`),
      require(`assets/help/xyds/3.jpg`)
    ],
    wsds: [
      require(`assets/help/wsds/1.jpg`),
      require(`assets/help/wsds/2.jpg`),
      require(`assets/help/wsds/3.jpg`)
    ],
    xyhx: [
      require(`assets/help/xyhx/1.jpg`),
      require(`assets/help/xyhx/2.jpg`),
      require(`assets/help/xyhx/3.jpg`)
    ],
    yfcwsds: [
      require(`assets/help/yfcwsds/1.jpg`),
      require(`assets/help/yfcwsds/2.jpg`),
      require(`assets/help/yfcwsds/3.jpg`)
    ],
    sfcwsds: [
      require(`assets/help/sfcwsds/1.jpg`),
      require(`assets/help/sfcwsds/2.jpg`),
      require(`assets/help/sfcwsds/3.jpg`)
    ],
    wfcwsds: [
      require(`assets/help/wfcwsds/1.jpg`),
      require(`assets/help/wfcwsds/2.jpg`),
      require(`assets/help/wfcwsds/3.jpg`)
    ],
    xyzx: [
      require(`assets/help/xyzx/1.jpg`),
      require(`assets/help/xyzx/2.jpg`),
      require(`assets/help/xyzx/3.jpg`)
    ],
    niuniu: [
      require(`assets/help/niuniu/1.jpg`),
      require(`assets/help/niuniu/2.jpg`),
      require(`assets/help/niuniu/3.jpg`)
    ],
    wznn: [
      require(`assets/help/wznn/1.jpg`),
      require(`assets/help/wznn/2.jpg`),
      require(`assets/help/wznn/3.jpg`)
    ],
    wsdx: [
      require(`assets/help/wznn/1.jpg`),
      require(`assets/help/wznn/2.jpg`),
      require(`assets/help/wznn/3.jpg`)
    ]
  }
  console.log(modelStore.type, '类型')
  const defaultModalStore = data[modelStore.type] || data.wsds
  return (
    <>
      {defaultModalStore.map(item => (
        <Img key={item} src={item} width="100%" height="auto" />
      ))}
    </>
  )
}

const HowTohelp = props => {
  const { t } = useTranslation()
  const { hashGameMap } = useSelector(state => state.hash)
  const hashGameData = Object.values(hashGameMap)
  const initTabIndex = hashGameData.findIndex(
    s => s.tab === queryString.parse(window.location.search).tab
  )
  const [tabIndex, setTabIndex] = useState(
    initTabIndex !== -1 ? initTabIndex : 0
  )
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [tabIndex])
  return (
    <Layout>
      <Header title={t('投注教程')} />
      <TabPage
        data={hashGameData}
        initialPage={tabIndex}
        tabBarFiled="name"
        onChange={(tab, index) => {
          setTabIndex(index)
        }}
        renderContent={item => <GameRules modelStore={hashGameMap[item.tab]} />}
      />
    </Layout>
  )
}

export default HowTohelp
