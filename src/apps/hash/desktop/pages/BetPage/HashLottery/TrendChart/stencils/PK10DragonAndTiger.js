import React, { useMemo, useRef, useEffect } from 'react'
import styled from 'styled-components'
import {
  Flex,
  Text,
  CenterFlex,
  StartFlex,
  AroundFlex,
  BetweenFlex
} from 'components/El'
import Num from '../../components/Num'
import { getNumCodeList } from 'utils/utils'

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

function CanvasLineChart({ data }) {
  const width = 207,
    height = 66 * data.length
  const canvasRef = useRef(null)
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, width, height)
    ctx.beginPath()
    ctx.strokeStyle = '#fbd861'
    ctx.lineWidth = 1
    ctx.moveTo(data[0] * 30 + 20 + 52, 33)
    data.forEach((value, index) => {
      const x = data[index] * 30 + 20 + 52
      const y = 66 * index + 33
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

const formatDragonAndTigerData = ({
  lotteryDrawData,
  trendChartModel,
  trendField
}) => {
  const { numCode = [], fields = [] } = trendChartModel
  return lotteryDrawData?.map((item, index) => {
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
      fields
    }
    fields.forEach(item => {
      const { label, numCode } = item
      _now[label] = {
        虎: activePreNumCodes[numCode[0]] < activePreNumCodes[numCode[1]],
        龙: activePreNumCodes[numCode[0]] > activePreNumCodes[numCode[1]],
        和: activePreNumCodes[numCode[0]] === activePreNumCodes[numCode[1]]
      }
    })
    return _now
  })
}

export default ({ lotteryDrawData, trendChartState, trendField }) => {
  const { trendChartModel, showPolyline, showMissNumber } = trendChartState
  const { fields } = trendChartModel
  const data = useMemo(
    () =>
      formatDragonAndTigerData({
        lotteryDrawData,
        trendChartModel,
        trendField
      }) || [],
    [lotteryDrawData, trendChartModel, trendField]
  )
  return (
    <Layout>
      <Flex
        height="auto"
        border="1px solid #E7EAF9"
        borderRight="none"
        borderBottom="none"
        borderRadius="6px"
        alignItems="flex-start"
      >
        <StartFlex height="auto" flexDirection="column" width="140px">
          <Col>期数/开奖号码</Col>
          {data.map((s, i) => {
            return (
              <Col
                key={i}
                flexDirection="column"
                style={{
                  height: '66px'
                }}
              >
                <Text fontSize="12px">{s.origin?.periods?.slice?.(-10)}</Text>
                <AroundFlex
                  height="auto"
                  width="auto"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(5, 1fr)',
                    gap: '4px'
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
                </AroundFlex>
              </Col>
            )
          })}
        </StartFlex>
        <BetweenFlex flex="1" height="auto">
          {fields.map((item, index) => {
            return (
              <StartFlex key={index} height="auto" flexDirection="column">
                <Col>{item.label}</Col>
                <StartFlex
                  style={{ position: 'relative' }}
                  flexDirection="column"
                  height={`${66 * data.length}px`}
                >
                  {showPolyline && (
                    <CanvasLineChart
                      data={data.map((s, i) =>
                        Object.keys(s[item.label]).findIndex(
                          o => s[item.label]?.[o]
                        )
                      )}
                    />
                  )}
                  {data.map((s, i) => {
                    const _section = s[item.label]
                    return (
                      <Col
                        key={i}
                        style={{
                          height: '66px'
                        }}
                      >
                        {Object.keys(_section).map((o, j) => {
                          const active = _section[o]
                          return (
                            <CenterFlex key={j} width="30px">
                              {active ? (
                                <Num
                                  content={o}
                                  active={true}
                                  key={i}
                                  style={{
                                    width: '20px',
                                    height: '20px',
                                    fontSize: '12px'
                                  }}
                                />
                              ) : (
                                <Text fontSize="12px">
                                  {showMissNumber ? o : ''}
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
          })}
        </BetweenFlex>
      </Flex>
    </Layout>
  )
}
