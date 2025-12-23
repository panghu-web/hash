import React, { useEffect, useState, useRef } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import BScroll from '@better-scroll/core'
import Scrollbar from '@better-scroll/scroll-bar'
import { corlorMaps } from 'enum'

BScroll.use(Scrollbar)

const Layout = styled.div``
const ScrollWrapper = styled.div`
  position: relative;
  display: flex;
  align-content: center;
  height: 146px;
  white-space: nowrap;
  overflow: hidden;

  .bscroll-horizontal-scrollbar {
    height: 6px !important;
    border-radius: 3px !important;
    background-color: #f6f9fe !important;
    z-index: 0 !important;
  }

  .bscroll-indicator {
    height: 100% !important;
    border-radius: 3px !important;
    background-color: ${p => p.theme.colors.active} !important;
    border: none !important;
  }
`
const ScrollContent = styled.div`
  display: flex;
`
const LotteryTrendItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  text-align: center;
  ${p =>
    p.newLotteryDraw &&
    `
      position: relative;   
      &::before{
        content: '';
        position: absolute;
        width: 100%;
        height: 100%;
        border-radius: 50%;
        animation: scale 2s linear 0s 3;
        background-color: ${p.bg};
        z-index:1;
      }
      &::after{
        content: '';
        position: absolute;
        width: 100%;
        height: 100%;
        border-radius: 50%;
        animation: scale2 2s linear 0s 3;
        background-color: ${p.bg};
        z-index:1;
      }
      @keyframes scale {
          0% {
              transform: scale(1);
              opacity: .7;
          }

          100% {
              transform: scale(1.4);
              opacity: 0;
          }
      }
      @keyframes scale2 {
          0% {
              transform: scale(1);
              opacity: .7;
          }

          100% {
              transform: scale(1.8);
              opacity: 0;
          }
      }
  `}
`

const Row = styled.div`
  height: 130px;
  display: flex;
  flex-direction: column;
  align-items: center;
`

// 表格样式
const TableRow = styled.div`
  display: flex;
  flex-direction: column;
  height: 120px;
  border-left: 1px solid #e7ebf9;
  &:first-child {
    border-left: none;
  }
`
const TableCol = styled.div`
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-top: 1px solid #e7ebf9;
  &:first-child {
    border-top: none;
  }
`
const TableItem = styled.div`
  width: 20px;
  height: 20px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  color: #fff;
  background: ${p => p.color || 'transparent'};

  ${p =>
    p.newLotteryDraw &&
    `
      position: relative;
      &::before{
        content: '';
        position: absolute;
        width: 100%;
        height: 100%;
        border-radius: 50%;
        animation: scale 2s linear 0s 3;
        background-color: ${p.bg};
        z-index:1;
      }
      &::after{
        content: '';
        position: absolute;
        width: 100%;
        height: 100%;
        border-radius: 50%;
        animation: scale2 2s linear 0s 3;
        background-color: ${p.bg};
        z-index:1;
      }
  `}
`

const LotteryText = styled.span`
  position: relative;
  z-index: 2;
  color: white;
  font-size: 10px;
  line-height: 22px;
  flex: 1;
  text-align: center;
  ${p =>
    p.newLotteryDraw &&
    `
    animation: changeShadow 1s ease-in infinite;
    `}
  @keyframes changeShadow {
    0% {
      text-shadow: 0 0 3px white;
    }

    50% {
      text-shadow: 0 0 30px white;
    }
    100% {
      text-shadow: 0 0 3px white;
    }
  }
`

const Item = ({
  item,
  parentIndex,
  setNewResult,
  data,
  newResult,
  handleClick,
  blockSpace,
  rowWidth = '26px',
  ...props
}) => {
  const { t } = useTranslation()
  return (
    <Row
      style={{
        background: parentIndex % 2 === 0 ? 'transparent' : 'transparent',
        width: rowWidth
      }}
    >
      {item.map((s, index) => {
        const isLast =
          parentIndex >= data.length - 1 && index >= item.length - 1
        const newLotteryDraw = isLast && newResult

        return (
          <LotteryTrendItem
            key={index}
            style={{
              margin: '2px 2px',
              width: '22px',
              height: '22px',
              borderRadius: '50%',
              background:
                corlorMaps[s?.trend] || corlorMaps[s] || 'transparent',
              border: `2px solid ${isLast ? '#2ad9ff' : '#fff'}`
            }}
            onAnimationEnd={() => {
              setNewResult && setNewResult(false)
            }}
            bg={corlorMaps[s?.trend] || corlorMaps[s] || 'transparent'}
            newLotteryDraw={newLotteryDraw}
            onClick={() => {
              handleClick && handleClick(s)
            }}
          >
            <LotteryText newLotteryDraw={newLotteryDraw}>
              {t(s?.trend || s)}
            </LotteryText>
          </LotteryTrendItem>
        )
      })}
    </Row>
  )
}

// 表格样式 Item
const TableStyleItem = ({
  item,
  parentIndex,
  setNewResult,
  data,
  newResult
}) => {
  const { t } = useTranslation()
  const COLUMNS_NUM = 5
  return (
    <TableRow>
      {Array.from({ length: COLUMNS_NUM }, (_, i) => {
        const s = item[i]
        const _trend = s?.trend || s
        const hasTrend = Boolean(_trend)
        const isLast = parentIndex >= data.length - 1 && i >= item.length - 1
        const newLotteryDraw = isLast && newResult
        return (
          <TableCol key={i}>
            {hasTrend && (
              <TableItem
                color={corlorMaps[_trend]}
                bg={corlorMaps[_trend]}
                newLotteryDraw={newLotteryDraw}
                onAnimationEnd={() => {
                  setNewResult && setNewResult(false)
                }}
              >
                <LotteryText newLotteryDraw={newLotteryDraw}>
                  {t(_trend)}
                </LotteryText>
              </TableItem>
            )}
          </TableCol>
        )
      })}
    </TableRow>
  )
}

const TrendScrollCom = ({
  data = [],
  dataUpdateCount,
  pageState,
  tableStyle = false,
  ...props
}) => {
  data = Array.isArray(data) ? data : []
  const { blockSpace, type } = pageState
  const ref = useRef()
  const [scroll, setScroll] = useState(null)

  useEffect(() => {
    if (scroll && data.length > 0) {
      // 使用 setTimeout 确保 DOM 已完全渲染
      setTimeout(() => {
        scroll.refresh()
        scroll.scrollTo(scroll.maxScrollX, 0, 300)
      }, 50)
    }
  }, [scroll, data.length, dataUpdateCount, type])

  useEffect(() => {
    setScroll(
      new BScroll(ref.current, {
        scrollX: true,
        scrollY: false,
        click: true,
        tab: true,
        probeType: 1,
        bounceTime: 500,
        eventPassthrough: 'vertical',
        scrollbar: {
          fade: false,
          interactive: true,
          scrollbarTrackClickable: true,
          scrollbarTrackOffsetType: 'clickedPoint'
        }
      })
    )
  }, [type])

  useEffect(() => {
    return () => {
      scroll && scroll.destroy && scroll.destroy()
    }
  }, [scroll])

  const ItemComponent = tableStyle ? TableStyleItem : Item

  return (
    <Layout>
      <ScrollWrapper ref={ref}>
        <ScrollContent
          style={
            tableStyle
              ? {
                  border: '1px solid #e7ebf9',
                  borderRadius: '4px',
                  background: '#fff'
                }
              : {}
          }
        >
          {data.map((item, index) => (
            <ItemComponent
              key={index}
              parentIndex={index}
              item={item}
              data={data}
              blockSpace={blockSpace}
              {...props}
            />
          ))}
        </ScrollContent>
      </ScrollWrapper>
    </Layout>
  )
}
export default TrendScrollCom
