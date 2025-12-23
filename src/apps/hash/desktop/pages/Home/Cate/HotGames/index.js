import React, { useMemo } from 'react'
import styled from 'styled-components'
import { useSelector } from 'react-redux'
import { Flex, Text, Img, StartFlex } from 'components/El'
import HashGameTpl from '../components/HashGameTpl'
import LotteryGameTpl from '../components/LotteryGameTpl'
import { INDEX_HOT_HASH_GAMES, INDEX_HOT_LOTT_GAMES } from 'enum'
import { navigate } from '@reach/router'

const IMAGES = {
  tron: require('assets/cate/hotgames/tron.png'),
  eth: require('assets/cate/hotgames/eth.png'),
  bian: require('assets/cate/hotgames/bian.png'),
  other: require('assets/cate/hotgames/other.png')
}

const HotLotteryGameView = styled.div`
  width: 100%;
  position: relative;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-auto-rows: max-content;
  gap: 15px;
`

const HotLotteryGame = ({ data }) => {
  return (
    <HotLotteryGameView>
      {data.map((group, index) => (
        <Flex flexDirection="column" height="auto" key={index}>
          <StartFlex height="40px">
            <Img src={IMAGES[group?.value]} width="18px" height="auto" />
            <Text color="#575e71" fontSize="14px" fontWeight="bold" ml="4px">
              {group?.label}
            </Text>
          </StartFlex>
          <LotteryGameTpl span={3} data={group?.list} />
        </Flex>
      ))}
    </HotLotteryGameView>
  )
}

export default () => {
  const { hashGameMap } = useSelector(state => state.hash)
  const { gamingGamesMap, DTSGamesMap, AGIN, DBSport } = useSelector(state => state.games)
  const { lotteryGamesMap } = useSelector(state => state.lottery)

  const PG = useMemo(
    () => ({
      platform: 'PG',
      game_name: 'PG',
      typeKey: 'PG',
      custemClick: () => {
        navigate('/?cate_tab=YuLe&yule_cate_tab=slot')
      }
    }),
    []
  )

  const all_games_map = useMemo(
    () => ({
      ...hashGameMap,
      ...lotteryGamesMap,
      ...gamingGamesMap,
      ...DTSGamesMap,
      ...(AGIN ? { AGIN } : {}),
      PG,
      ...(DBSport ? { DBSport } : {})
    }),
    [hashGameMap, gamingGamesMap, lotteryGamesMap, DTSGamesMap, AGIN, PG, DBSport]
  )

  const hotHashGameData = useMemo(
    () =>
      INDEX_HOT_HASH_GAMES?.filter(s => all_games_map[s.game_name])?.map(s => ({
        ...s,
        ...all_games_map[s.game_name]
      })),
    [all_games_map]
  )

  const hotLotteryGameData = useMemo(
    () =>
      Object.values(INDEX_HOT_LOTT_GAMES)
        ?.map(group => ({
          ...group,
          list: group.list
            ?.filter(_ => lotteryGamesMap[_?.game_name])
            ?.map(_ => ({ ..._, ...lotteryGamesMap[_?.game_name] }))
        }))
        ?.filter(s => s.list?.length > 0),
    [lotteryGamesMap]
  )
  return (
    <Flex flexDirection="column" height="auto" padding="15px 0">
      <HashGameTpl data={hotHashGameData} span={4} logScale={1.8} />
      <HotLotteryGame data={hotLotteryGameData} />
    </Flex>
  )
}
