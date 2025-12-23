import React, { useEffect, useState, useRef, useMemo } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { useSelector, useDispatch } from 'react-redux'
import { fetchProfitReal } from 'slices/hash'
import useInterval from 'hooks/useInterval'
import { formatTime } from 'utils'
import { CenterFlex, BetweenFlex, Text } from 'components/El'
import NoData from 'components/NoData'
import IconFont from 'components/IconFont2'
import BScroll from '@better-scroll/core'
import CurrencyIcon from 'components/CurrencyIcon'

const ScrollWrapper = styled.div`
  position: relative;
  height: ${props => props.height || 160}px;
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
      { label: '开奖区块', width: '18%' },
      { label: '玩家', width: '18%' },
      { label: '时间', width: '18%' },
      { label: '盈利', width: '25%' },
      { label: '游戏', width: '21%' }
    ],
    []
  )
  const Item = useMemo(
    () => ({ item, index }) => (
      <BetweenFlex height="32px" bg={index % 2 === 0 ? '#fff' : '#f6f9fe'}>
        <Text color="#575e71" fontSize="12px" textAlign="center" width={'18%'}>
          {item.block_num}
        </Text>
        <Text color="#575e71" fontSize="12px" textAlign="center" width={'18%'}>
          {item?.address}
        </Text>
        <Text color="#575e71" fontSize="12px" textAlign="center" width={'18%'}>
          {formatTime(item.bet_time, 'HH:mm:ss')}
        </Text>
        <CenterFlex width={'25%'}>
          <Text color="active" fontSize="12px" textAlign="center" mr="2px">
            {item.net_amount}
          </Text>
          <CurrencyIcon type={item.currency} width="12px" />
        </CenterFlex>
        <Text color="#575e71" fontSize="12px" textAlign="center" width={'21%'}>
          {t(item.game_name)}
        </Text>
      </BetweenFlex>
    ),
    [t]
  )
  const showCount = expanded ? (profitReal?.length >= 15 ? 15 : profitReal.length) : 5
  const scrollHeight = showCount * 32
  return (
    <BetweenFlex flexDirection="column">
      <BetweenFlex bg="#fff" height="30px" borderBottom="1px solid #e7ebf9">
        {fields.map((s, i) => (
          <Text
            key={i}
            color="#575e71"
            fontSize="12px"
            textAlign="center"
            width={s.width}
          >
            {t(s.label)}
          </Text>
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
        <NoData height="160px" />
      )}
      {profitReal.length > 5 && (
        <CenterFlex
          style={{
            cursor: 'pointer',
            margin: '8px auto'
          }}
          onClick={() => setExpanded(e => !e)}
        >
          <Text color="active" fontSize="12px">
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
              fontSize: '14px'
            }}
          />
        </CenterFlex>
      )}
    </BetweenFlex>
  )
}

export default ProfitReal
