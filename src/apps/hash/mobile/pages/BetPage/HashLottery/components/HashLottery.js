import React, { useEffect, useMemo, useState, useRef } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { corlorMaps } from 'enum'
import TrendScrollCom from 'components/TrendScrollCom'
import { CenterFlex, BetweenFlex, StartFlex, Text, Img } from 'components/El'
import Title from '../../components/Title'
import useSelfLotteryTrendData from 'hooks/useSelfLotteryTrendData'
import { getBlockLotteryTrendData, formatTrendValueMap } from 'utils'

const Layout = styled.div`
  border-radius: 8px;
  overflow: hidden;
  box-sizing: border-box;
  margin-top: 10px;
  width: 100%;
`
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
const tabData = [
  {
    label: '区块走势',
    Component: ({ tab, ...props }) => {
      const {
        publicState,
        newResult,
        setNewResult,
        ruleTypeName,
        formatTrendField
      } = props
      const { updateCount } = publicState
      const formatTrendValue = formatTrendValueMap[ruleTypeName]
      const [data, total] = getBlockLotteryTrendData(
        formatTrendValue(
          publicState.lotteryDrawData,
          publicState.game,
          publicState?.data?.trendField,
          publicState.data
        ),
        ruleTypeName,
        formatTrendField
      )

      const totalkeysData = Object.keys(total)
      const totalValuesData = Object.values(total)
      const flag = !totalValuesData.includes(NaN)
      const { t } = useTranslation()
      return (
        <>
          <BetweenFlex height="28px" mb="6px">
            <Title title={t('开奖走势')} />
            {flag && (
              <BetweenFlex width={totalkeysData.length * 50 + 'px'}>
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
            {tab}
          </BetweenFlex>
          <div
            style={{
              padding: '10px',
              background: '#fff',
              boxShadow: '0 0 12px 0 #cfdff0',
              boxSizing: 'border-box',
              borderRadius: '8px'
            }}
          >
            {data.length === 0 ? (
              <NoData />
            ) : (
              <TrendScrollCom
                data={data}
                dataUpdateCount={updateCount}
                pageState={publicState.data}
                newResult={newResult}
                setNewResult={setNewResult}
                rowWidth="6.381vw"
              />
            )}
          </div>
        </>
      )
    }
  },
  {
    label: '我的走势',
    Component: ({ tab, ...props }) => {
      const { t } = useTranslation()
      const {
        publicState,
        newResult,
        setNewResult,
        ruleTypeName,
        formatTrendField,
        trendValueField
      } = props
      const { updateCount } = publicState
      const { data = [], total = {} } = useSelfLotteryTrendData({
        publicState,
        setNewResult,
        ruleTypeName,
        formatTrendField,
        trendValueField
      })
      const totalkeysData = Object.keys(total)
      const totalValuesData = Object.values(total)
      const flag = !totalValuesData.includes(NaN)
      return (
        <>
          <BetweenFlex height="28px" mb="6px">
            <Title title={t('开奖走势')} />
            {flag && (
              <BetweenFlex width={totalkeysData.length * 50 + 'px'}>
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
            {tab}
          </BetweenFlex>
          <div
            style={{
              padding: '10px',
              background: '#fff',
              boxShadow: '0 0 12px 0 #cfdff0',
              boxSizing: 'border-box',
              borderRadius: '8px'
            }}
          >
            {data.length === 0 ? (
              <NoData />
            ) : (
              <TrendScrollCom
                data={data}
                dataUpdateCount={updateCount}
                pageState={publicState.data}
                newResult={newResult}
                setNewResult={setNewResult}
                rowWidth="6.381vw"
              />
            )}
          </div>
        </>
      )
    }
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
const HashLottery = props => {
  const [tabIndex, setTabIndex] = useState(0)
  const tabItem = tabData[tabIndex] || {}
  const [newResult, setNewResult] = useState(false)
  const updateCountRef = useRef(props.publicState.updateCount)
  const Component = useMemo(() => {
    const Com = tabItem.Component || null
    return (
      <Com
        {...props}
        newResult={newResult}
        setNewResult={setNewResult}
        tab={<TrendTab tabIndex={tabIndex} setTabIndex={setTabIndex} />}
      />
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tabItem, tabIndex, props, newResult])
  //区块走势 监听新消息 最后一条闪烁
  useEffect(() => {
    if (
      props.publicState.updateCount - updateCountRef.current === 1 &&
      tabIndex === 0
    ) {
      setNewResult(true)
    }
    updateCountRef.current = props.publicState.updateCount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.publicState.updateCount])

  useEffect(() => {
    setNewResult(false)
  }, [tabIndex])

  return <Layout>{Component}</Layout>
}
export default HashLottery
