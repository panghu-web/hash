import React, { useContext, useEffect, useMemo, useRef, useState } from 'react'
import WsContext from 'helpers/WsContext'
import styled from 'styled-components'
import { CenterFlex, Text } from 'components/El'
import Slider from 'react-slick'
import Countdown from 'react-countdown'

const GameLogsLayout = styled.div`
  height: 24px;
  width: 100%;
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%) scale(${p => p.logScale});
  transform-origin: bottom center;
  box-sizing: border-box;
  .slick-slide {
    height: 24px !important;
    width: 100% !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
  }
`
const Ball = styled(CenterFlex)`
  background: url(${require('assets/cate/ball.png')}) no-repeat center;
  background-size: 100%;
  width: 16px;
  height: 16px;
  font-size: 10px;
  font-weight: 600;
  color: #693400;
  margin: 0 2px;
`
const TimeText = styled(CenterFlex)`
  width: auto;
  height: 16px;
  font-size: 10px;
  color: #fff;
  margin: 0 2px;
  padding: 0 4px;
  background: #5180f6;
  border-radius: 8px;
`
const DefaultGameLogsItem = ({ item, game }) => {
  return (
    <CenterFlex height="16px">
      <Text fontSize="11px" color="#575e71">
        {item.desc}
      </Text>
      {item.numbers.map((num, index) => (
        <Ball key={index}>{num}</Ball>
      ))}
      <Text fontSize="11px" color="active">
        {item.len}期
      </Text>
    </CenterFlex>
  )
}
const CaiPiao = ({ item, game }) => {
  const { message, timeDiff } = useContext(WsContext)
  const [s, setS] = useState({
    ...item,
    time: new Date(item.time).getTime() + timeDiff
  })
  useEffect(() => {
    setS({
      ...item,
      time: new Date(item.time).getTime() + timeDiff
    })
  }, [item, timeDiff])
  useEffect(() => {
    if (
      ['lottery_v2_broadcast'].includes(message.type) &&
      message[game.blockField]
    ) {
      setS(o => ({
        ...o,
        time: new Date(message.created).getTime() + game.blockSpace * 3 * 1000,
        numbers:
          game.type === 'hxyfc' //哈希一分彩
            ? message[game?.trendField]?.split?.('') || []
            : [message['ws_ds']]
      }))
    }
  }, [message, game.type, game.blockSpace, game.blockField, game.trendField])
  return (
    <CenterFlex height="16px">
      <Countdown
        overtime={false}
        intervalDelay={1000}
        key={s.time}
        date={s.time}
        onTick={time => {}}
        renderer={time => {
          return <TimeText>{parseInt(time.total / 1000)}</TimeText>
        }}
      />

      <Text fontSize="11px" color="#575e71">
        秒
      </Text>
      {s.numbers.map((num, index) => (
        <Ball key={index}>{num}</Ball>
      ))}
    </CenterFlex>
  )
}
const Niuniu = ({ item, game }) => {
  const timeRef = useRef(new Date(item.time).getTime())
  return (
    <CenterFlex height="16px">
      <Countdown
        date={Date.now()}
        key={`Niuniu_${timeRef.current}`}
        now={() => timeRef.current}
        overtime={true}
        renderer={({ total, completed }) => {
          const diffMs = Date.now() - timeRef.current
          const hours = String(Math.floor(diffMs / (1000 * 60 * 60))).padStart(
            2,
            '0'
          )
          const minutes = String(
            Math.floor((diffMs / (1000 * 60)) % 60)
          ).padStart(2, '0')
          const seconds = String(Math.floor((diffMs / 1000) % 60)).padStart(
            2,
            '0'
          )
          return (
            <CenterFlex width="auto" height="16px">
              <TimeText>{hours}</TimeText>
              <Text fontSize="11px" color="#575e71">
                :
              </Text>
              <TimeText>{minutes}</TimeText>
              <Text fontSize="11px" color="#575e71">
                :
              </Text>
              <TimeText>{seconds}</TimeText>
              <Text fontSize="11px" color="#575e71">
                前开出
              </Text>
            </CenterFlex>
          )
        }}
      />
      {item.numbers.map((num, index) => (
        <Ball key={index}>{num}</Ball>
      ))}
    </CenterFlex>
  )
}

const KuaiSuCaiPiao = ({ item, game }) => {
  const timeRef = useRef(new Date(item.time).getTime())
  return (
    <CenterFlex height="16px">
      <Countdown
        date={Date.now()}
        key={`KuaiSuCaiPiao_${timeRef.current}`}
        now={() => timeRef.current}
        overtime={true}
        renderer={({ total, completed }) => {
          const diffMs = Date.now() - timeRef.current
          const hours = String(Math.floor(diffMs / (1000 * 60 * 60))).padStart(
            2,
            '0'
          )
          const minutes = String(
            Math.floor((diffMs / (1000 * 60)) % 60)
          ).padStart(2, '0')
          const seconds = String(Math.floor((diffMs / 1000) % 60)).padStart(
            2,
            '0'
          )
          return (
            <CenterFlex width="auto" height="16px">
              <TimeText>{hours}</TimeText>
              <Text fontSize="11px" color="#575e71">
                :
              </Text>
              <TimeText>{minutes}</TimeText>
              <Text fontSize="11px" color="#575e71">
                :
              </Text>
              <TimeText>{seconds}</TimeText>
            </CenterFlex>
          )
        }}
      />
      <Text fontSize="11px" color="#575e71">
        前&nbsp;
        <Text fontSize="11px" color="active">
          {item.len}
        </Text>
        连
      </Text>
      {item.numbers.map((num, index) => (
        <Ball key={index}>{num}</Ball>
      ))}
    </CenterFlex>
  )
}

const GameLogsMap = {
  牛牛玩法: Niuniu,
  五张牛牛: Niuniu,
  一分彩尾数单双: CaiPiao,
  三分彩尾数单双: CaiPiao,
  五分彩尾数单双: CaiPiao,
  哈希一分彩: CaiPiao,
  波场3秒彩: KuaiSuCaiPiao,
  波场6秒彩: KuaiSuCaiPiao
}
const GameLogsItem = ({ item, game }) => {
  const Com = useMemo(
    () =>
      item.isDragon
        ? DefaultGameLogsItem
        : GameLogsMap[game?.game_name] || DefaultGameLogsItem,
    [game.game_name, item.isDragon]
  )
  return (
    <Com
      item={item}
      game={game}
      {...(item.time || item.len
        ? { key: `${game?.game_name}_${item.time}_${item.len}` }
        : {})}
    />
  )
}
// 工具函数：生成长龙数据
const createDragonData = gameStatistic => {
  if (
    !gameStatistic.current_dragon_type ||
    !gameStatistic.current_dragon_count
  ) {
    return []
  }
  return [
    {
      desc: `长龙连`,
      numbers: [gameStatistic.current_dragon_type],
      len: gameStatistic.current_dragon_count,
      isDragon: true
    }
  ]
}

// 工具函数：创建时间相关的数据项
const createTimeItem = (time, numbers, len) => {
  if (!time || !len) return []
  return [{ time, numbers, len }]
}

// 策略类：各游戏类型的数据格式化策略
const gameLogsStrategies = {
  // 牛牛类游戏策略
  niuniu: gameStatistic => [
    { time: gameStatistic.last_niuniu_time, numbers: ['牛', '牛'] },
    { time: gameStatistic.last_niujiu_time, numbers: ['牛', '9'] }
  ],

  // 尾数单双类游戏策略
  oddEven: gameStatistic => [
    ...createDragonData(gameStatistic),
    {
      desc: `单区块连`,
      numbers: ['单'],
      len: gameStatistic.max_consecutive_odd
    },
    {
      desc: `双区块连`,
      numbers: ['双'],
      len: gameStatistic.max_consecutive_even
    }
  ],

  // 尾数大小类游戏策略
  bigSmall: gameStatistic => [
    ...createDragonData(gameStatistic),
    {
      desc: `最大连`,
      numbers: ['大'],
      len: gameStatistic.max_consecutive_big
    },
    {
      desc: `最大连`,
      numbers: ['小'],
      len: gameStatistic.max_consecutive_small
    }
  ],

  // 幸运哈希游戏策略
  luckyHash: gameStatistic => [
    ...createDragonData(gameStatistic),
    {
      desc: `最大连`,
      numbers: ['赢'],
      len: gameStatistic.max_consecutive_win
    }
  ],

  // 幸运庄闲游戏策略
  bankerPlayer: gameStatistic => [
    ...createDragonData(gameStatistic),
    {
      desc: `最大连`,
      numbers: ['庄'],
      len: gameStatistic.max_consecutive_banker
    },
    {
      desc: `最大连`,
      numbers: ['闲'],
      len: gameStatistic.max_consecutive_player
    },
    {
      desc: `最大连`,
      numbers: ['和'],
      len: gameStatistic.max_consecutive_tie
    }
  ],

  // 彩票类游戏（一分彩/三分彩/五分彩）策略
  lottery: gameStatistic => [
    {
      time: gameStatistic.next_period_time,
      numbers: [gameStatistic.last_result_odd_even]
    }
  ],

  // 哈希一分彩游戏策略
  hashLottery: gameStatistic => [
    {
      time: gameStatistic.next_period_time,
      numbers: gameStatistic.last5_num?.split?.('') || []
    }
  ],

  // 波场3秒彩游戏策略
  tron3Sec: gameStatistic => [
    ...createDragonData(gameStatistic),
    ...createTimeItem(
      gameStatistic.laster_consecutive_dragon_time,
      ['龙'],
      gameStatistic.laster_consecutive_dragon
    ),
    ...createTimeItem(
      gameStatistic.laster_consecutive_tiger_time,
      ['虎'],
      gameStatistic.laster_consecutive_tiger
    )
  ],

  // 波场6秒彩游戏策略
  tron6Sec: gameStatistic => [
    ...createDragonData(gameStatistic),
    ...createTimeItem(
      gameStatistic.laster_consecutive_banker_time,
      ['庄'],
      gameStatistic.laster_consecutive_banker
    ),
    ...createTimeItem(
      gameStatistic.laster_consecutive_player_time,
      ['闲'],
      gameStatistic.laster_consecutive_player
    ),
    ...createTimeItem(
      gameStatistic.laster_consecutive_tie_time,
      ['和'],
      gameStatistic.laster_consecutive_tie
    )
  ],
  // 6秒哈希逻辑
  hash6Sec: gameStatistic => [
    ...createDragonData(gameStatistic),
    ...createDragonData(gameStatistic),
    {
      desc: `单区块连`,
      numbers: ['单'],
      len: gameStatistic.laster_consecutive_odd
    },
    {
      desc: `双区块连`,
      numbers: ['双'],
      len: gameStatistic.laster_consecutive_even
    }
  ],
  // n秒哈希策略
  hashSec: gameStatistic => [
    ...createDragonData(gameStatistic),
    {
      desc: `单区块连`,
      numbers: ['单'],
      len: gameStatistic.laster_consecutive_odd
    },
    {
      desc: `双区块连`,
      numbers: ['双'],
      len: gameStatistic.laster_consecutive_even
    },
    {
      desc: `最大连`,
      numbers: ['大'],
      len: gameStatistic.laster_consecutive_big
    },
    {
      desc: `最大连`,
      numbers: ['小'],
      len: gameStatistic.laster_consecutive_small
    }
  ]
}

// 游戏名称到策略的映射配置
const gameNameStrategyMap = {
  牛牛玩法: 'niuniu',
  五张牛牛: 'niuniu',
  尾数单双: 'oddEven',
  幸运单双: 'oddEven',
  尾数大小: 'bigSmall',
  幸运哈希: 'luckyHash',
  幸运庄闲: 'bankerPlayer',
  一分彩尾数单双: 'lottery',
  三分彩尾数单双: 'lottery',
  五分彩尾数单双: 'lottery',
  哈希一分彩: 'hashLottery',
  波场3秒彩: 'tron3Sec',
  波场6秒彩: 'tron6Sec',
  '6秒哈希': 'hash6Sec',
  '9秒哈希': 'hashSec',
  '15秒哈希': 'hashSec',
  '30秒哈希': 'hashSec'
}

// 主函数：使用策略模式格式化游戏日志数据
const formatGameLogsData = (game, gameStatistic) => {
  const { game_name, isFusionModel } = game
  console.log('game_name', game_name)

  // 特殊处理：检查是否是融合游戏（尾数单双大小类型）
  if (isFusionModel && !gameNameStrategyMap[game_name]) {
    const strategy = gameLogsStrategies.oddEven
    return strategy ? strategy(gameStatistic) : []
  }

  // 根据游戏名称获取策略
  const strategyKey = gameNameStrategyMap[game_name]
  const strategy = gameLogsStrategies[strategyKey]

  console.log('gameStatistic', gameStatistic)
  return strategy ? strategy(gameStatistic) : []
}
const GameLogs = ({ game, logScale = 1, gameStatistic }) => {
  const data = useMemo(() => formatGameLogsData(game, gameStatistic), [
    game,
    gameStatistic
  ])
  const settings = {
    dots: false,
    infinite: true,
    arrows: false,
    speed: 300,
    autoplay: true,
    vertical: true,
    slidesToShow: 1,
    autoplaySpeed: 8000,
    initialSlide: 0
  }
  return (
    <GameLogsLayout logScale={logScale}>
      <Slider {...settings}>
        {data.map((item, index) => {
          return (
            <div key={index}>
              <GameLogsItem item={item} game={game} />
            </div>
          )
        })}
      </Slider>
    </GameLogsLayout>
  )
}
export default GameLogs
