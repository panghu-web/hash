import React, { useRef, useCallback, useMemo } from 'react'
import styled from 'styled-components'
import { Toast } from 'antd-mobile'
import { useDispatch, useSelector } from 'react-redux'
import useEnterGame from 'hooks/useEnterGame'
import { collectOrCencelThirdGame } from 'slices/games'
import { hasMobile } from 'utils'
import { MEDIA_URL } from 'constants.js'
import { CenterFlex, Text, Img, BetweenFlex } from 'components/El'
import IconFont from 'components/IconFont2'

const ItemView = styled(CenterFlex)`
  position: relative;
  cursor: pointer;
  transition: all 0.3s;
  border-radius: 8px;
  :hover {
    transform: scale(1.02);
  }
`

const GameCover = ({
  item,
  width = '100%',
  height = '100%',
  style = {},
  src,
  ...props
}) => {
  return (
    <CenterFlex
      height={height}
      width={width}
      style={{
        position: 'relative',
        ...style
      }}
      {...props}
    >
      <Img
        src={src}
        width="100%"
        height="100%"
        borderRadius="8px"
        style={{
          backgroundColor: '#fff',
          objectFit: 'cover'
        }}
      />
    </CenterFlex>
  )
}

// const showCollectTypes = ['poker', 'slot'] //需要显示收藏的游戏类型
// const showRateReturnTypes = ['slot']
// const showNameTypes = [] //需要显示名字的游戏类型
const isMobile = hasMobile()
export default ({
  item,
  style = {},
  isHall = false,
  withHandleClick = null,
  isStartGame = true,
  cornerMarkStyle = {},
  hideCornerMark = false,
  hideRateReturn = false,
  hideCollect = false,
  hideName = false,
  ...props
}) => {
  const { id } = item
  const { enterGame } = useEnterGame()
  //收藏/取消
  const { thirdGameCollectsMap } = useSelector(state => state.games)
  const isCollect = useMemo(() => Boolean(thirdGameCollectsMap[id]), [
    id,
    thirdGameCollectsMap
  ])
  const dispatch = useDispatch()
  const toggleCollect = useCallback(
    item => {
      const { id, platform } = item
      dispatch(
        collectOrCencelThirdGame({
          id,
          platform,
          method: isCollect ? 'DELETE' : 'POST'
        })
      )
        .then(res => {
          Toast.success(`${isCollect ? '取消收藏成功' : '收藏成功'}`, 1.5)
        })
        .catch(error => {
          error && Toast.fail(error.message, 1.5)
        })
    },
    [dispatch, isCollect]
  )
  const downPos = useRef({ x: 0, y: 0 })
  const handleMouseDown = e => {
    downPos.current = { x: e.pageX, y: e.pageY }
  }
  const handleClick = e => {
    const moveX = Math.abs(e.pageX - downPos.current.x)
    const moveY = Math.abs(e.pageY - downPos.current.y)
    if (moveX > 5 || moveY > 5) {
      e.preventDefault()
      e.stopPropagation()
      return
    }
    if (isStartGame) {
      withHandleClick && withHandleClick(e, item)
      enterGame(item)
    }
  }
  const src = isMobile
    ? `${MEDIA_URL}${item.h5_img}`
    : `${MEDIA_URL}${item.img}`

  const showCollect = !hideCollect // && showCollectTypes?.includes(item?.type)
  const showName = !hideName //&& showNameTypes?.includes(item?.type)
  const showRateReturn = !hideRateReturn && Boolean(Number(item?.rate_return)) //&& showRateReturnTypes?.includes(item?.type)
  return (
    <ItemView
      {...props}
      style={{
        ...style
      }}
      onMouseDown={handleMouseDown}
      onClick={handleClick}
    >
      <GameCover item={item} src={src} />
      {showRateReturn && (
        <CenterFlex
          minWidth="32px"
          width="auto"
          height="24px"
          borderRadius="6px"
          flexDirection="column"
          bg="#fff"
          style={{
            position: 'absolute',
            left: '2px',
            top: '2px'
          }}
        >
          <CenterFlex
            flex="1"
            lineHeight="12px"
            fontSize="10px"
            color={'#fff'}
            bg="active"
            borderRadius="6px 6px 0 0"
            padding="0 2px"
          >
            RTP
          </CenterFlex>
          <CenterFlex
            flex="1"
            lineHeight="12px"
            fontSize="10px"
            color={'active'}
            bg="#fff"
            borderRadius="0 0 6px 6px"
            padding="0 2px"
          >
            {item?.rate_return}%
          </CenterFlex>
        </CenterFlex>
      )}
      <BetweenFlex
        borderRadius="0 0 8px 8px"
        style={{
          position: 'absolute',
          left: '0',
          bottom: '0',
          height: '30px',
          backgroundImage:
            'linear-gradient(to top, #000, rgba(0, 0, 0, 0.4) 50%, rgba(0, 0, 0, 0))'
        }}
      >
        {showName && (
          <Text
            lineHeight="16px"
            fontSize="12px"
            color={'#fff'}
            fontWeight="600"
            style={{
              position: 'absolute',
              left: '2px',
              bottom: '2px',
              textShadow: '2px 2px 5px rgba(0, 0, 0, 0.4)'
            }}
          >
            {item?.name}
          </Text>
        )}
        {showCollect && (
          <IconFont
            className="icon-aixin_shixin"
            fontSize="16px"
            lineHeight="16px"
            color={isCollect ? '#f34848' : '#c5cee0'}
            onClick={event => {
              event.stopPropagation()
              toggleCollect(item)
            }}
            style={{
              position: 'absolute',
              right: '2px',
              bottom: '2px',
              textShadow: '2px 2px 5px  rgba(0, 0, 0, 0.4)'
            }}
          />
        )}
      </BetweenFlex>
    </ItemView>
  )
}
