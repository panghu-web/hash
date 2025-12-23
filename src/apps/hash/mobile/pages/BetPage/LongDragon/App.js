import React, { useEffect, useMemo, useRef, useState } from 'react'
import styled from 'styled-components'
import Countdown from 'react-countdown'
import {
  Flex,
  CenterFlex,
  StartFlex,
  Text,
  BetweenFlex,
  Grid,
  ColumnFlex,
} from 'components/El'
import IconFont from 'components/IconFont2'
import Header from '../components/Header'
import { LONG_DRAGON } from 'enum'
import useLongDragon from 'hooks/useLongDragon'
import { NoData } from 'components/Filter'
import Num from '../HashLottery/components/Num'
import Special from '../HashLottery/components/Special'
import { ListLoading } from 'components/Loading'
import BetPanel from './components/BetPanel'
import { useSelector } from 'react-redux'
import { STATUS, STATUS_TEXT, resultColorMap } from 'enum'
import DropdownSelect from 'components/DropdownSelect'
import { Toast } from 'antd-mobile'
import VoiceIcon from 'components/VoiceIcon'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 104px 0 60px;
  overflow: hidden;
  background: rgba(243, 247, 255, 1);
`

const statusMap = {
  ...STATUS,
  ...STATUS_TEXT,
  1: '未开奖',
  2: '中奖',
  3: '和',
  4: '未中奖',
  5: '已撤单',
  7: '追单取消'
}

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
          const { hours, minutes, seconds } = time.formatted || {}
          return (
            <CenterFlex minHeight="20px">
              <Text
                color="#4080FF"
                fontSize="12px"
                lineHeight="20px"
                fontWeight="bold"
              >
                {time.total <= 0
                  ? '00:00:00'
                  : `${hours}:${minutes}:${seconds}`}
              </Text>
            </CenterFlex>
          )
        }}
      />
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const { lotteryGamesMap } = useSelector(s => s.lottery)
  const game = lotteryGamesMap?.[item?.game_name]
  const [isExpand, setIsExpand] = useState(true)
  return (
    <BetweenFlex
      height="auto"
      minHeight="94px"
      padding="0 10px"
      borderRadius="10px"
      boxShadow="0px 0px 12px 0px #CFDFF0"
      bg="#fff"
      flexDirection="column"
    >
      <BetweenFlex height="36px">
        <StartFlex
          width="auto"
          style={{ gap: '4px' }}
          onClick={() => {
            !item.isCollect && Toast.success('收藏成功', 2)
            toggleCollect(item)
          }}
        >
          <IconFont
            className={'icon-aixin_shixin'}
            color={item.isCollect ? 'active' : '#a1a1a1'}
            style={{ fontSize: '16px' }}
          />
          <Text color="#575E71" fontSize="12px">
            {game?.alias || game?.name || game?.game_name || item?.game_name}
          </Text>
        </StartFlex>
        <StartFlex width="auto">
          <Text color="#6476A0" fontSize="12px">
            第{String(item?.next_period)?.slice?.(-10)}期
          </Text>
        </StartFlex>
        <StartFlex width="auto">{CountdownBar}</StartFlex>
      </BetweenFlex>
      <BetweenFlex
        height="auto"
        padding="5px 0"
        style={{ gap: '10px' }}
        borderTop="1px solid #e7ebf9"
      >
        <BetweenFlex
          flex="1"
          bg="rgba(243, 247, 255, 1)"
          border="1px solid #e7ebf9"
          height="auto"
          padding="5px 5px 5px 0"
          borderRadius="8px"
        >
          <CenterFlex flexDirection="column">
            <Text color="#575E71" fontSize="12px">
              {item?.position_name || `${item?.combo}${item?.dragon_type}`}
            </Text>
            <Text color="#575E71" fontSize="12px">
              连
              <Text color="active" fontSize="16px">
                {item?.length_group?.slice(1, item?.length_group?.length)}
              </Text>
              期
            </Text>
          </CenterFlex>
          <Num
            content={item?.current_value}
            badge={null}
            active={true}
            style={{
              width: '30px',
              height: '30px',
              fontSize: '12px'
            }}
          />
        </BetweenFlex>
        <StartFlex width="206px">
          <BetweenFlex>
            {betOptions?.map((s, i) => {
              const active = betList.includes(getBetKey(item, s))
              return (
                <Special
                  key={i}
                  active={active}
                  isLong={betOptions.length === 2}
                  content={s}
                  badge={null}
                  onClick={() => {
                    handleSelectBet(item, s)
                  }}
                />
              )
            })}
          </BetweenFlex>
        </StartFlex>
      </BetweenFlex>
      {item.betLogsList?.length > 0 && (
        <ColumnFlex borderTop="1px solid #e7ebf9" height="auto">
          <ColumnFlex
            height="auto"
            maxHeight="66px"
            style={{ overflow: 'auto' }}
          >
            {isExpand && (
              <ColumnFlex height="auto">
                {item.betLogsList?.map((s, i) => {
                  return (
                    <BetweenFlex
                      key={i}
                      height="22px"
                      borderBottom="1px solid #e7ebf9"
                    >
                      <StartFlex width="25%">
                        <Text fontSize="12px" color="#575E71">
                          投注：
                        </Text>
                        <Text fontSize="12px" color="active">
                          {s.bet_content?.bet_content?.bet_content}
                        </Text>
                      </StartFlex>
                      <StartFlex width="25%">
                        <Text fontSize="12px" color="#575E71">
                          投注：{s?.bet_amount}
                        </Text>
                      </StartFlex>
                      <StartFlex width="25%">
                        <Text fontSize="12px" color="#575E71">
                          派彩：
                        </Text>
                        <Text
                          fontSize="12px"
                          color={
                            s.payout_amount > 0
                              ? '#25b3a2'
                              : s.payout_amount < 0
                              ? '#ff3636'
                              : '#575E71'
                          }
                        >
                          {s.payout_amount}
                        </Text>
                      </StartFlex>
                      <StartFlex
                        width="25%"
                        style={{ justifyContent: 'flex-end' }}
                      >
                        <Text fontSize="12px" color="#575E71">
                          情况：
                        </Text>
                        <Text
                          fontSize="12px"
                          color={resultColorMap[s?.status] || '#575E71'}
                        >
                          {statusMap[s?.status]}
                        </Text>
                      </StartFlex>
                    </BetweenFlex>
                  )
                })}
              </ColumnFlex>
            )}
          </ColumnFlex>

          <CenterFlex
            height="30px"
            onClick={() => {
              setIsExpand(!isExpand)
            }}
          >
            <IconFont
              className={
                isExpand
                  ? 'icon-chevron_down_double_fill'
                  : 'icon-chevron_top_double_fill'
              }
              color="#e7ebf9"
              style={{ fontSize: '16px' }}
            />
          </CenterFlex>
        </ColumnFlex>
      )}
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
      <Flex
        flexDirection="column"
        height="auto"
        maxWidth="500px"
        style={{ position: 'fixed', top: '44px', zIndex: 2 }}
        bg="#fff"
      >
        <BetweenFlex height="auto" style={{ gap: '10px' }} padding="0 10px 5px">
          <StartFlex flex="1">
            <DropdownSelect
              dropdownSelectHeight={'26px'}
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
          <StartFlex flex="1">
            <DropdownSelect
              dropdownSelectHeight={'26px'}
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
            style={{ gap: '4px' }}
            onClick={() => {
              refresh()
            }}
          >
            <IconFont
              className="icon-shuaxin1"
              color="active"
              style={{ fontSize: '12px' }}
            />
          </CenterFlex>
          <VoiceIcon />
        </BetweenFlex>
        <CenterFlex
          height="auto"
          color="#575E71"
          lineHeight="24px"
          fontSize="12px"
        >
          温馨提示：本平台龙虎和玩法开和不会中断长龙
        </CenterFlex>
      </Flex>

      <Grid
        height="auto"
        gridTemplateColumns={`repeat(1, 1fr)`}
        gridGap="5px"
        padding="0 10px"
      >
        {loading && list?.length === 0 && (
          <CenterFlex
            style={{
              position: 'absolute',
              top: 0,
              zIndex: 1,
              width: '100%',
              height: '100%',
              minHeight: '50vh'
            }}
          >
            <ListLoading color="#4080FF" relativeParent="absolute" />
          </CenterFlex>
        )}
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
      <CenterFlex height="100px" />
      <BetPanel longDragonState={longDragonState} />
    </Flex>
  )
}

export default () => {
  const longDragonState = useLongDragon()
  return (
    <Layout>
      <Header {...LONG_DRAGON} />
      <Content longDragonState={longDragonState} />
    </Layout>
  )
}
