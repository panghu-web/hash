import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { useSelector } from 'react-redux'
import * as queryString from 'query-string'
import { CenterFlex, Flex } from 'components/El'
import Header from '../../../components/desktop/Header'
import useGamePublicState from 'hooks/useGamePublicState'
import useFormatBlockData from 'hooks/useFormatBlockData'
import useShopCart from 'hooks/useShopCart'
import useLotteryGroupCollect from 'hooks/useLotteryGroupCollect'
import GameLotterySourceModal from 'components/HashLottery/GameLotterySourceModal'
import ColdHotOmissionSetModal from './components/ColdHotOmissionSetModal'
import GameSwitch from '../components/GameSwitch'
import GameBlock from './components/GameBlock'
import SwitchPanel from './components/SwitchPanel'
import SwitchGame from './components/SwitchGame'
import ShopCart from './components/ShopCart'
import RecentlyBetRecords from './RecentlyBetRecords'
import BetRecords from './BetRecords'
import TrendChart from './TrendChart'
import SidebarTab from '../components/SidebarTab'

/** 彩票 ****** 官方盘 */

import { SSC_MAP } from './games/SSC' //时时彩类型玩法模版
import { SYXW_MAP } from './games/SYXW' //十一选五类型玩法模版
import { PK10_MAP } from './games/PK10' //PK10类型玩法模版
import { KS_MAP } from './games/KS' //快三类型玩法模版
import { PC28_MAP } from './games/PC28' //PC28类型玩法模版
import { SD_MAP } from './games/3D' //3D类型玩法模版
import { KSC_MAP } from './games/KSC' //快速彩类型玩法模版
import { LHC_MAP } from './games/LHC' //六合彩类型玩法模版

/** 彩票 ****** 双面盘 */

const OfficialGamesMap = {
  时时彩: SSC_MAP,
  十一选五: SYXW_MAP,
  PK10: PK10_MAP,
  快三: KS_MAP,
  PC28: PC28_MAP,
  '3D': SD_MAP,
  快速彩: { ...SSC_MAP, ...KSC_MAP },
  六合彩: LHC_MAP
}

const Empty = props => (
  <CenterFlex height="20px">{props?.publicState?.pageTab}</CenterFlex>
)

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
//官方
const OfficialGamesBet = ({ publicState, formatBlockData }) => {
  const { data, game } = publicState
  const Game = OfficialGamesMap?.[data?.group_rule]?.[game?.full_name] || Empty
  const shopCartState = useShopCart({ publicState })
  const lotteryGroupCollectState = useLotteryGroupCollect({ publicState })
  return (
    <>
      <Game
        publicState={publicState}
        shopCartState={shopCartState}
        formatBlockData={formatBlockData}
        SwitchGame={
          <SwitchGame
            publicState={publicState}
            lotteryGroupCollectState={lotteryGroupCollectState}
          />
        }
      />
      <ShopCart publicState={publicState} shopCartState={shopCartState} />
      <RecentlyBetRecords publicState={publicState} />
      <ColdHotOmissionSetModal publicState={publicState} />
    </>
  )
}
//双面
const DoubleSidedGamesBet = ({ publicState }) => {
  // const Game = OfficialGamesMap[publicState.game?.full_name] || Empty
  // const shopCartState = useShopCart({ publicState })
  // const lotteryGroupCollectState = useLotteryGroupCollect({ publicState })
  return (
    <>
      <CenterFlex>双面盘</CenterFlex>
      {/* <Game
        publicState={publicState}
        shopCartState={shopCartState}
        SwitchGame={
          <SwitchGame
            publicState={publicState}
            lotteryGroupCollectState={lotteryGroupCollectState}
          />
        }
      /> */}
      {/* <ShopCart publicState={publicState} shopCartState={shopCartState} /> */}
      {/* <RecentlyBetRecords publicState={publicState} /> */}
      {/* <ColdHotOmissionSetModal publicState={publicState} /> */}
    </>
  )
}
const BET_MAP = {
  official: OfficialGamesBet,
  double_sided: DoubleSidedGamesBet
}

const Bet = props => {
  const { publicState } = props
  const Com = BET_MAP[publicState?.plateType] || Empty
  return <Com {...props} />
}

const PageMap = {
  bet: Bet,
  record: BetRecords,
  chart: TrendChart
}

export default () => {
  const q_tab = queryString.parse(window.location.search).tab
  const [tab, setTab] = useState(q_tab)
  useEffect(() => {
    setTab(q_tab)
  }, [q_tab])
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
  const Page = PageMap[publicState?.pageTab] || Empty
  return (
    <Layout>
      <Header {...data} setTab={setTab} />
      <Flex
        flexDirection="column"
        height="auto"
        width="1200px"
        margin="0 auto"
        style={{ position: 'relative' }}
      >
        <SidebarTab
          style={{
            position: 'absolute',
            left: '-45px',
            top: '70px'
          }}
        />
        <GameSwitch
          setGameTab={setTab}
          data={publicState.data}
          extraFlag={publicState?.pageTab === 'bet'}
          handleChange={() => publicState?.setPageTab('bet')}
        />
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
        <Page publicState={publicState} formatBlockData={formatBlockData} />
      </Flex>
      <GameLotterySourceModal data={data} />
    </Layout>
  )
}
