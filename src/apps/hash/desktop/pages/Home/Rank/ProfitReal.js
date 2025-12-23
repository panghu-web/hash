import React, { useEffect, useState, useRef, useMemo } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { useSelector, useDispatch } from 'react-redux'
import { fetchProfitReal } from 'slices/hash'
import useInterval from 'hooks/useInterval'
import { formatTime } from 'utils'
import { CenterFlex, BetweenFlex, Text, StartFlex } from 'components/El'
import NoData from 'components/NoData'
import IconFont from 'components/IconFont2'
import BScroll from '@better-scroll/core'
import CurrencyIcon from 'components/CurrencyIcon'

const ScrollWrapper = styled.div`
  position: relative;
  height: ${props => props.height || 250}px;
  width: 100%;
  overflow: hidden;
  transition: height 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  .bscroll-vertical-scrollbar,
  .bscroll-indicator {
    display: none;
  }
`
const ScrollContent = styled.div``
const Scroll = ({ Item, data, height, ...props }) => {
  const ref = useRef()
  const [scroll, setScroll] = useState(null)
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

  return (
    <ScrollWrapper ref={ref} height={height}>
      <ScrollContent>
        {data.map((item, index) => (
          <Item key={index} index={index} item={item} data={data} {...props} />
        ))}
      </ScrollContent>
    </ScrollWrapper>
  )
}

const ProfitReal = () => {
  const { t } = useTranslation()
  const { profitReal } = useSelector(state => state.hash)
  const dispatch = useDispatch()
  const tick = () => {
    dispatch(fetchProfitReal()).catch(console.warn)
  }
  useEffect(tick, [dispatch])
  useInterval(tick, 60 * 1000)
  const [expanded, setExpanded] = useState(false)
  const fields = useMemo(
    () => [
      { label: '开奖区块', width: '15%' },
      { label: '玩家/地址', width: '25%' },
      { label: '时间', width: '20%' },
      { label: '盈利', width: '25%' },
      { label: '游戏', width: '15%' }
    ],
    []
  )
  const Item = useMemo(
    () => ({ item, index }) => (
      <BetweenFlex
        height="50px"
        bg={index % 2 === 0 ? '#fff' : '#f6f9fe'}
        padding="10px 20px"
      >
        <StartFlex width={'15%'}>
          <Text color="#575e71" fontSize="18px">
            {item.block_num}
          </Text>
        </StartFlex>
        <CenterFlex width={'25%'}>
          <Text color="#575e71" fontSize="18px">
            {item.address}
          </Text>
        </CenterFlex>
        <CenterFlex width={'20%'}>
          <Text color="#575e71" fontSize="18px">
            {formatTime(item.bet_time, 'HH:mm:ss')}
          </Text>
        </CenterFlex>
        <CenterFlex width={'25%'}>
          <Text
            color="active"
            fontSize="18px"
            textAlign="center"
            mr="2px"
            fontWeight="600"
          >
            {item.net_amount}
          </Text>
          <CurrencyIcon type={item.currency} width="14px" />
        </CenterFlex>
        <StartFlex width="15%" justifyContent="flex-end">
          <Text color="#575e71" fontSize="18px">
            {t(item.game_name)}
          </Text>
        </StartFlex>
      </BetweenFlex>
    ),
    [t]
  )
  const showCount = expanded
    ? profitReal?.length >= 15
      ? 15
      : profitReal.length
    : 5
  const scrollHeight = showCount * 50
  return (
    <BetweenFlex flexDirection="column">
      <BetweenFlex
        bg="#fff"
        height="50px"
        borderBottom="1px solid #e7ebf9"
        padding="0 20px"
      >
        {fields.map((s, i) => (
          <CenterFlex key={i} width={s.width} justifyContent={
             i===fields.length-1
                ? 'flex-end'
                : i===0
                ? 'flex-start'
                : 'center'
            }>
            <Text color="#575e71" fontSize="18px">
              {t(s.label)}
            </Text>
          </CenterFlex>
        ))}
      </BetweenFlex>
      {profitReal?.length > 0 ? (
        <Scroll
          data={profitReal}
          Item={Item}
          height={scrollHeight}
          key={scrollHeight}
        />
      ) : (
        <NoData height="250px" />
      )}
      {profitReal.length > 5 && (
        <CenterFlex
          style={{
            cursor: 'pointer',
            margin: '15px auto'
          }}
          onClick={() => setExpanded(e => !e)}
        >
          <Text color="active" fontSize="16px">
            {expanded ? t('收起') : t('展开')}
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
  )
}

export default ProfitReal
