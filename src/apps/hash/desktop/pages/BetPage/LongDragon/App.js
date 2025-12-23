import React, { useMemo, useRef, useEffect } from 'react'
import styled from 'styled-components'
import Countdown from 'react-countdown'
import {
  Flex,
  CenterFlex,
  StartFlex,
  Text,
  BetweenFlex,
  Grid,
} from 'components/El'
import IconFont from 'components/IconFont2'
import Header from '../../../components/desktop/Header'
import GameSwitch from '../components/GameSwitch'
import { LONG_DRAGON } from 'enum'
import { GameBlockLayout } from '../HashLottery/components/GameLayoutCom'
import useLongDragon from 'hooks/useLongDragon'
import { NoData } from 'components/Filter'
import Num from '../HashLottery/components/Num'
import Special from '../HashLottery/components/Special'
import RecentlyBet from './components/RecentlyBet'
import { ListLoading } from 'components/Loading'
import BetPanel from './components/BetPanel'
import SidebarTab from '../components/SidebarTab'
import { useSelector } from 'react-redux'
import DropdownSelect from 'components/DropdownSelect'
import { Toast } from 'antd-mobile'
import VoiceIcon from 'components/VoiceIcon'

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

const LongDragonItem = props => {
  const { item, longDragonState } = props
  const {
    betOptionsMap,
    betList,
    getBetKey,
    handleSelectBet,
    timeDiff,
    toggleCollect
  } = longDragonState
  const betOptions = useMemo(() => betOptionsMap[item?.dragon_type], [
    betOptionsMap,
    item.dragon_type
  ])
  const nextDate = useRef(timeDiff + new Date(item.next_period_time).getTime())
  useEffect(() => {
    nextDate.current = timeDiff + new Date(item.next_period_time).getTime()
  }, [timeDiff, item.next_period_time])
  const CountdownBar = useMemo(() => {
    return (
      <Countdown
        overtime={true}
        date={nextDate.current}
        onTick={time => {}}
        renderer={time => {
          const { minutes, seconds } = time.formatted || {}
          const isEnd = time.total <= 0
          return (
            <CenterFlex height="40px">
              <CenterFlex
                width="30px"
                borderRadius="2px"
                fontWeight="bold"
                border="1px solid #6476a0"
                fontSize="28px"
                lineHeight="40px"
                color="#6476a0"
              >
                {isEnd ? 0 : minutes?.charAt(0)}
              </CenterFlex>
              <CenterFlex
                width="30px"
                borderRadius="2px"
                fontWeight="bold"
                border="1px solid #6476a0"
                fontSize="28px"
                lineHeight="40px"
                color="#6476a0"
                ml="5px"
              >
                {isEnd ? 0 : minutes?.charAt(1)}
              </CenterFlex>
              <CenterFlex
                width="20px"
                fontWeight="bold"
                fontSize="28px"
                lineHeight="40px"
              >
                :
              </CenterFlex>
              <CenterFlex
                width="30px"
                borderRadius="3px"
                fontWeight="bold"
                border="1px solid #6476a0"
                fontSize="28px"
                lineHeight="40px"
                color="#6476a0"
              >
                {isEnd ? 0 : seconds?.charAt(0)}
              </CenterFlex>
              <CenterFlex
                width="30px"
                borderRadius="2px"
                fontWeight="bold"
                border="1px solid #6476a0"
                fontSize="28px"
                lineHeight="40px"
                color="#6476a0"
                ml="5px"
              >
                {isEnd ? 0 : seconds?.charAt(1)}
              </CenterFlex>
            </CenterFlex>
          )
        }}
      />
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const { lotteryGamesMap } = useSelector(s => s.lottery)
  const game = lotteryGamesMap?.[item?.game_name]
  return (
    <BetweenFlex
      height="70px"
      padding="0 15px"
      borderBottom="1px dashed #E7EBF9"
    >
      <BetweenFlex width="12%">
        <IconFont
          className={'icon-aixin_shixin'}
          color={item.isCollect ? 'active' : '#a1a1a1'}
          style={{ fontSize: '22px', cursor: 'pointer' }}
          onClick={() => {
            !item.isCollect && Toast.success('收藏成功', 2)
            toggleCollect(item)
          }}
        />
        <Text color="#575E71" fontSize="24px">
          {item?.length_group}期
        </Text>
      </BetweenFlex>
      <CenterFlex flexDirection="column" width="12%" height="auto">
        <Text color="#575E71" fontSize="14px">
          {game?.alias || game?.name || game?.game_name || item?.game_name}
        </Text>
        <Text color="#575E71" fontSize="14px">
          {item?.position_name || `${item?.combo}${item?.dragon_type}`}
        </Text>
      </CenterFlex>
      <CenterFlex
        flexDirection="column"
        width="auto"
        height="auto"
        style={{ gap: '5px' }}
      >
        <Num content={item?.current_value} badge={null} active={true} />
        <Text color="#6476A0" fontSize="12px">
          第{String(item?.next_period)?.slice?.(-10)}期
        </Text>
      </CenterFlex>
      <CenterFlex flexDirection="column" width="auto" height="auto">
        <Text color="#6476A0" fontSize="12px">
          距{String(item?.next_period)?.slice?.(-4)}期开奖
        </Text>
        {CountdownBar}
      </CenterFlex>
      <StartFlex width="206px" justifyContent="flex-end">
        <Grid gridTemplateColumns={`repeat(${betOptions.length}, 1fr)`}>
          {betOptions?.map((s, i) => {
            const active = betList.includes(getBetKey(item, s))
            return (
              <Special
                key={i}
                active={active}
                content={s}
                badge={null}
                isLong={betOptions.length === 2}
                onClick={() => {
                  handleSelectBet(item, s)
                }}
              />
            )
          })}
        </Grid>
      </StartFlex>
    </BetweenFlex>
  )
}

const Content = props => {
  const { longDragonState } = props
  const {
    lenMap,
    categoryMap,
    filters,
    setFilterValue,
    list,
    loading,
    refresh
  } = longDragonState
  return (
    <Flex flexDirection="column" height="auto" style={{ position: 'relative' }}>
      <BetweenFlex height="auto" style={{ gap: '10px' }} padding="10px 10px 0">
        <StartFlex width="auto">
          <Text color="#575E71" fontSize="14px">
            连开期数
          </Text>
        </StartFlex>
        <StartFlex flex="1">
          <DropdownSelect
            style={{
              marginBottom: '0'
            }}
            options={Object.keys(lenMap)}
            selectedValue={filters.len}
            setSelectedValue={v => {
              setFilterValue('len', v)
            }}
            labelFormatter={s => lenMap[s]?.title}
          />
        </StartFlex>
        <StartFlex width="auto">
          <Text color="#575E71" fontSize="14px">
            游戏类型
          </Text>
        </StartFlex>
        <StartFlex flex="1">
          <DropdownSelect
            style={{
              marginBottom: '0'
            }}
            options={Object.keys(categoryMap)}
            selectedValue={filters.category}
            setSelectedValue={v => {
              setFilterValue('category', v)
            }}
            labelFormatter={s => categoryMap[s]?.title}
          />
        </StartFlex>
        <CenterFlex
          width="auto"
          style={{ gap: '4px', cursor: 'pointer' }}
          onClick={() => {
            refresh()
          }}
        >
          <IconFont
            className="icon-shuaxin1"
            color="active"
            style={{ fontSize: '14px' }}
          />
        </CenterFlex>
        <VoiceIcon  fontSize='18px'/>
      </BetweenFlex>
      <CenterFlex
        height="auto"
        color="#575E71"
        lineHeight="24px"
        fontSize="14px"
      >
        温馨提示：本平台龙虎和玩法开和不会中断长龙
      </CenterFlex>
      {loading && list.length === 0 && (
        <CenterFlex
          style={{
            position: 'absolute',
            top: 0,
            zIndex: 1,
            width: '100%',
            height: '100%'
          }}
        >
          <ListLoading color="#4080FF" relativeParent="absolute" />
        </CenterFlex>
      )}
      <Grid
        height="auto"
        gridTemplateColumns={`repeat(1, 1fr)`}
        gridGap="5px"
        maxHeight="370px"
        minHeight="370px"
        style={{ overflowY: 'auto', position: 'relative' }}
      >
        {list.length === 0 && !loading && <NoData />}
        {list?.map((item, index) => {
          return (
            <LongDragonItem
              key={`${index}_${item.game_id}_${item.rule_id}_${item.next_period_time}`}
              item={item}
              longDragonState={longDragonState}
            />
          )
        })}
      </Grid>
      <CenterFlex height="20px" />
      <BetPanel longDragonState={longDragonState} />
    </Flex>
  )
}
const LongDragonRank = props => {
  const { longDragonState } = props
  const { ranking } = longDragonState
  const { lotteryGamesMap } = useSelector(s => s.lottery)
  return (
    <Flex flexDirection="column" height="auto">
      <CenterFlex
        height="40px"
        fontSize="16px"
        color="#575e71"
        borderBottom="1px solid #E7EBF9"
      >
        长龙排行
      </CenterFlex>
      <div
        style={{
          height: '100%',
          width: '100%',
          overflow: 'auto',
          maxHeight: '100%',
          boxSizing: 'border-box',
          flex: '1'
        }}
      >
        <StartFlex
          flexDirection="column"
          height={`${ranking.length * 64}px`}
          maxHeight="585px"
        >
          {ranking?.map((item, index) => {
            const game = lotteryGamesMap?.[item?.game_name]
            return (
              <Flex key={index} flexDirection="column" height="auto">
                <BetweenFlex
                  height="32px"
                  borderBottom="1px solid #E7EBF9"
                  padding="0 15px"
                >
                  <Text color="#6476A0" fontSize="12px">
                    {item?.length_group}期
                  </Text>
                  <Text color="#6476A0" fontSize="12px">
                    {game?.alias ||
                      game?.name ||
                      game?.game_name ||
                      item?.game_name}
                  </Text>
                </BetweenFlex>
                <BetweenFlex
                  height="32px"
                  borderBottom="1px solid #E7EBF9"
                  padding="0 10px"
                >
                  <Text color="#6476A0" fontSize="12px">
                    {item?.position_name ||
                      `${item?.combo}${item?.dragon_type}`}
                  </Text>
                  <Text color="active" fontSize="12px">
                    {item?.current_value}
                  </Text>
                </BetweenFlex>
              </Flex>
            )
          })}
        </StartFlex>
      </div>
    </Flex>
  )
}
export default () => {
  const longDragonState = useLongDragon()
  return (
    <Layout>
      <Header />
      <Flex flexDirection="column" height="auto" width="1200px" margin="0 auto">
        <GameSwitch data={LONG_DRAGON} />
        <div style={{ display: 'flex', gap: '10px', position: 'relative' }}>
          <SidebarTab
            style={{
              position: 'absolute',
              left: '-45px',
              top: '0'
            }}
          />
          <GameBlockLayout width="880px" style={{ padding: 0 }}>
            <Content longDragonState={longDragonState} />
          </GameBlockLayout>
          <GameBlockLayout width="310px" style={{ padding: 0 }}>
            <LongDragonRank longDragonState={longDragonState} />
          </GameBlockLayout>
        </div>
        <RecentlyBet longDragonState={longDragonState} />
      </Flex>
    </Layout>
  )
}
