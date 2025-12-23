import React, { useRef, useEffect, useMemo, useState, useCallback } from 'react'
import styled from 'styled-components'
import { useDispatch } from 'react-redux'
import IconFont from 'components/IconFont'
import { Flex, Text, CenterFlex, StartFlex, AroundFlex } from 'components/El'
import Num from '../../components/Num'
import { setShowModal, setVisible } from 'slices/ui'
import {
  getNumCodeList,
  analyzeTwoNumbers,
  analyzeThreeNumbers
} from 'utils/utils'
import ScrollCategory from 'components/ScrollCategory'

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
          : analyzeThreeNumbers(...activePreNumCodes))
      }
      numCode.forEach(s => {
        const pre_section = temp?.[codeMap[s]]
        const cur_item = preNumCodes[s] || {}
        _now[codeMap[s]] = Array.from(Array(10)).map((s, j) => {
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
    ctx.moveTo(data[0] * 20, 30)
    data.forEach((value, index) => {
      const x = data[index] * 22 + 11 - 20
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
const NumCode = ({
  dataKey,
  dataIndex,
  data,
  trendChartState,
  handleOpenChangeCode
}) => {
  const { showPolyline, showMissNumber } = trendChartState
  return (
    <StartFlex height="auto" flexDirection="column" width="auto">
      <Col flexDirection="column" bg="#f6f9fe" borderBottom="1px solid #e7eaf9">
        <CenterFlex height="auto" width="auto" onClick={handleOpenChangeCode}>
          <Text fontSize="12px">{dataKey}</Text>
          <IconFont
            className="icon-xl"
            style={{ fontSize: '6px' }}
            color={'#6476A0'}
            ml="4px"
          />
        </CenterFlex>
        <CenterFlex height="20px">
          {Array.from(Array(10)).map((s, i) => {
            return (
              <Text
                fontSize="12px"
                key={i}
                width="22px"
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
        height={`${60 * data.length}px`}
        flexDirection="column"
        width="221px"
        style={{ position: 'relative' }}
      >
        {showPolyline && (
          <CanvasLineChart
            data={data.map((s, i) => Number(s.preNumCodes[dataIndex]?.value))}
          />
        )}
        {data.map((item, index) => {
          return (
            <Col
              key={index}
              width="auto"
              height="auto"
              bg={index % 2 === 0 ? '#fff' : '#f6f9fe'}
              style={{
                height: '60px'
              }}
            >
              {item[dataKey]?.map((s, i) => {
                const active = s.active

                return (
                  <CenterFlex height="40px" key={i} width="22px">
                    {active ? (
                      <Num
                        content={String(s.code).padStart(2, '0')}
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

export default ({ publicState }) => {
  const { trendChartState, lotteryDrawData } = publicState
  const { trendField } = publicState?.data
  const {
    trendChartModel,
    trendChartModelList,
    handleChange,
    codeMap
  } = trendChartState
  const data = useMemo(
    () =>
      formatNumberCodeData({
        lotteryDrawData,
        trendChartModel,
        trendField,
        codeMap
      }),
    [lotteryDrawData, trendChartModel, trendField, codeMap]
  )
  const numCode = useMemo(
    () => trendChartState?.trendChartModel?.numCode || [0, 1, 2, 3, 4],
    [trendChartState.trendChartModel.numCode]
  )
  const [code, setCode] = useState(numCode[0] || 0)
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
              {numCode.map((s, i) => {
                const active = code === s
                return (
                  <CenterFlex
                    key={i}
                    height="30px"
                    color={active ? 'active' : '#000'}
                    fontSize="14px"
                    onClick={() => {
                      setCode(s)
                      handleCloseModal()
                    }}
                  >
                    {codeMap[s]}
                  </CenterFlex>
                )
              })}
            </StartFlex>
          )
        }
      })
    )
  }, [code, dispatch, handleCloseModal, numCode, codeMap])
  const categoryData = useMemo(
    () => trendChartModelList.filter(s => s.title !== '龙虎'),
    [trendChartModelList]
  )
  useEffect(() => {
    if (!categoryData?.find(s => s.title === trendChartModel.title)) {
      handleChange('trendChartModel', categoryData[0])
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoryData])
  return (
    <Layout>
      <div style={{ width: '100%' }}>
        <ScrollCategory
          data={categoryData}
          valueKey={'title'}
          current={trendChartModel}
          handleChange={r => {
            handleChange('trendChartModel', r)
            setCode(r?.numCode?.[0] || 0)
          }}
        />
      </div>
      <Flex height="auto" borderTop="1px solid #E7EAF9" alignItems="flex-start">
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
                style={{
                  height: '60px'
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
        <NumCode
          dataKey={codeMap[code]}
          dataIndex={code}
          data={data}
          trendChartState={trendChartState}
          handleOpenChangeCode={handleOpenChangeCode}
        />
      </Flex>
    </Layout>
  )
}
