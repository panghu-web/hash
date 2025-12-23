import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { useSelector } from 'react-redux'
import { navigate } from '@reach/router'
import * as queryString from 'query-string'
import { CenterFlex, StartFlex } from 'components/El'
import Header from '../components/Header'
import useGamePublicState from 'hooks/useGamePublicState'
import useFormatBlockData from 'hooks/useFormatBlockData'
import useLotteryGroupCollect from 'hooks/useLotteryGroupCollect'
import GameLotterySourceModal from 'components/HashLottery/GameLotterySourceModal'
import ColdHotOmissionSetModal from './components/ColdHotOmissionSetModal'
import useShopCart from 'hooks/useShopCart'
import PageTab from './components/PageTab'
import SwitchPanel from './components/SwitchPanel'
import GameBlock from './components/GameBlock'
import LotteryDraw from './LotteryDraw'
import ShopCart from './ShopCart'
import TrendChart from './TrendChart'
import ChaseNumber from './ChaseNumber'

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
  min-height: 100vh;
  box-sizing: border-box;
  padding: 44px 0 60px;
  overflow: hidden;
  background: rgba(243, 247, 255, 1);
`
//官方
const OfficialGamesBet = ({ publicState, formatBlockData, shopCartState }) => {
  const { data, game } = publicState
  const Game = OfficialGamesMap?.[data?.group_rule]?.[game?.full_name] || Empty
  const lotteryGroupCollectState = useLotteryGroupCollect({ publicState })
  return (
    <>
      <PageTab publicState={publicState} shopCartState={shopCartState} />
      <SwitchPanel
        publicState={publicState}
        shopCartState={shopCartState}
        Block={
          <GameBlock publicState={publicState} shopCartState={shopCartState} />
        }
        lotteryGroupCollectState={lotteryGroupCollectState}
      />
      <Game publicState={publicState} shopCartState={shopCartState} formatBlockData={formatBlockData}/>
      <ColdHotOmissionSetModal
        publicState={publicState}
        shopCartState={shopCartState}
      />
      <GameLotterySourceModal
        data={publicState.data}
        shopCartState={shopCartState}
      />
    </>
  )
}
//双面
const DoubleSidedGamesBet = ({
  publicState,
  formatBlockData,
  shopCartState
}) => {
  // const Game = OfficialGamesMap[publicState.game?.full_name] || Empty
  // const lotteryGroupCollectState = useLotteryGroupCollect({ publicState })
  return (
    <>
      <PageTab publicState={publicState} shopCartState={shopCartState} />
      <StartFlex>双面盘</StartFlex>
      {/* <SwitchPanel
        publicState={publicState}
        shopCartState={shopCartState}
        Block={
          <GameBlock publicState={publicState} shopCartState={shopCartState} />
        }
        lotteryGroupCollectState={lotteryGroupCollectState}
      /> */}
      {/* <Game publicState={publicState} shopCartState={shopCartState} /> */}
      {/* <ColdHotOmissionSetModal
        publicState={publicState}
        shopCartState={shopCartState}
      />
      <GameLotterySourceModal
        data={publicState.data}
        shopCartState={shopCartState}
      /> */}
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
  lottery_draw: LotteryDraw,
  chart: TrendChart,
  shopCart: ShopCart,
  chaseNumber: ChaseNumber
}

export default () => {
  const q_tab = queryString.parse(window.location.search).tab
  const [tab, setTab] = useState(q_tab)
  const { lotteryGamesMap } = useSelector(state => state.lottery)
  const data = lotteryGamesMap[tab] || {}
  const publicState = useGamePublicState({
    data,
    pageTabList: ['bet', 'lottery_draw', 'chart', 'shopCart', 'chaseNumber']
  })
  const formatBlockData = useFormatBlockData({
    publicState,
    ...(['official'].includes(publicState?.plateType)
      ? { defaultFameNumCode: [0, 1, 2, 3, 4] }
      : ['chart'].includes(publicState?.pageTab)
      ? {
          defaultFameNumCode:
            publicState?.trendChartState?.trendChartModel?.numCode
        }
      : ['shopCart'].includes(publicState?.pageTab)
      ? { defaultFameNumCode: [0, 1, 2, 3, 4] }
      : {})
  })

  const shopCartState = useShopCart({ publicState })

  const Page = PageMap[publicState?.pageTab] || Empty
  useEffect(() => {
    setTab(q_tab)
  }, [q_tab])
  return (
    <Layout>
      <Header
        {...data}
        setTab={setTab}
        handleBack={() => {
          if (publicState?.pageTab !== 'bet') {
            publicState.setPageTab('bet')
            return
          }
          navigate('/')
          // publicState?.pageTab === 'bet'
          //   ? navigate('/')
          //   : publicState.setPageTab('bet')
        }}
      />
      <Page
        publicState={publicState}
        formatBlockData={formatBlockData}
        shopCartState={shopCartState}
      />
    </Layout>
  )
}
