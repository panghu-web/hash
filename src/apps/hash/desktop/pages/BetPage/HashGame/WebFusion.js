import React, { useMemo, useState, useContext, useRef } from 'react'
import { StartFlex, Flex, ColumnFlex, CenterFlex } from 'components/El'
import { useSelector } from 'react-redux'
import { CURRENCY_All_UNIT } from 'enum'
import useRealData from 'hooks/useRealData'
import useLotteryBlockData from 'hooks/useLotteryBlockData'
import useManualBet from 'hooks/useManualBet'
import { LotteryBlock } from '../components/Fusion/Lottery'
import { BetPool } from 'components/FusionGame/BetPool'
import { useFusionGame } from 'hooks/useFusionGame'
import Trend from 'components/FusionGame/Trend'
import BetRecord from '../components/Fusion/BetRecord'
import BetPanel from '../components/Fusion/BetPanel'
import LotteryHistoryModal from '../components/Fusion/LotteryHistoryModal'
import WsContext from 'helpers/WsContext'
import { GameBlockLayout, BetContentView } from '../components/GameLayoutCom'
import BetHeader from '../components/Fusion/BetHeader'
import GameCover from '../components/GameCover'

// 融合模式模板组件（尾数单双大小 6秒/9秒/15秒/30秒哈希）- Desktop版本
export default ({ BetTypeTab, modelType, setTab, data }) => {
  const pageState = useMemo(
    () => ({
      modelType,
      setTab,
      ...data
    }),
    [modelType, setTab, data]
  )

  const { timeDiff, leave } = useContext(WsContext)
  const { address } = useSelector(state => state.user)
  const { currency } = useSelector(state => state.wallet)
  const [lotteryClose, setLotteryClose] = useState(false)
  const [currentPeriod, setCurrentPeriod] = useState(null)

  // 彩票开奖区块数据
  const lotteryBlockData = useLotteryBlockData({ leave, pageState })

  // 实时数据处理
  const realTimeData = useRealData({
    pageState,
    leave,
    onLotteryDraw: data => {
      lotteryBlockData.upDateBlockData && lotteryBlockData.upDateBlockData(data)
      setLotteryClose && setLotteryClose(false)
    },
    onNotLotteryDraw: data => {
      lotteryBlockData.upDateBlockData && lotteryBlockData.upDateBlockData(data)
    },
    onComboNetAmount: data => {
      setCurrentPeriod(data)
    }
  })

  const { setUpdateCount, updateCount } = realTimeData

  // bet_content 到 childType 的映射
  const betContentToChildType = useMemo(
    () => ({
      单: 'ds',
      双: 'ds',
      大: 'dx',
      小: 'dx'
    }),
    []
  )

  const limit = pageState?.[`limit${CURRENCY_All_UNIT[currency]}`]
  const initParams = useMemo(
    () => ({
      currency: Number(currency),
      bet_amount: 0
    }),
    [currency]
  )

  // 使用 useManualBet（已包含融合游戏逻辑）
  const manualBetState =
    useManualBet({
      setUpdateCount,
      currentPeriod,
      initParams,
      game_id: pageState?.game_id,
      limit,
      pageState,
      betContentToChildType
    }) || {}
  const { enabledChildTypes } = manualBetState
  // 从 Redux 获取选中的子游戏类型（按游戏名称独立存储）
  const selectedChildTypes = useMemo(() => {
    return enabledChildTypes || ['ds', 'dx']
  }, [enabledChildTypes])

  // 筹码动画状态和下注按钮 ref
  const [chipAnimation, setChipAnimation] = useState(null)
  const betButtonRef = useRef(null)

  // 往期开奖弹窗状态
  const [historyModalVisible, setHistoryModalVisible] = useState(false)

  // 获取快捷金额列表
  const { f_game } = useSelector(state => state.user)
  const amountList = useMemo(
    () =>
      f_game?.[pageState?.game_id]?.[currency]?.fixed_amount
        ?.split(',')
        ?.filter(s => s !== '')
        ?.map(s => Number(s)) ||
      (pageState?.fixed_amount?.length > 0
        ? pageState?.fixed_amount
        : [10, 20, 50, 100, 500, 1000, 2000, 3000, 5000, 10000]),
    [currency, f_game, pageState.fixed_amount, pageState.game_id]
  )

  // 筹码堆叠计算函数
  const calculateChipStack = (
    amount,
    amountList = [10, 20, 50, 100, 500, 1000, 2000, 3000, 5000, 10000]
  ) => {
    if (!amount || amount <= 0) return []
    const chips = []
    let remaining = amount
    const sortedAmounts = [...amountList].sort((a, b) => b - a)
    const CHIP_IMAGES = {
      q1: require('assets/hashLottery/cl/q1.png'),
      q2: require('assets/hashLottery/cl/q2.png'),
      q3: require('assets/hashLottery/cl/q3.png'),
      q4: require('assets/hashLottery/cl/q4.png'),
      q5: require('assets/hashLottery/cl/q5.png'),
      q6: require('assets/hashLottery/cl/q6.png'),
      q7: require('assets/hashLottery/cl/q7.png'),
      q8: require('assets/hashLottery/cl/q8.png'),
      q9: require('assets/hashLottery/cl/q9.png'),
      q10: require('assets/hashLottery/cl/q10.png')
    }
    const COLOR_MAP = {
      1: '#8db7d0',
      2: '#5ca887',
      3: '#d18134',
      4: '#81b34d',
      5: '#9f64e5',
      6: '#d38669',
      7: '#c35f61',
      8: '#5178ba',
      9: '#e432b5',
      10: '#e43235'
    }
    for (const chipValue of sortedAmounts) {
      while (remaining >= chipValue && chips.length < 10) {
        const chipIndex = amountList.indexOf(chipValue)
        if (chipIndex !== -1) {
          chips.push({
            value: chipValue,
            image: CHIP_IMAGES[`q${chipIndex + 1}`],
            color: COLOR_MAP[chipIndex + 1]
          })
        }
        remaining -= chipValue
      }
    }
    return chips
  }

  // 获取投注区域数据和方法（用于增加虚拟人数和金额）
  const fusionGameData = useFusionGame({
    pageState,
    manualBetState,
    selectedChildTypes,
    chipAnimation,
    setChipAnimation,
    amountList,
    calculateChipStack,
    lotteryBlockData
  })

  // 投注记录
  const BetRecordCom = useMemo(() => {
    return (
      <BetRecord
        pageState={pageState}
        address={address}
        leave={leave}
        updateCount={updateCount}
      />
    )
  }, [pageState, address, leave, updateCount])
  const { lotteryDrawList, setLotteryDrawList } = realTimeData
  const GameCoverCom = useMemo(() => {
    return (
      <GameCover
        {...pageState}
        lotteryDrawList={lotteryDrawList}
        setLotteryDrawList={setLotteryDrawList}
      />
    )
  }, [pageState, lotteryDrawList, setLotteryDrawList])

  return useMemo(() => {
    return (
      <ColumnFlex
        style={{
          overflow: 'hidden'
        }}
      >
        <LotteryHistoryModal
          visible={historyModalVisible}
          onClose={() => setHistoryModalVisible(false)}
          pageState={pageState}
          address={address}
          lotteryBlockData={lotteryBlockData}
        />
        <Flex width="100%">
          <GameBlockLayout style={{ width: '880px' }}>
            <BetContentView
              style={{
                padding: '10px 15px 10px'
              }}
            >
              {BetTypeTab}
              {GameCoverCom}

              <BetHeader pageState={pageState} />
              <ColumnFlex
                style={{
                  margin: '0 auto',
                  boxSizing: 'border-box'
                }}
              >
                <StartFlex flexDirection="column" height="auto">
                  <LotteryBlock
                    lotteryBlockData={lotteryBlockData}
                    address={address}
                    pageState={pageState}
                    lotteryClose={lotteryClose}
                    setLotteryClose={setLotteryClose}
                    timeDiff={timeDiff}
                    onHistoryClick={() => setHistoryModalVisible(true)}
                  />
                </StartFlex>
                <Trend
                  pageState={pageState}
                  address={address}
                  leave={leave}
                  realTimeData={realTimeData}
                  lotteryBlockData={lotteryBlockData}
                  manualBetState={manualBetState}
                />
                {/* 下注选项卡片 */}
                <ColumnFlex
                  style={{
                    marginTop: '10px'
                  }}
                >
                  <BetPool
                    pageState={pageState}
                    manualBetState={manualBetState}
                    selectedChildTypes={selectedChildTypes}
                    chipAnimation={chipAnimation}
                    amountList={amountList}
                    setChipAnimation={setChipAnimation}
                    lotteryBlockData={lotteryBlockData}
                    fusionGameData={fusionGameData}
                  />
                </ColumnFlex>
                {/* 底部投注面板 */}
                <CenterFlex
                  style={{
                    maxWidth: '540px'
                  }}
                >
                  <BetPanel
                    manualBetState={manualBetState}
                    pageState={pageState}
                    selectedChildTypes={selectedChildTypes}
                    setChipAnimation={setChipAnimation}
                    betButtonRef={betButtonRef}
                    amountList={amountList}
                    fusionGameData={fusionGameData}
                  />
                </CenterFlex>
              </ColumnFlex>
            </BetContentView>
          </GameBlockLayout>
          <GameBlockLayout
            style={{
              width: '310px',
              marginLeft: '10px',
              boxShadow: '0 0 12px 0 #cfdff0',
              background: '#fff',
              borderRadius: '8px'
            }}
          >
            {BetRecordCom}
          </GameBlockLayout>
        </Flex>
      </ColumnFlex>
    )
  }, [
    BetRecordCom,
    BetTypeTab,
    GameCoverCom,
    address,
    amountList,
    chipAnimation,
    fusionGameData,
    historyModalVisible,
    leave,
    lotteryBlockData,
    lotteryClose,
    manualBetState,
    pageState,
    realTimeData,
    selectedChildTypes,
    timeDiff
  ])
}
