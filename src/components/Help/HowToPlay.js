import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { useSelector } from 'react-redux'
import * as queryString from 'query-string'
import { useTranslation } from 'react-i18next'
import { Header } from 'components/Header'
import TabPage from 'components/Help/TabPage'
import GameRules from 'components/Help/GameRules'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 44px 0 50px;
  overflow: hidden;
  background: #f6f9fe;
`

const HowToPlay = props => {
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
      <Header title={t('玩法教程')} />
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

export default HowToPlay
