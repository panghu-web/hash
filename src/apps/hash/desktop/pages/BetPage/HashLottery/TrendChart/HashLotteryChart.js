import React, { useState } from 'react'
import styled from 'styled-components'
import { useSelector } from 'react-redux'
import * as queryString from 'query-string'
import { Flex } from 'components/El'
import useGamePublicState from 'hooks/useGamePublicState'
import useFormatBlockData from 'hooks/useFormatBlockData'
import GameBlock from '../components/GameBlock'
import SwitchPanel from '../components/SwitchPanel'
import Page from '.'
import Header from '../../../../components/desktop/Header'

const Layout = styled.div`
  position: relative;
  width: 100%;
  min-width: 1200px;
  min-height: 100vh;
  box-sizing: border-box;
  background-color: #f6f9fe;
  padding-top: 90px;
  padding-bottom: 20px;
`

export default () => {
  const [tab, setTab] = useState(queryString.parse(window.location.search).tab)
  const { lotteryGamesMap } = useSelector(state => state.lottery)
  const data = lotteryGamesMap[tab] || {}
  const publicState = useGamePublicState({
    data,
    pageTabList: ['bet', 'record']
  })
  const formatBlockData = useFormatBlockData({
    publicState,
    ...(['official'].includes(publicState?.plateType)
      ? { defaultFameNumCode: [0, 1, 2, 3, 4] }
      : publicState?.pageTab === 'chart' ||
        ['/hashLotteryChart'].includes(window.location.pathname)
      ? {
          defaultFameNumCode:
            publicState?.trendChartState?.trendChartModel?.numCode
        }
      : ['record'].includes(publicState?.pageTab)
      ? { defaultFameNumCode: [0, 1, 2, 3, 4] }
      : {})
  })
  return (
    <Layout>
      <Header {...data} setTab={setTab} />
      <Flex
        flexDirection="column"
        height="auto"
        width="1200px"
        margin="0 auto"
        pt="10px"
      >
        <SwitchPanel
          setGameTab={setTab}
          Block={
            <GameBlock
              publicState={publicState}
              formatBlockData={formatBlockData}
            />
          }
          publicState={publicState}
        />
        <Page publicState={publicState} />
      </Flex>
    </Layout>
  )
}
