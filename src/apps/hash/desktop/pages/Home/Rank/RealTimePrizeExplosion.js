import React, { useState, useEffect, useRef } from 'react'
import styled, { keyframes } from 'styled-components'
import { useInViewport } from 'ahooks'
import BScroll from '@better-scroll/core'
import { BetweenFlex, StartFlex, CenterFlex, Text, Img } from 'components/El'
import IconFont from 'components/IconFont2'
import Countup from 'components/Countup'
import NoData from 'components/NoData'
import CurrencyIcon from 'components/CurrencyIcon'
import { MEDIA_URL } from 'constants.js'
import { Toast } from 'antd-mobile'
import { useDispatch, useSelector } from 'react-redux'
import { getEveryTimeDraw } from 'slices/games'
import { setShowModal } from 'slices/ui'

const ScrollWrapper = styled.div`
  position: relative;
  height: ${props => props.height || 280}px;
  width: 100%;
  overflow: hidden;
  transition: height 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  .bscroll-vertical-scrollbar,
  .bscroll-indicator {
    display: none;
  }
`
const ScrollContent = styled.div``
const Scroll = ({ Item, data, height, setDetailsState, ...props }) => {
  const ref = useRef()
  const [scroll, setScroll] = useState(null)
  const timerRef = useRef(null)
  const itemHeight = 56
  useEffect(() => {
    setScroll(
      new BScroll(ref.current, {
        scrollY: true,
        click: true,
        probeType: 1,
        scrollbar: {
          fade: false,
          interactive: true,
          scrollbarTrackClickable: true,
          scrollbarTrackOffsetType: 'clickedPoint'
        }
      })
    )
    return () => {
      scroll && scroll.destroy && scroll.destroy()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (scroll && data.length > 0) {
      scroll.refresh()
      scroll.scrollTo(0, 0)
    }
  }, [scroll, height, data])

  // 自动滚动逻辑
  useEffect(() => {
    if (!scroll) return
    if (timerRef.current) clearInterval(timerRef.current)

    const visibleCount = Math.floor(height / itemHeight)
    if (data.length > visibleCount) {
      timerRef.current = setInterval(() => {
        // 当前 scroll 的 y 值（负数）
        const curY = scroll.y
        // 当前顶部的 index
        const topIndex = Math.round(Math.abs(curY) / itemHeight)
        // 计算下一个目标 index
        let nextTopIndex = topIndex + 1
        // 如果已经到最后一行，再滚动就回到顶部
        if (nextTopIndex > data.length - visibleCount) {
          nextTopIndex = 0
        }
        scroll.scrollTo(0, -nextTopIndex * itemHeight, 300)
      }, 5000)
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [scroll, data, height])

  return (
    <ScrollWrapper ref={ref} height={height}>
      <ScrollContent>
        {data.map((item, index) => (
          <Item
            key={index}
            index={index}
            item={item}
            data={data}
            setDetailsState={setDetailsState}
            {...props}
          />
        ))}
      </ScrollContent>
    </ScrollWrapper>
  )
}

const AmountText = styled(Text)`
  font-family: -apple-system-font, helvetica neue, arial, sans-serif;
  font-size: 16px;
  font-weight: 600;
  color: #5180f6;
`
const AmountAnimation = keyframes`
    0% {
        transform: scale(1);

    }
    10% {
        transform: scale(1);
    }
    25% {
        transform: scale(1.25);
    }
    37% {
        transform: scale(1);

    }
    38% {
        transform: scale(1);
    }
    50% {
      transform: scale(1.25);
    }
    62% {
        transform: scale(1);
    }
    63% {
        transform: scale(1);
    }
    75% {
         transform: scale(1.25);
    }
    87% {
        transform: scale(1);
    }
    100% {
        transform: scale(1);
    }
`
const AmountAnimationText = styled(AmountText)`
  animation: ${AmountAnimation} 2600ms linear 1;
`
const CountupComponent = ({ id }) => {
  return (
    <AmountAnimationText
      id={id}
      fontSize="16px"
      fontWeight="600"
    ></AmountAnimationText>
  )
}
const bounce = keyframes`
    0% {
        top:50px;
        transform: scale(0);
    }
    60% {
         top:-15px;
         transform: scale(1);
    }
    100% {
       top:-12px;
       transform: scale(1);
    }
`
const oddsThemeMap = {
  0: `

    `,
  1: `

    `,
  2: `

    `
}
const cateTypeThemeMap = {
  0: `
    background: #fff6e9;
    color: #ef9d23;
    `,
  1: `
    background: #edf9f8;
    color: #24b3a2;
    `,
  2: `
    background: #ffe8e8;
    color: #ff3636;
    `
}

const CateType = styled(CenterFlex)`
  width: 32px;
  height: 16px;
  border-radius: 8px;
  animation: ${bounce} 0.5s forwards;
  ${p => cateTypeThemeMap[p.cateTypeTheme || '0']}
  font-size: 12px;
`

const Odds = styled(BetweenFlex)`
  padding: 0 2px;
  width: auto;
  height: auto;
  animation: ${bounce} 0.5s forwards;
  ${p => oddsThemeMap[p.oddsTheme || '0']}
`
const Item = ({ item, data, setDetailsState, index }) => {
  const oddsThemeRef = useRef(Math.floor(Math.random() * 3)) //随机颜色
  const cateTypeTheme = useRef(Math.floor(Math.random() * 3)) //随机颜色
  const isAnimationEd = useRef(false)
  const ref = useRef(null)
  const [inViewport] = useInViewport(ref, {
    rootMargin: '0px',
    threshold: 0.5
  })
  return (
    <BetweenFlex
      style={{ position: 'relative', cursor: 'pointer' }}
      width="100%"
      height="56px"
      padding="0 20px"
      bg={index % 2 === 0 ? '#fff' : '#f6f9fe'}
      onClick={e => {
        e.stopPropagation()
        e.preventDefault()
        setDetailsState({
          visible: true,
          extra: {
            item,
            data
          }
        })
      }}
    >
      <StartFlex width="15%">
        <Img
          src={`${MEDIA_URL}${item.h5_img}`}
          borderRadius="6px"
          width="72px"
          height="48px"
          style={{
            objectFit: 'cover'
          }}
        />
        <CenterFlex alignItems="flex-start" flexDirection="column" pl="10px">
          <Text
            fontSize="16px"
            color="#575e71"
            fontWeight="600"
            style={{
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}
          >
            {item?.name}
          </Text>
          <StartFlex width="auto" height="auto">
            <CateType cateTypeTheme={cateTypeTheme.current}>
              {item?.platform}
            </CateType>
          </StartFlex>
        </CenterFlex>
      </StartFlex>
      <CenterFlex width="25%">
        <Text fontSize="16px" color="#909fbb">
          {item?.username}
        </Text>
      </CenterFlex>
      <CenterFlex width="25%">
        <Odds oddsTheme={oddsThemeRef.current}>
          <Text fontSize="16px" color="#ff3636" mr="4px">
            x{item?.odds}
          </Text>
          <Img src={require('assets/home/bs.png')} width="22px" height="auto" />
        </Odds>
      </CenterFlex>
      <CenterFlex width="25%" ref={ref}>
        {inViewport && !isAnimationEd.current ? (
          <StartFlex width="auto">
            <Countup
              name={`PrizeExplosionList_${index}`}
              start={1000}
              end={item?.payout_amount}
              Component={CountupComponent}
              isCounting
              duration={2}
              onEnd={() => {
                isAnimationEd.current = true
              }}
            />
            <CurrencyIcon type={item.currency} width="16px" ml="8px" />
          </StartFlex>
        ) : (
          <StartFlex width="auto">
            <AmountText fontWeight="600">
              {item?.payout_amount?.toLocaleString('zh', {
                maximumFractionDigits: 2,
                minimumFractionDigits: 2
              })}
            </AmountText>
            <CurrencyIcon type={item.currency} width="16px" ml="8px" />
          </StartFlex>
        )}
      </CenterFlex>
      <StartFlex width="10%" justifyContent="flex-end">
        <CenterFlex
          width={'24px'}
          height={'24px'}
          bg="#e7ebf9"
          borderRadius="8px"
        >
          <IconFont
            className={'icon-right'}
            color="active"
            style={{ fontSize: '12px' }}
          />
        </CenterFlex>
      </StartFlex>
    </BetweenFlex>
  )
}

const ACTION_LOCK_KEY = 'PRIZE_EXPLOSION_DATA_IsPulled'
export default () => {
  const isPulledData = Boolean(window.sessionStorage.getItem(ACTION_LOCK_KEY))
  const dispatch = useDispatch()
  useEffect(() => {
    !isPulledData &&
      dispatch(getEveryTimeDraw())
        .then(res => {
          res.data?.length > 0 &&
            window.sessionStorage.setItem(ACTION_LOCK_KEY, 'yes')
        })
        .catch(error => {
          Toast.fail(error?.message, 2)
        })
  }, [dispatch, isPulledData])
  const { everyTimeDraw: data = [] } = useSelector(s => s.games)
  //爆奖详情
  // const [detailsState, setDetailsState] = useState({
  //   visible: false,
  //   extra: {}
  // })
  const [expanded, setExpanded] = useState(false)
  const showCount = expanded ? (data?.length >= 15 ? 15 : data.length) : 5
  const scrollHeight = showCount * 56
  return (
    <>
      <BetweenFlex flexDirection="column">
        <BetweenFlex
          height="50px"
          bg="#fff"
          padding="0 20px"
          borderBottom="1px solid #e7ebf9"
        >
          <StartFlex width="15%">
            <Text color="#575e71" fontSize="18px">
              爆奖游戏
            </Text>
          </StartFlex>
          <CenterFlex width="25%">
            <Text color="#575e71" fontSize="18px">
              玩家/地址
            </Text>
          </CenterFlex>
          <CenterFlex width="25%">
            <Text color="#575e71" fontSize="18px">
              倍率
            </Text>
          </CenterFlex>
          <CenterFlex width="25%">
            <Text color="#575e71" fontSize="18px">
              派彩金额
            </Text>
          </CenterFlex>
          <StartFlex width="10%" justifyContent="flex-end">
            <Text color="#575e71" fontSize="18px">
              游戏
            </Text>
          </StartFlex>
        </BetweenFlex>
        {data?.length > 0 ? (
          <Scroll
            key={scrollHeight}
            data={data}
            Item={Item}
            height={scrollHeight}
            setDetailsState={v => {
              dispatch(
                setShowModal({
                  type: 'PrizeExplosionDetailsModal',
                  extra: {
                    ...v.extra
                  }
                })
              )
            }}
          />
        ) : (
          <NoData height="160px" />
        )}
        {data.length > 5 && (
          <CenterFlex
            style={{
              cursor: 'pointer',
              margin: '15px auto'
            }}
            onClick={() => setExpanded(e => !e)}
          >
            <Text color="active" fontSize="16px">
              {expanded ? '收起' : '展开'}
            </Text>
            <IconFont
              className={
                expanded
                  ? 'icon-chevron_down_double_fill'
                  : 'icon-chevron_top_double_fill'
              }
              color="active"
              ml="6px"
              style={{
                fontSize: '16px'
              }}
            />
          </CenterFlex>
        )}
      </BetweenFlex>
    </>
  )
}
