import React, { useMemo } from 'react'
import styled from 'styled-components'
import { Radio } from 'antd'
import { BetweenFlex, StartFlex, Text, CenterFlex } from 'components/El'
import { GameBlockLayout } from '../components/GameLayoutCom'
import NumberCode from './stencils/NumberCode'
import DragonAndTiger from './stencils/DragonAndTiger'
import SyxwNumberCode from './stencils/SyxwNumberCode'
import PK10NumberCode from './stencils/PK10NumberCode'
import PK10DragonAndTiger from './stencils/PK10DragonAndTiger'
import KSNumberCode from './stencils/KSNumberCode'
import LHCTrendChart from './stencils/LHCTrendChart'

const Refresh = styled.img`
  width: 20px;
  height: 20px;
  ${p => p.refresh && `animation: rot_test 1s linear infinite;`}
  @keyframes rot_test {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
`

const stencilsMap = {
  NumberCode,
  DragonAndTiger,
  SyxwNumberCode,
  PK10NumberCode,
  PK10DragonAndTiger,
  KSNumberCode,
  LHCTrendChart
}

export default ({ publicState }) => {
  const { trendChartState, lotteryDrawData, game } = publicState
  const trendField = publicState?.data?.trendField
  const group_rule = publicState?.data?.group_rule
  const chain = publicState?.data?.chain
  const {
    trendChartModel,
    trendChartModelList,
    limit,
    limitList,
    showPolyline,
    showMissNumber,
    handleChange
  } = trendChartState
  const Tpl = stencilsMap[trendChartModel.stencil]
  const Com = useMemo(
    () => (
      <Tpl
        lotteryDrawData={lotteryDrawData}
        trendChartState={trendChartState}
        trendField={trendField}
        game={game}
        chain={chain}
      />
    ),
    [lotteryDrawData, trendChartState, trendField, game, chain]
  )
  const showControl = !['六合彩'].includes(group_rule)
  return (
    <GameBlockLayout style={{ marginTop: '10px', padding: '10px' }}>
      {showControl && (
        <StartFlex height="40px" borderBottom="1px solid #E7EBF9">
          {trendChartModelList.map((s, i) => {
            const active = s.title === trendChartModel.title
            return (
              <CenterFlex
                width="60px"
                key={i}
                color={active ? 'active' : '#575e71'}
                fontSize="14px"
                mr="25px"
                style={{
                  cursor: 'pointer'
                }}
                onClick={() => {
                  handleChange('trendChartModel', s)
                }}
              >
                {s.title}
              </CenterFlex>
            )
          })}
        </StartFlex>
      )}

      <BetweenFlex height="44px">
        <StartFlex width="auto">
          <CenterFlex width="60px" color={'#575e71'} fontSize="14px">
            期数
          </CenterFlex>
          <BetweenFlex
            height="30px"
            width="auto"
            borderRadius="4px"
            border={`1px solid #4080FF`}
            mr="25px"
          >
            {limitList.map((s, i) => {
              const active = s === limit
              return (
                <CenterFlex
                  key={i}
                  fontSize="12px"
                  width="80px"
                  bg={active ? 'active' : 'transparent'}
                  color={active ? '#fff' : 'active'}
                  borderRight={`1px solid ${
                    i < limitList.length - 1 ? '#4080FF' : 'transparent'
                  }`}
                  style={{
                    cursor: 'pointer'
                  }}
                  onClick={() => {
                    handleChange('limit', s)
                  }}
                >
                  近{s}期
                </CenterFlex>
              )
            })}
          </BetweenFlex>
          {showControl && (
            <>
              <Radio
                checked={showPolyline}
                onClick={() => {
                  handleChange('showPolyline', !showPolyline)
                }}
              >
                <Text
                  color={showPolyline ? 'active' : '#575e71'}
                  fontSize="14px"
                >
                  显示折线
                </Text>
              </Radio>
              <Radio
                checked={showMissNumber}
                onClick={() => {
                  handleChange('showMissNumber', !showMissNumber)
                }}
              >
                <Text
                  color={showMissNumber ? 'active' : '#575e71'}
                  fontSize="14px"
                >
                  遗漏号
                </Text>
              </Radio>
            </>
          )}
        </StartFlex>
        <CenterFlex width="40px">
          <Refresh
            src={require('assets/icons/sx.png')}
            alt=""
            refresh={false}
          />
        </CenterFlex>
      </BetweenFlex>
      {Com}
    </GameBlockLayout>
  )
}
