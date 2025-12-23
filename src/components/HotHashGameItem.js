import React, { useMemo } from 'react'
import styled from 'styled-components'
import { CenterFlex, Img } from 'components/El'
import useEnterGame from 'hooks/useEnterGame'
import GameLogs from 'components/GameLogs'
import { useSelector } from 'react-redux'

// 动态加载封面图片，带容错处理
const getCoverImage = img => {
  try {
    return require(`assets/cate/cover/${img}.jpg`)
  } catch (e) {
    // 如果找不到图片，返回默认图片
    try {
      return require('assets/cate/cover/wsds.jpg')
    } catch (e2) {
      return null
    }
  }
}

const HotItemView = styled(CenterFlex)`
  position: relative;
  cursor: pointer;
  transition: all 0.3s;
  :hover {
    transform: scale(1.05);
  }
`

export default ({ item, logScale = 1 }) => {
  const { custemClick = null } = item
  const img = item.typeKey || item.type
  const { enterGame } = useEnterGame()
  const { gameStatisticsMap = {} } = useSelector(state => state.web)
  const gameStatistic = useMemo(
    () => (item ? gameStatisticsMap?.[item?.game_name] : undefined),
    [gameStatisticsMap, item]
  )
  return (
    <HotItemView
      onClick={() => {
        custemClick ? custemClick() : enterGame(item)
      }}
    >
      {img !== undefined && img !== null && getCoverImage(img) && (
        <Img
          src={getCoverImage(img)}
          width="100%"
          height="auto"
          borderRadius="8px"
          style={{
            boxShadow: '0 0 12px 0 #cfdff0'
          }}
        />
      )}

      {Boolean(item?.isHot) && (
        <Img
          src={require('assets/cate/hot.png')}
          width="45px"
          height="auto"
          style={{
            position: 'absolute',
            top: '1px',
            right: '1px'
          }}
        />
      )}
      {Boolean(item?.is03) && (
        <CenterFlex
          width="auto"
          height="20px"
          borderRadius="0 0 0 4px"
          lineheight="20px"
          padding="0 4px"
          bg="#fff"
          color="#38b8a8"
          fontSize="10px"
          style={{
            position: 'absolute',
            top: '1px',
            right: '1px'
          }}
        >
          03开奖
        </CenterFlex>
      )}

      {(item.isHashGame || item.isHashLottery) && Boolean(gameStatistic) && (
        <GameLogs
          game={item}
          logScale={logScale}
          gameStatistic={gameStatistic}
        />
      )}
    </HotItemView>
  )
}
