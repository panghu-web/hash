import React, { useMemo, useState, useContext, Fragment } from 'react'
import { StartFlex, Flex } from 'components/El'
import { useSelector } from 'react-redux'
import { LOTTERY_LIST } from 'enum'
import useRealData from 'hooks/useRealData'
import useLotteryBlockData from 'hooks/useLotteryBlockData'
import GameCover from '../components/GameCover'
import { WebBlock, LotteryBlock } from '../components/Lottery'
import WebBet from '../components/WebBet'
import Trend from '../components/Trend'
import BetRecord from '../components/BetRecord'
import FengPan from '../components/FengPan'
import WsContext from 'helpers/WsContext'
import { GameBlockLayout, BetContentView } from '../components/GameLayoutCom'
import BetHeader from '../components/BetHeader'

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
    <StartFlex flexDirection="column" height="auto">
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

export default ({ BetTypeTab, modelType, setTab, data }) => {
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
  //彩票类型游戏 开奖区块和历史开奖区块
  const isLottery = useMemo(() => LOTTERY_LIST.includes(pageState?.type), [
    pageState.type
  ])
  const lotteryBlockData = useLotteryBlockData({ leave, pageState })
  const [currentPeriod, setCurrentPeriod] = useState(null)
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
    updateCount,
    lotteryDrawList,
    setLotteryDrawList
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

  const BetAreaCom = useMemo(() => {
    return (
      <BetArea
        pageState={pageState}
        setUpdateCount={setUpdateCount}
        currentPeriod={currentPeriod}
      />
    )
  }, [pageState, setUpdateCount, currentPeriod])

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

  return (
    <Fragment>
      <Flex width="100%">
        <GameBlockLayout style={{ width: '880px' }}>
          <BetContentView>
            <BetHeader pageState={pageState} />
            <div
              style={{
                width: '80%',
                margin: '0 auto',
                boxSizing: 'border-box'
              }}
            >
              {BetTypeTab}
              {GameCoverCom}
              {BlockAreaCom}
              {BetAreaCom}
            </div>
          </BetContentView>
          <Trend
            pageState={pageState}
            address={address}
            leave={leave}
            realTimeData={realTimeData}
            lotteryBlockData={lotteryBlockData}
          />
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
      {lotteryClose && !['lmhx', 'jmhx', 'swmhx', 'ssmhx'].includes(pageState?.type) && <FengPan />}
    </Fragment>
  )
}
