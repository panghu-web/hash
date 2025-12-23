import React, { useMemo, Fragment } from 'react'
import {
  AroundFlex,
  BetweenFlex,
  CenterFlex,
  StartFlex,
  Text,
  ColumnFlex,
  Img
} from 'components/El'
import { GameBlockLayout } from '../components/GameLayoutCom'
import GameBlock from '../components/GameBlock'
import PageTab from '../components/PageTab'
import { getNumCodeList, verifyBlockHash } from 'utils/utils'
import Num from '../components/Num'
import LHCNum from '../components/LiuHeCai/LHCNum'

const bollStyle = {
  width: '24px',
  height: '24px',
  fontSize: '14px',
  marginLeft: '5px'
}

const DefaultNumCodeList = ({ NumCodeList }) => {
  return (
    <CenterFlex width="auto">
      {NumCodeList.map((s, i) => (
        <Fragment key={i}>
          <Num content={s.value} active={s.active} key={i} style={bollStyle} />
        </Fragment>
      ))}
    </CenterFlex>
  )
}

const PK10NumCodeList = ({ NumCodeList }) => {
  return (
    <CenterFlex width="auto">
      {NumCodeList.map((s, i) => (
        <Fragment key={i}>
          <Img
            src={require(`assets/hashLottery/b${s.value}.svg`)}
            width="16px"
            height="16px"
            ml="2px"
          />
        </Fragment>
      ))}
    </CenterFlex>
  )
}

const LHCNumCodeList = ({ NumCodeList }) => {
  const extraNum = NumCodeList.slice(-1)?.[0]
  return (
    <AroundFlex flex="1" height="auto" minHeight="64px" padding="5px 0">
      {NumCodeList?.slice(0, 6).map((s, i) => (
        <LHCNum
          content={s.value}
          key={i}
          showZodiac={true}
          style={{
            width: '22px',
            height: '22px',
            fontSize: '12px'
          }}
        />
      ))}
      <CenterFlex width="auto" color="#6476a0" fontSize="14px" mt="-20px">
        +
      </CenterFlex>
      <LHCNum
        content={extraNum?.value}
        showZodiac={true}
        isExtraNum={true}
        style={{
          width: '22px',
          height: '22px',
          fontSize: '12px'
        }}
      />
    </AroundFlex>
  )
}

const NumCodeListMap = {
  PK10: PK10NumCodeList,
  六合彩: LHCNumCodeList
}

export default ({ publicState }) => {
  const { trendChartState, lotteryDrawData, game } = publicState
  const trendField = publicState?.data?.trendField
  const group_rule = publicState.data?.group_rule
  const chain = publicState?.data?.chain
  const { limitList, limit, handleChange } = trendChartState
  const List = useMemo(
    () => (
      <ColumnFlex padding="0 5px">
        {lotteryDrawData?.map((item, index) => {
          const NumCodeList = getNumCodeList({
            trendField,
            block: item,
            game
          })
          const Com = NumCodeListMap[group_rule] || DefaultNumCodeList
          return (
            <BetweenFlex
              key={index}
              height="auto"
              borderBottom={`1px solid ${
                index < lotteryDrawData?.length - 1 ? '#E7EAF9' : 'transparent'
              }`}
              style={{ gap: '10px' }}
            >
              <AroundFlex
                flexDirection="column"
                width="auto"
                height="auto"
                style={{ alignItems: 'flex-start' }}
                onClick={() => {
                  verifyBlockHash(item.block_num, { chain })
                }}
              >
                <Text color="#6476A0" fontSize="12px">
                  {item.periods?.slice?.(-10)}
                </Text>
                <Text color="#6476A0" fontSize="12px">
                  区块：
                  <Text
                    color="active"
                    fontSize="12px"
                    style={{ textDecoration: 'underline' }}
                  >
                    {item.block_num}
                  </Text>
                </Text>
              </AroundFlex>
              <Com NumCodeList={NumCodeList} />
            </BetweenFlex>
          )
        })}
      </ColumnFlex>
    ),
    [lotteryDrawData, game, trendField, group_rule, chain]
  )
  return (
    <>
      <PageTab publicState={publicState} />
      <StartFlex
        padding="5px 5px"
        flexDirection="column"
        height="auto"
        mt="10px"
      >
        <GameBlockLayout style={{ padding: 0 }}>
          <GameBlock publicState={publicState} />
        </GameBlockLayout>
        <GameBlockLayout style={{ padding: 0 }}>
          <AroundFlex height="40px" borderBottom={`1px solid #E7EAF9`}>
            {limitList.map((s, i) => {
              return (
                <CenterFlex
                  key={i}
                  width="auto"
                  color={limit === s ? 'active' : '#6476A0'}
                  fontSize="14px"
                  onClick={() => {
                    handleChange('limit', s)
                  }}
                >
                  近{s}期
                </CenterFlex>
              )
            })}
          </AroundFlex>
          {List}
        </GameBlockLayout>
      </StartFlex>
    </>
  )
}
