import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { useSelector } from 'react-redux'
import * as queryString from 'query-string'
import { TitleTop } from 'components/Header'
import GameRules from 'components/Help/GameRules'
import TabPage from './TabPage'

const Layout = styled.div`
  position: relative;
  //max-height: 750px;
  box-sizing: border-box;
  padding: 20px;
  overflow: hidden;
`

const HowToPlay = props => {
  const { hashGameMap } = useSelector(state => state.hash)
  const hashGameData = Object.values(hashGameMap)
  const initTabIndex = hashGameData.findIndex(
    s => s.tab === queryString.parse(window.location.search).tab
  )
  const [tabIndex, setTabIndex] = useState(
    initTabIndex !== -1 ? initTabIndex : 0
  )
  console.log(hashGameData, 'hashGameData-=-=-=')
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [tabIndex])
  return (
    <Layout>
      <TitleTop
        titleTop={'帮助中心'}
        link={'/help/home'}
        title={'玩法教程'}
        style={{ marginBottom: '0px' }}
      />
      <div style={{ marginBottom: '20px' }} />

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
