import React, { useMemo } from 'react'
import styled from 'styled-components'
import { corlorMaps } from 'enum'
import TrendScrollCom from 'components/TrendScrollCom'
import { CenterFlex, StartFlex, Text, ColumnFlex, Grid } from 'components/El'
import TrendTypeTab from 'components/sub/TrendTypeTab'
import { RoadPatternAnalyzer } from 'components/RoadPatternAnalyzer'
import { useSelector } from 'react-redux'
import { NoData } from 'components/Filter'
import { trendTypeTabData } from 'slices/panel'
const Layout = styled.div`
  border-radius: 8px;
  overflow: hidden;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
`

const TrendContent = ({ tab, trendTypeTab, isShowTitle, ...props }) => {
  const { lotteryBlockData, pageState } = props
  const {
    trendData: allTrendData,
    total,
    newResult,
    setNewResult,
    updateCount
  } = lotteryBlockData
  const { fusionTab } = useSelector(state => state.panel)
  const trendData = allTrendData[fusionTab] || []
  const current = trendTypeTabData.find(item => item.field === fusionTab)
  const totalkeysData = current ? current.children : []

  const TrendScroll = useMemo(
    () => (
      <TrendScrollCom
        data={trendData}
        dataUpdateCount={updateCount}
        pageState={pageState}
        newResult={newResult}
        setNewResult={setNewResult}
        tableStyle={true}
      />
    ),
    [trendData, updateCount, pageState, newResult, setNewResult]
  )
  return (
    <>
      <ColumnFlex height="auto" mb="6px" style={{ gap: '6px' }}>
        <CenterFlex>{tab}</CenterFlex>
        <Grid
          style={{
            width: '100%',
            gridTemplateColumns: '1fr auto 1fr', // 左 1fr / 中 auto / 右 1fr
            alignItems: 'center',
            gap: '5px'
          }}
        >
          {/* 左侧：trendTypeTab 或占位 */}
          <StartFlex style={{ justifySelf: 'start' }}>
            {trendTypeTab || <div style={{ width: '100%' }} />}
          </StartFlex>

          {/* 中间：总数信息居中 */}
          <CenterFlex style={{ gap: '5px', justifySelf: 'center' }}>
            {totalkeysData.map((s, i) => (
              <StartFlex width="auto" key={i}>
                <CenterFlex
                  color="white"
                  fontSize="11px"
                  width="18px"
                  height="18px"
                  borderRadius="50%"
                  bg={corlorMaps[s]}
                >
                  {s}
                </CenterFlex>
                <Text color="#575e71" fontSize="12px" fontWeight="bold" ml="1">
                  {total[s]}
                </Text>
              </StartFlex>
            ))}
          </CenterFlex>

          {/* 右侧：RoadPatternAnalyzer 靠右 */}
          <div style={{ justifySelf: 'end' }}>
            <RoadPatternAnalyzer data={trendData} />
          </div>
        </Grid>
      </ColumnFlex>
      <div
        style={{
          padding: '10px',
          boxSizing: 'border-box',
          borderRadius: '8px',
          overflow: 'hidden',
          width: '100%'
        }}
      >
        {trendData.length === 0 ? <NoData /> : TrendScroll}
      </div>
    </>
  )
}

const Trend = props => {
  const { pageState, manualBetState, isShowTypeTab = true } = props

  const Component = useMemo(() => {
    return (
      <TrendContent
        {...props}
        pageState={{
          ...pageState
          // 传递当前选择的走势字段
        }}
        trendTypeTab={
          isShowTypeTab ? (
            <TrendTypeTab
              pageState={pageState}
              manualBetState={manualBetState}
            />
          ) : null
        }
      />
    )
  }, [props, pageState, isShowTypeTab, manualBetState])

  return <Layout>{Component}</Layout>
}
export default Trend
