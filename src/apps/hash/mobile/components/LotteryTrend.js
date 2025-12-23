import React, { useEffect } from 'react'
import CenterFlex, { BetweenFlex, StartFlex } from './Flex'
import { CommonSpan } from './Text'
import GameResultDetails from './GameResultDetails'
import TrendScroll from 'components/TrendScroll'
import { corlorMaps } from 'enum'
import useLotteryTrendData from 'hooks/useLotteryTrendData'
import FillImg from './Img'
import { useTranslation } from 'react-i18next'

//我的开奖走势模版
const LotteryTrendTemplate = ({ tab, ...props }) => {
  const {
    pageState,
    updateCount,
    leave,
    address,
    newResult,
    setNewResult
  } = props
  const {
    data,
    total,
    dataUpdateCount,
    visible,
    setVisible,
    detail,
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
  return (
    <>
      <BetweenFlex mb="2" height="30px">
        {tab}
        {flag && (
          <BetweenFlex width={totalkeysData.length * 60 + 'px'}>
            {totalkeysData.map((s, i) => (
              <StartFlex key={i}>
                <CenterFlex
                  color="white"
                  fontSize="12px"
                  width="22px"
                  height="22px"
                  borderRadius="50%"
                  bg={corlorMaps[s]}
                >
                  {s}
                </CenterFlex>
                <CommonSpan
                  color="active"
                  fontSize="16px"
                  fontWeight="bold"
                  ml="1"
                >
                  {total[s]}
                </CommonSpan>
              </StartFlex>
            ))}
          </BetweenFlex>
        )}
      </BetweenFlex>
      {address !== '' ? (
        <TrendScroll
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
      ) : (
        <CenterFlex height="145px" flexDirection="column">
          <FillImg
            src={require('assets/bet/kong.svg')}
            width="20%"
            height="auto"
          />
          <CommonSpan color="#c4cede" fontSize="12px" mt="10px">
            {t('暂无数据，请输入查询开奖地址')}
          </CommonSpan>
        </CenterFlex>
      )}
      <GameResultDetails
        game_name={pageState.game_name}
        visible={visible}
        hideMaskClick={() => setVisible(false)}
        hideClick={() => setVisible(false)}
        detail={detail}
      />
    </>
  )
}

//区块开奖走势模版
const BlockLotteryTrendTemplate = ({ tab, ...props }) => {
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
  return (
    <>
      <BetweenFlex mb="2" height="30px">
        {tab}
        {flag && (
          <BetweenFlex width={totalkeysData.length * 60 + 'px'}>
            {totalkeysData.map((s, i) => (
              <StartFlex key={i}>
                <CenterFlex
                  color="white"
                  fontSize="12px"
                  width="22px"
                  height="22px"
                  borderRadius="50%"
                  bg={corlorMaps[s]}
                >
                  {s}
                </CenterFlex>
                <CommonSpan
                  color="active"
                  fontSize="16px"
                  fontWeight="bold"
                  ml="1"
                >
                  {total[s]}
                </CommonSpan>
              </StartFlex>
            ))}
          </BetweenFlex>
        )}
      </BetweenFlex>
      <TrendScroll
        data={data}
        dataUpdateCount={updateCount}
        isLottery={true}
        previous={lotteryBlockData.data[0]}
        pageState={pageState}
        newResult={newResult}
        setNewResult={setNewResult}
      />
    </>
  )
}

const includesBlock = ['yfcwsds']

const MAP = {
  BlockLotteryTrendTemplate,
  LotteryTrendTemplate
}

const LotteryTrend = props => {
  const {
    pageState,
    setNewResult,
    lotteryBlockData,
    tabIndex,
    setTabIndex
  } = props
  const { type } = pageState
  const isLottery = includesBlock.includes(type)
  const tabData = [
    {
      label: isLottery ? '我的走势' : '开奖走势',
      value: 'LotteryTrendTemplate'
    }
  ]
  if (isLottery) {
    tabData.unshift({
      label: '区块走势',
      value: 'BlockLotteryTrendTemplate'
    })
  }
  const tabItem = tabData[tabIndex] || {}
  const Component = MAP[tabItem.value] || null
  useEffect(() => {
    setTabIndex(0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLottery])
  useEffect(() => {
    setNewResult(false)
    lotteryBlockData.setNewResult(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tabIndex])
  return (
    Component && (
      <Component
        tab={
          <StartFlex width="auto">
            {tabData.map((s, i) => {
              const active = i === tabIndex
              return (
                <CenterFlex
                  key={i}
                  width="60px"
                  borderRadius="8px"
                  bg={active ? 'active' : 'transparent'}
                  color={active ? '#fff' : '#333'}
                  fontSize="12px"
                  mr="5px"
                  onClick={() => {
                    setTabIndex(i)
                  }}
                >
                  {s.label}
                </CenterFlex>
              )
            })}
          </StartFlex>
        }
        {...props}
      />
    )
  )
}
export default LotteryTrend
