import React from 'react'
import { Text } from 'components/El'
import {
  renderLastNumberHighlight,
  renderLastNumberCountHighlight,
  renderNumberHighlight
} from 'utils'

export default ({
  lastBlock,
  game_name,
  resultTextColor,
  defaultColor = '#575e71'
}) => {
  if (game_name === '幸运庄闲' || game_name === '牛牛玩法') {
    return (
      <span
        dangerouslySetInnerHTML={{
          __html: renderNumberHighlight(
            lastBlock,
            resultTextColor,
            defaultColor,
            'normal'
          )
        }}
      />
    )
  } else if (game_name === '幸运单双') {
    return (
      <span
        dangerouslySetInnerHTML={{
          __html: renderLastNumberCountHighlight(
            lastBlock,
            3,
            resultTextColor,
            defaultColor,
            'normal'
          )
        }}
      />
    )
  } else if (
    game_name === '尾数大小' ||
    game_name === '尾数单双' ||
    game_name === '一分彩尾数单双' ||
    game_name === '三分彩尾数单双' ||
    game_name === '五分彩尾数单双'
  ) {
    return (
      <span
        dangerouslySetInnerHTML={{
          __html: renderLastNumberHighlight(
            lastBlock,
            resultTextColor,
            defaultColor,
            'normal'
          )
        }}
      />
    )
  } else if (game_name === '幸运哈希') {
    return (
      <Text>
        <Text color={defaultColor}>
          {lastBlock.slice(0, lastBlock.length - 2)}
        </Text>
        <Text color={resultTextColor}>{lastBlock.slice(-2)}</Text>
      </Text>
    )
  } else if (game_name === '五张牛牛') {
    return <Text color={resultTextColor}>{lastBlock.slice(-9)}</Text>
  }
  return lastBlock
}
