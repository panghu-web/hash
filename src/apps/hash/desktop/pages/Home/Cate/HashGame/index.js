import React, { useMemo } from 'react'
import { useSelector } from 'react-redux'
import HashGameTpl from '../components/HashGameTpl'
import { INDEX_HASH_GAMES_HOT_LIST } from 'enum'
import { Flex } from 'components/El'

export default () => {
  const { hashGameMap } = useSelector(state => state.hash)
  const { DTSGamesMap } = useSelector(state => state.games)
  const dts = useMemo(() => DTSGamesMap?.['大逃杀'], [DTSGamesMap])
  const hashGameData = useMemo(() => {
    const all_hashgame_map = {
      ...hashGameMap,
      ...(dts ? { 大逃杀: dts } : {})
    }
    return Object.keys(all_hashgame_map)
      .map(s => ({
        ...all_hashgame_map[s],
        isHot: INDEX_HASH_GAMES_HOT_LIST.includes(s)
      }))
      .sort((a, b) => b.isHot - a.isHot)
  }, [hashGameMap, dts])
  return (
    <Flex flexDirection="column" height="auto" padding="15px 0">
      <HashGameTpl data={hashGameData} logScale={1.4} />
    </Flex>
  )
}
