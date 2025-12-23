import React, { Fragment, useMemo, useState, useContext } from 'react'
import { StartFlex } from 'components/El'
import { useSelector } from 'react-redux'
import { LOTTERY_LIST } from 'enum'
import useRealData from 'hooks/useRealData'
import useLotteryBlockData from 'hooks/useLotteryBlockData'
import GameCover from '../components/GameCover'
import { WebBlock, LotteryBlock, LotteryHistory } from '../components/Lottery'
import WebBet from '../components/WebBet'
import Trend from '../components/Trend'
import BetRecord from '../components/BetRecord'
import FengPan from '../components/FengPan'
import WsContext from 'helpers/WsContext'

const BlockArea = ({
  isLottery,
  lotteryBlockData,
  address,
  pageState,
  setLotteryClose,
  timeDiff,
  block
}) => {
  const { blockField } = pageState
  const str_block = JSON.stringify(block)
  const BlockBar = useMemo(
    () => <WebBlock block={JSON.parse(str_block)} blockField={blockField} />,
    [str_block, blockField]
  )
  return (
    <StartFlex
      flexDirection="column"
      bg="#fff"
      borderRadius="8px"
      height="auto"
      padding="10px"
      style={{ boxShadow: '0 0 12px 0 #cfdff0', overflow: 'hidden' }}
    >
      {isLottery ? (
        <LotteryBlock
          lotteryBlockData={lotteryBlockData}
          address={address}
          pageState={pageState}
          setLotteryClose={setLotteryClose}
          timeDiff={timeDiff}
        />
      ) : (
        BlockBar
      )}
    </StartFlex>
  )
}

const BetArea = ({ pageState, setUpdateCount, currentPeriod }) => {
  const { blockSpace } = pageState
  const _setUpdateCount = useMemo(
    () => (blockSpace >= 20 ? setUpdateCount : null),
    [setUpdateCount, blockSpace]
  )
  return useMemo(
    () => (
      <WebBet
        pageState={pageState}
        currentPeriod={currentPeriod}
        setUpdateCount={_setUpdateCount}
      />
    ),
    [pageState, currentPeriod, _setUpdateCount]
  )
}

export default ({ modelType, setTab, data }) => {
  // 游戏类型
  const pageState = useMemo(
    () => ({
      modelType,
      setTab,
      ...data
    }),
    [modelType, setTab, data]
  )

  const { timeDiff, block, leave } = useContext(WsContext)
  const { address } = useSelector(state => state.user)
  const [lotteryClose, setLotteryClose] = useState(false)
  const [currentPeriod, setCurrentPeriod] = useState(null)

  // 彩票类型游戏 开奖区块和历史开奖区块
  const isLottery = useMemo(() => LOTTERY_LIST.includes(pageState?.type), [
    pageState.type
  ])

  const lotteryBlockData = useLotteryBlockData({ leave, pageState })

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

  const {
    setUpdateCount,
    lotteryDrawList,
    setLotteryDrawList,
    updateCount
  } = realTimeData
  const GameCoverCom = useMemo(() => {
    return (
      <GameCover
        {...pageState}
        lotteryDrawList={lotteryDrawList}
        setLotteryDrawList={setLotteryDrawList}
      />
    )
  }, [pageState, lotteryDrawList, setLotteryDrawList])
  const BlockAreaCom = useMemo(() => {
    return (
      <BlockArea
        isLottery={isLottery}
        lotteryBlockData={lotteryBlockData}
        address={address}
        pageState={pageState}
        setLotteryClose={setLotteryClose}
        currentPeriod={currentPeriod}
        timeDiff={timeDiff}
        block={block}
      />
    )
  }, [
    block,
    timeDiff,
    currentPeriod,
    setLotteryClose,
    pageState,
    address,
    isLottery,
    lotteryBlockData
  ])
  const BetAreaCom = useMemo(() => {
    return (
      <BetArea
        pageState={pageState}
        setUpdateCount={setUpdateCount}
        currentPeriod={currentPeriod}
      />
    )
  }, [pageState, setUpdateCount, currentPeriod])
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

  // 普通模式（非融合游戏）
  return (
    <Fragment>
      {GameCoverCom}
      <div style={{ padding: '0 10px 10px' }}>
        {BlockAreaCom}
        {BetAreaCom}
        <Trend
          pageState={pageState}
          address={address}
          leave={leave}
          realTimeData={realTimeData}
          lotteryBlockData={lotteryBlockData}
        />
        {isLottery && (
          <LotteryHistory
            lotteryBlockData={lotteryBlockData}
            address={address}
            pageState={pageState}
          />
        )}
        {BetRecordCom}
      </div>
      {lotteryClose && <FengPan />}
    </Fragment>
  )
}
