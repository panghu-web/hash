import React from 'react'
import {
  BetweenFlex,
  StartFlex,
  CenterFlex,
  Grid,
  Text,
  Img
} from 'components/El'
import LHCNum from './LHCNum'
import { Toast } from 'antd-mobile'
import { TIAN_XIAO, DI_XIAO, JIA_QIN, YE_SHOU } from 'enum/MarkSix'

const IMAGES = {
  select: require('assets/hashLottery/position.png'),
  selected: require('assets/hashLottery/position_active.png')
}

function arraysEqualUnordered(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b)) return false
  if (a.length !== b.length) return false
  const countMap = new Map()
  for (const el of a) {
    const key = String(el)
    countMap.set(key, (countMap.get(key) || 0) + 1)
  }
  for (const el of b) {
    const key = String(el)
    if (!countMap.has(key)) return false
    countMap.set(key, countMap.get(key) - 1)
    if (countMap.get(key) < 0) return false
  }
  return true
}

const shengXiaoGroupList = [
  {
    label: '天肖',
    value: TIAN_XIAO
  },
  {
    label: '地肖',
    value: DI_XIAO
  },
  {
    label: '家禽',
    value: JIA_QIN
  },
  {
    label: '野兽',
    value: YE_SHOU
  }
]

const GroupItem = ({ active, item, handleClick }) => {
  return (
    <StartFlex width="auto" onClick={handleClick} style={{ cursor: 'pointer' }}>
      <Img
        src={active ? IMAGES.selected : IMAGES.select}
        width="14px"
        height="auto"
        mr="5px"
      />
      <Text fontSize="14px" color="#575e71">
        {item.label}
      </Text>
    </StartFlex>
  )
}

const LHCConfrontationNumbersItem = ({
  active = false,
  isTractorHead = false,
  team = '',
  nums = []
}) => {
  return (
    <BetweenFlex
      height="40px"
      borderRadius="8px"
      bg={isTractorHead ? 'active' : active ? '#7aa2eb' : '#f6f9fe'}
      padding="0 10px"
    >
      <StartFlex flex="1" style={{ gap: '8px' }}>
        <Text
          color={active ? '#fff' : '#575e71'}
          fontSize="16px"
          fontWeight="600"
        >
          {team}
        </Text>
        {nums.map((s, i) => {
          return (
            <LHCNum
              key={i}
              active={active}
              content={s}
              style={{
                width: '28px',
                height: '28px',
                fontSize: '14px'
              }}
            />
          )
        })}
      </StartFlex>
      <StartFlex width="auto">
        <CenterFlex
          width="16px"
          height="16px"
          bg={'#fff'}
          border={`1px solid #C5CEE0`}
          borderRadius="4px"
        >
          {active && (
            <Img
              src={require('assets/hashLottery/gou.png')}
              width="10px"
              height="auto"
            />
          )}
        </CenterFlex>
      </StartFlex>
    </BetweenFlex>
  )
}

export default ({
  item,
  privateState,
  publicState,
  sectionIndex,
  span = 10,
  maxNumbers = null,
  extra = null,
  showShengXiaoGroup = false,
  isSingle = false,
  style = {},
  ...props
}) => {
  const {
    betList,
    tractorHead,
    handleSelect,
    handleSingleSelect,
    handleSelectGroup
  } = privateState
  const betSection = betList[sectionIndex]
  const _handleSelect = isSingle ? handleSingleSelect : handleSelect
  return (
    <>
      {extra}
      {showShengXiaoGroup && (
        <BetweenFlex height="20px" padding="0 20px">
          <StartFlex width="auto" />
          <StartFlex width="auto" style={{ gap: '10px' }}>
            {shengXiaoGroupList.map((s, i) => {
              const _active = arraysEqualUnordered(betSection, s.value)
              return (
                <GroupItem
                  item={s}
                  key={i}
                  active={_active}
                  handleClick={e => {
                    handleSelectGroup(sectionIndex, s.value)
                  }}
                />
              )
            })}
          </StartFlex>
        </BetweenFlex>
      )}
      <Grid
        gridTemplateColumns={`repeat(${span}, 1fr)`}
        gridGap="10px"
        style={style}
        {...props}
      >
        {item.list.map((s, i) => {
          const active = betSection.includes(s.value)
          const isTractorHead = tractorHead.includes(s.value)
          return (
            <CenterFlex
              key={i}
              style={{ cursor: 'pointer' }}
              onClick={() => {
                if (!active && maxNumbers && betSection.length >= maxNumbers) {
                  Toast.fail(
                    `${publicState?.game?.full_name}玩法只能投注${maxNumbers}组号码`,
                    2
                  )
                  return
                }
                _handleSelect(sectionIndex, s.value)
              }}
            >
              <LHCConfrontationNumbersItem
                active={active}
                isTractorHead={isTractorHead}
                {...s.extra}
                item={s}
              />
            </CenterFlex>
          )
        })}
      </Grid>
    </>
  )
}
