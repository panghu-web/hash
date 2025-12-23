import React, { useEffect, useMemo } from 'react'
import styled from 'styled-components'
import { Flex, Text, CenterFlex, StartFlex } from 'components/El'
import Num from '../../components/Num'
import { getNumCodeList } from 'utils/utils'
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
const bollStyle = {
  width: '20px',
  height: '20px',
  fontSize: '12px'
}
const badgeStyle = {
  width: '10px',
  height: '10px',
  fontSize: '8px',
  borderRadius: '5px',
  lineHeight: '10px',
  right: '-4px',
  top: '-4px'
}
const formatNumberCodeData = ({
  lotteryDrawData,
  trendChartModel,
  trendField
}) => {
  const { numCode = [] } = trendChartModel
  return lotteryDrawData?.map((item, index) => {
    const preNumCodes = getNumCodeList({
      trendField,
      block: item,
      defaultFameNumCode: numCode
    })
    const activePreNumCodes = preNumCodes
      .filter(s => s.active)
      .map(s => Number(s.value))
    return {
      origin: item,
      preNumCodes,
      activePreNumCodes,
      codeList: Array.from(Array(11)).map((s, i) => ({
        code: i + 1,
        count: activePreNumCodes.filter(o => o === i + 1).length
      }))
    }
  })
}

export default ({ publicState }) => {
  const { trendChartState, lotteryDrawData } = publicState
  const trendField = publicState?.data?.trendField
  const {
    trendChartModel,
    trendChartModelList,
    showMissNumber,
    handleChange
  } = trendChartState

  const data = useMemo(
    () =>
      formatNumberCodeData({ lotteryDrawData, trendChartModel, trendField }),
    [lotteryDrawData, trendChartModel, trendField]
  )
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
          }}
        />
      </div>
      <Flex height="auto" borderTop="1px solid #E7EAF9" alignItems="flex-start">
        <StartFlex height="auto" flexDirection="column" flex="1">
          <Col bg="#f6f9fe" borderBottom="1px solid #e7eaf9">
            期数
          </Col>
          {data.map((s, i) => {
            return (
              <Col
                key={i}
                flexDirection="column"
                bg={i % 2 === 0 ? '#fff' : '#f6f9fe'}
              >
                <Text fontSize="12px">{s.origin?.periods?.slice?.(-10)}</Text>
              </Col>
            )
          })}
        </StartFlex>
        <StartFlex height="auto" flexDirection="column" width="auto">
          <Col
            flexDirection="column"
            bg="#f6f9fe"
            borderBottom="1px solid #e7eaf9"
          >
            <CenterFlex>
              {Array.from(Array(11)).map((s, i) => {
                return (
                  <Text
                    fontSize="12px"
                    key={i}
                    width="24px"
                    lineHeight="24px"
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
            width="240px"
            style={{ position: 'relative' }}
          >
            {data.map((item, index) => {
              return (
                <Col
                  key={index}
                  width="auto"
                  height="auto"
                  bg={index % 2 === 0 ? '#fff' : '#f6f9fe'}
                >
                  {item?.codeList?.map((s, i) => {
                    const active = s.count > 0
                    return (
                      <CenterFlex height="40px" key={i} width="24px">
                        {active ? (
                          <Num
                            content={String(s.code).padStart(2, '0')}
                            active={true}
                            badge={
                              s.count > 1
                                ? {
                                    value: s.count,
                                    isMax: false,
                                    isMin: false,
                                    isTotal: true
                                  }
                                : null
                            }
                            style={bollStyle}
                            badgeStyle={badgeStyle}
                          />
                        ) : (
                          <Text
                            fontSize="12px"
                            lineHeight="40px"
                            textAlign="center"
                          >
                            {showMissNumber
                              ? String(s.code).padStart(2, '0')
                              : ''}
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
      </Flex>
    </Layout>
  )
}
