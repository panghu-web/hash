import React, { useEffect, useMemo, useState } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { corlorMaps } from 'enum'
import useLotteryTrendData from 'hooks/useLotteryTrendData'
import TrendScrollCom from 'components/TrendScrollCom'
import { CenterFlex, BetweenFlex, StartFlex, Text, Img } from 'components/El'
import Title from './Title'

const Layout = styled.div`
  box-sizing: border-box;
  margin-top: 10px;
`

const NoAddress = () => {
  const { t } = useTranslation()
  return (
    <CenterFlex height="135px" flexDirection="column">
      <Img src={require('assets/bet/kong.svg')} width="20%" height="auto" />
      <Text color="#c4cede" fontSize="12px" mt="10px">
        {t('暂无数据，请输入查询开奖地址')}
      </Text>
    </CenterFlex>
  )
}
const NoData = () => {
  const { t } = useTranslation()
  return (
    <CenterFlex flexDirection="column" height="110px">
      <Img
        src={require('assets/agent/noData.png')}
        width="70px"
        height="auto"
      />
      <Text color="#aab7cf" fontSize="12px" mt="10px">
        {t('暂无数据')}
      </Text>
    </CenterFlex>
  )
}

const BlockTrend = ({ tab, ...props }) => {
  const { lotteryBlockData, pageState } = props
  const {
    trendData: data,
    total,
    newResult,
    setNewResult,
    updateCount
  } = lotteryBlockData
  const totalkeysData = Object.keys(total)
  const totalValuesData = Object.values(total)
  const flag = !totalValuesData.includes(NaN)
  const { t } = useTranslation()
  const previous = useMemo(() => lotteryBlockData.data[0], [
    lotteryBlockData.data
  ])
  const TrendScroll = useMemo(() => {
    return (
      <TrendScrollCom
        data={data}
        dataUpdateCount={updateCount}
        isBlock={true}
        previous={previous}
        pageState={pageState}
        newResult={newResult}
        setNewResult={setNewResult}
      />
    )
  }, [data, updateCount, previous, pageState, newResult, setNewResult])
  return (
    <div
      style={{
        background: '#fff',
        boxShadow: '0 0 12px 0 #cfdff0',
        boxSizing: 'border-box',
        padding: '0 10px',
        borderRadius: '8px'
      }}
    >
      <BetweenFlex height="40px" mb="6px" borderBottom="1px solid #e7ebf9">
        <StartFlex width="auto">
          <Title title={t('开奖走势')} />
          {flag && (
            <BetweenFlex width={totalkeysData.length * 50 + 'px'} ml="10px">
              {totalkeysData.map((s, i) => (
                <StartFlex key={i}>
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
                  <Text
                    color="#575e71"
                    fontSize="12px"
                    fontWeight="bold"
                    ml="1"
                  >
                    {total[s]}
                  </Text>
                </StartFlex>
              ))}
            </BetweenFlex>
          )}
        </StartFlex>
        <StartFlex width="auto" height="28px" style={{ cursor: 'pointer' }}>
          {tab}
        </StartFlex>
      </BetweenFlex>
      <div
        style={{
          boxSizing: 'border-box',
          padding: '10px 0'
        }}
      >
        {data.length === 0 ? (
          <CenterFlex flexDirection="column">
            <Img
              src={require('assets/agent/noData.png')}
              width="70px"
              height="auto"
            />
            <Text color="#aab7cf" fontSize="12px" mt="10px">
              暂无数据
            </Text>
          </CenterFlex>
        ) : (
          TrendScroll
        )}
      </div>
    </div>
  )
}
const MyTrend = ({ tab, ...props }) => {
  const { pageState, realTimeData, leave, address } = props
  const { updateCount, newResult, setNewResult } = realTimeData
  const {
    data,
    total,
    dataUpdateCount,
    setVisible,
    setDetail
  } = useLotteryTrendData({
    address,
    leave,
    updateCount,
    pageState,
    setNewResult
  })
  const totalkeysData = Object.keys(total)
  const totalValuesData = Object.values(total)
  const flag = !totalValuesData.includes(NaN)
  const { t } = useTranslation()
  const TrendScroll = useMemo(() => {
    return (
      <TrendScrollCom
        data={data}
        handleClick={s => {
          setDetail(s)
          setVisible(true)
        }}
        dataUpdateCount={dataUpdateCount}
        newResult={newResult}
        setNewResult={setNewResult}
        pageState={pageState}
      />
    )
  }, [
    data,
    setDetail,
    setVisible,
    dataUpdateCount,
    newResult,
    setNewResult,
    pageState
  ])
  return (
    <div
      style={{
        background: '#fff',
        boxShadow: '0 0 12px 0 #cfdff0',
        boxSizing: 'border-box',
        padding: '0 10px',
        borderRadius: '8px'
      }}
    >
      <BetweenFlex height="40px" mb="6px" borderBottom="1px solid #e7ebf9">
        <StartFlex width="auto">
          <Title title={t('开奖走势')} />
          {flag && (
            <BetweenFlex width={totalkeysData.length * 50 + 'px'} ml="10px">
              {totalkeysData.map((s, i) => (
                <StartFlex key={i}>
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
                  <Text color="active" fontSize="12px" fontWeight="bold" ml="1">
                    {total[s]}
                  </Text>
                </StartFlex>
              ))}
            </BetweenFlex>
          )}
        </StartFlex>
        <StartFlex width="auto" height="28px" style={{ cursor: 'pointer' }}>
          {tab}
        </StartFlex>
      </BetweenFlex>
      <div
        style={{
          boxSizing: 'border-box',
          padding: '10px 0'
        }}
      >
        {address !== '' ? (
          data.length === 0 ? (
            <NoData />
          ) : (
            TrendScroll
          )
        ) : (
          <NoAddress />
        )}
      </div>
    </div>
  )
}
const tabData = [
  {
    label: '区块走势',
    Component: BlockTrend
  },
  {
    label: '我的走势',
    Component: MyTrend
  }
]
const TrendTab = ({ tabIndex, setTabIndex }) => {
  const { t } = useTranslation()
  return (
    <StartFlex width="auto">
      {tabData.map((s, i) => {
        const active = i === tabIndex
        return (
          <CenterFlex
            key={i}
            width="60px"
            borderRadius="8px"
            bg={active ? 'active' : 'transparent'}
            color={active ? '#fff' : '#6476a0'}
            fontSize="12px"
            mr="5px"
            onClick={() => {
              setTabIndex(i)
            }}
          >
            {t(s.label)}
          </CenterFlex>
        )
      })}
    </StartFlex>
  )
}
const Trend = props => {
  const { lotteryBlockData, realTimeData } = props
  const [tabIndex, setTabIndex] = useState(0)
  const { setNewResult } = realTimeData
  const tabItem = useMemo(() => tabData[tabIndex] || {}, [tabIndex])
  const Component = useMemo(() => {
    const Com = tabItem.Component || null
    return (
      <Com
        {...props}
        tab={<TrendTab tabIndex={tabIndex} setTabIndex={setTabIndex} />}
      />
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tabItem, tabIndex, props])
  useEffect(() => {
    setNewResult(false)
    lotteryBlockData.setNewResult(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tabIndex])

  return <Layout>{Component}</Layout>
}
export default Trend
