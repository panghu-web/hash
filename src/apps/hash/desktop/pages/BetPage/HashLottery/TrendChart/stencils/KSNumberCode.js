import React, { useRef, useEffect, useMemo } from 'react'
import styled from 'styled-components'
import { Flex, Text, CenterFlex, StartFlex, BetweenFlex } from 'components/El'
import Num from '../../components/Num'
import {
  getNumCodeList,
  analyzeTwoNumbers,
  analyzeThreeNumbers,
  analyzeFourNumbers,
  analyzeFiveNumbers
} from 'utils/utils'

const Layout = styled(Flex)`
  position: relative;
  height: auto;
  flex-direction: column;
  border-radius: 8px;
`

const Col = styled(CenterFlex)`
  height: 40px;
  border-bottom: 1px solid #e7eaf9;
  border-right: 1px solid #e7eaf9;
  font-size: 12px;
  color: #6476a0;
`

const formatNumberCodeData = ({
  lotteryDrawData,
  trendChartModel,
  trendField,
  codeMap
}) => {
  if (!lotteryDrawData) return []
  const { numCode = [] } = trendChartModel
  const reversedLotteryDrawData = [...lotteryDrawData].reverse()
  let temp = {}
  return reversedLotteryDrawData
    .map((item, index) => {
      const preNumCodes = getNumCodeList({
        trendField,
        block: item,
        defaultFameNumCode: numCode
      })
      const activePreNumCodes = preNumCodes
        .filter(s => s.active)
        .map(s => Number(s.value))
      const _now = {
        origin: item,
        preNumCodes,
        activePreNumCodes,
        ...(activePreNumCodes.length === 2
          ? analyzeTwoNumbers(...activePreNumCodes)
          : activePreNumCodes.length === 4
          ? analyzeFourNumbers(...activePreNumCodes)
          : activePreNumCodes.length === 5
          ? analyzeFiveNumbers(...activePreNumCodes)
          : analyzeThreeNumbers(...activePreNumCodes))
      }
      numCode.forEach(s => {
        const pre_section = temp?.[codeMap[s]]
        const cur_item = preNumCodes[s] || {}
        _now[codeMap[s]] = Array.from(Array(6)).map((s, j) => {
          const _j = j + 1
          const _c_active = Number(cur_item.value) === _j
          const _p_miss = pre_section?.[j]?.miss || 0
          return {
            miss: _c_active ? 0 : Number(_p_miss) + 1,
            active: _c_active,
            code: _j
          }
        })
      })
      temp = { ..._now }
      return _now
    })
    .reverse()
}
function CanvasLineChart({ data }) {
  const width = 120,
    height = 40 * data.length
  const canvasRef = useRef(null)
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, width, height)
    ctx.beginPath()
    ctx.strokeStyle = '#fbd861'
    ctx.lineWidth = 1
    ctx.moveTo(data[0] * 20 + 10 - 20, 20)
    data.forEach((value, index) => {
      const x = data[index] * 20 + 10 - 20
      const y = 40 * index + 20
      ctx.lineTo(x, y)
    })
    ctx.stroke()
  }, [data, width, height])

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      style={{
        position: 'absolute',
        top: 0,
        left: 0
      }}
    />
  )
}
const NumCode = ({ dataKey, dataIndex, data, trendChartState }) => {
  const { showPolyline, showMissNumber } = trendChartState
  return (
    <StartFlex height="auto" flexDirection="column" width="auto">
      <Col flexDirection="column">
        <Text fontSize="12px">{dataKey}</Text>
        <CenterFlex height="20px">
          {Array.from(Array(6)).map((s, i) => {
            return (
              <Text
                fontSize="12px"
                key={i}
                width="20px"
                lineHeight="20px"
                textAlign="center"
              >
                {i + 1}
              </Text>
            )
          })}
        </CenterFlex>
      </Col>
      <StartFlex
        height={`${40 * data.length}px`}
        flexDirection="column"
        width="121px"
        style={{ position: 'relative' }}
      >
        {showPolyline && (
          <CanvasLineChart
            data={data.map((s, i) => Number(s.preNumCodes[dataIndex]?.value))}
          />
        )}
        {data.map((item, index) => {
          return (
            <Col key={index} width="auto" height="auto">
              {item[dataKey]?.map((s, i) => {
                const active = s.active
                return (
                  <CenterFlex height="40px" key={i} width="20px">
                    {active ? (
                      <Num
                        content={s.code}
                        active={true}
                        style={{
                          width: '18px',
                          height: '18px',
                          fontSize: '12px'
                        }}
                      />
                    ) : (
                      <Text
                        fontSize="12px"
                        lineHeight="20px"
                        textAlign="center"
                      >
                        {showMissNumber ? s.miss : ''}
                      </Text>
                    )}
                  </CenterFlex>
                )
              })}
            </Col>
          )
        })}
      </StartFlex>
    </StartFlex>
  )
}

export default ({ lotteryDrawData, trendChartState, trendField }) => {
  const { trendChartModel, codeMap } = trendChartState
  const { fields } = trendChartModel
  const data = useMemo(
    () =>
      formatNumberCodeData({
        lotteryDrawData,
        trendChartModel,
        trendField,
        codeMap
      }) || [],
    [lotteryDrawData, trendChartModel, trendField, codeMap]
  )
  return (
    <Layout>
      <div
        style={{
          overflowX: 'auto',
          width: '100%',
          maxWidth: '100%',
          boxSizing: 'border-box',
          border: '1px solid #E7EAF9',
          borderRadius: '6px',
          borderRight: 'none',
          borderBottom: 'none',
          position: 'relative'
        }}
      >
        <div
          style={{
            boxSizing: 'border-box',
            display: 'flex',
            minWidth: '100%',
            width: 'auto',
            background: '#fff'
          }}
        >
          <StartFlex
            height="auto"
            flexDirection="column"
            minWidth="140px"
            width="140px"
            bg="#fff"
            style={{
              position: 'sticky',
              left: 0,
              top: 0,
              zIndex: 1
            }}
          >
            <Col>期数/开奖号码</Col>
            {data.map((s, i) => {
              return (
                <Col key={i} flexDirection="column">
                  <Text fontSize="12px">{s.origin?.periods?.slice?.(-10)}</Text>
                  <CenterFlex
                    height="auto"
                    style={{
                      gap: '10px'
                    }}
                  >
                    {s.preNumCodes.map((s, i) => (
                      <Num
                        content={s.value}
                        active={s.active}
                        key={i}
                        style={{
                          width: '18px',
                          height: '18px',
                          fontSize: '10px'
                        }}
                      />
                    ))}
                  </CenterFlex>
                </Col>
              )
            })}
          </StartFlex>
          {trendChartState?.trendChartModel?.numCode?.map((s, i) => {
            return (
              <NumCode
                key={i}
                dataKey={codeMap[s]}
                dataIndex={s}
                data={data}
                trendChartState={trendChartState}
              />
            )
          })}
          <StartFlex height="auto" flexDirection="column" maxWidth="140px">
            <Col flexDirection="column">
              <Text fontSize="12px">号码分布</Text>
              <CenterFlex height="20px">
                {Array.from(Array(6)).map((s, i) => {
                  return (
                    <CenterFlex
                      fontSize="12px"
                      key={i}
                      // width="18px"
                      textAlign="center"
                    >
                      {i + 1}
                    </CenterFlex>
                  )
                })}
              </CenterFlex>
            </Col>
            {data.map((item, index) => {
              return (
                <Col key={index} width="140px" height="auto">
                  {Array.from(Array(6)).map((s, i) => {
                    const active = item?.activePreNumCodes.includes(i + 1)
                    return (
                      <CenterFlex height="40px" key={i}>
                        {active ? (
                          <Num
                            content={i + 1}
                            active={true}
                            style={{
                              width: '18px',
                              height: '18px',
                              fontSize: '12px'
                            }}
                          />
                        ) : (
                          <Text fontSize="10px" textAlign="center"></Text>
                        )}
                      </CenterFlex>
                    )
                  })}
                </Col>
              )
            })}
          </StartFlex>
          <BetweenFlex flex="1" height="auto">
            {fields.map((item, index) => {
              return (
                <StartFlex
                  key={index}
                  height="auto"
                  flexDirection="column"
                  flex="1"
                  {...(item.dataKey === 'groupSelection'
                    ? { minWidth: '54px' }
                    : {})}
                >
                  <Col>{item.label}</Col>
                  {data.map((s, i) => {
                    return (
                      <Col key={i}>
                        {item.dataKey === 'sum' ||
                        item.dataKey === 'groupSelection' ||
                        typeof s[item.dataKey] === 'string'
                          ? s[item.dataKey]
                          : s[item.dataKey]
                          ? '\u2713'
                          : ''}
                      </Col>
                    )
                  })}
                </StartFlex>
              )
            })}
          </BetweenFlex>
        </div>
      </div>
    </Layout>
  )
}
