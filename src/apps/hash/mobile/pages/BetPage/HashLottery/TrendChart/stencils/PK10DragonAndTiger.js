import React, { useRef, useEffect, useMemo, useState, useCallback } from 'react'
import styled from 'styled-components'
import { useDispatch } from 'react-redux'
import IconFont from 'components/IconFont'
import {
  Flex,
  Text,
  CenterFlex,
  StartFlex,
  AroundFlex,
  BetweenFlex
} from 'components/El'
import Num from '../../components/Num'
import { setShowModal, setVisible } from 'slices/ui'
import { getNumCodeList } from 'utils/utils'

const Layout = styled(Flex)`
  position: relative;
  height: auto;
  flex-direction: column;
  border-radius: 8px;
`

const Col = styled(CenterFlex)`
  height: 40px;
  border-right: 1px solid #e7eaf9;
  font-size: 12px;
  color: #6476a0;
`

function CanvasLineChart({ data }) {
  const width = 220,
    height = 60 * data.length
  const canvasRef = useRef(null)
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, width, height)
    ctx.beginPath()
    ctx.strokeStyle = '#fbd861'
    ctx.lineWidth = 1
    ctx.moveTo(data[0] * 44 + 22 + 88, 30)
    data.forEach((value, index) => {
      const x = data[index] * 44 + 22 + 88
      const y = 60 * index + 30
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
  trendField,
  lotteryDrawData,
  trendChartModel,
  curNumCode = []
}) => {
  const { fields = [] } = trendChartModel
  return lotteryDrawData?.map((item, index) => {
    const preNumCodes = getNumCodeList({
      trendField,
      block: item,
      defaultFameNumCode: curNumCode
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
      const { label } = item
      _now[label] = {
        虎: activePreNumCodes[0] < activePreNumCodes[1],
        龙: activePreNumCodes[0] > activePreNumCodes[1],
        和: activePreNumCodes[0] === activePreNumCodes[1]
      }
    })
    return _now
  })
}

export default ({ publicState }) => {
  const { trendChartState, lotteryDrawData } = publicState
  const { trendField } = publicState?.data
  const { trendChartModel, showPolyline, showMissNumber } = trendChartState
  const { fields } = trendChartModel
  const [field, setField] = useState(fields[0])
  const curNumCode = useMemo(
    () => field.numCode || [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    [field.numCode]
  )
  const data = formatDragonAndTigerData({
    trendField,
    lotteryDrawData,
    trendChartModel,
    curNumCode
  })
  const dispatch = useDispatch()
  const handleCloseModal = useCallback(() => {
    dispatch(setVisible(false))
  }, [dispatch])
  const handleOpenChangeCode = useCallback(() => {
    dispatch(
      setShowModal({
        type: 'Message',
        extra: {
          title: `位置`,
          modalLocation: 'bottom',
          Custom: (
            <StartFlex height="auto" flexDirection="column">
              {fields.map((s, i) => {
                const active = field.label === s.label
                return (
                  <CenterFlex
                    key={i}
                    height="30px"
                    color={active ? 'active' : '#000'}
                    fontSize="14px"
                    onClick={() => {
                      setField(s)
                      handleCloseModal()
                    }}
                  >
                    {s.label}
                  </CenterFlex>
                )
              })}
            </StartFlex>
          )
        }
      })
    )
  }, [field, dispatch, handleCloseModal, fields])
  return (
    <Layout>
      <Flex
        height="auto"
        borderTop="1px solid #E7EAF9"
        borderRadius="6px"
        alignItems="flex-start"
        style={{
          overflow: 'hidden'
        }}
      >
        <StartFlex height="auto" flexDirection="column" flex="1">
          <Col bg="#f6f9fe" borderBottom="1px solid #e7eaf9">
            期数/开奖号码
          </Col>
          {data.map((s, i) => {
            return (
              <Col
                key={i}
                flexDirection="column"
                bg={i % 2 === 0 ? '#fff' : '#f6f9fe'}
                style={{ height: '60px' }}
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
                      key={i}
                      content={s.value}
                      active={s.active}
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
        <BetweenFlex width={'220px'} height="auto">
          <StartFlex height="auto" flexDirection="column" width="220px">
            <Col bg="#f6f9fe" borderBottom="1px solid #e7eaf9">
              <CenterFlex
                height="auto"
                width="auto"
                onClick={handleOpenChangeCode}
              >
                <Text fontSize="12px">{field.label}</Text>
                <IconFont
                  className="icon-xl"
                  style={{ fontSize: '6px' }}
                  color={'#6476A0'}
                  ml="4px"
                />
              </CenterFlex>
            </Col>
            <StartFlex
              style={{ position: 'relative' }}
              flexDirection="column"
              width="220px"
              height={`${60 * data.length}px`}
            >
              {showPolyline && (
                <CanvasLineChart
                  data={data.map((s, i) =>
                    Object.keys(s[field.label]).findIndex(
                      o => s[field.label]?.[o]
                    )
                  )}
                />
              )}
              {data.map((s, i) => {
                const _section = s[field.label]
                const { activePreNumCodes = [] } = s
                return (
                  <Col
                    key={i}
                    bg={i % 2 === 0 ? '#fff' : '#f6f9fe'}
                    style={{
                      height: '60px'
                    }}
                  >
                    {activePreNumCodes.map((o, j) => {
                      return (
                        <CenterFlex width="44px" key={j}>
                          <Num
                            content={o}
                            key={j}
                            active={true}
                            style={{
                              width: '20px',
                              height: '20px',
                              fontSize: '12px'
                            }}
                          />
                        </CenterFlex>
                      )
                    })}

                    {Object.keys(_section).map((o, j) => {
                      const active = _section[o]
                      return (
                        <CenterFlex key={j} width="44px">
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
        </BetweenFlex>
      </Flex>
    </Layout>
  )
}
