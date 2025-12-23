import React, { useEffect, useMemo, useState } from 'react'
import styled from 'styled-components'
import {
  CenterFlex,
  StartFlex,
  BetweenFlex,
  Img,
  Text,
  Flex
} from 'components/El'
import { CURRENCY_UNIT } from 'enum'
import { useTranslation } from 'react-i18next'
import { DatePicker } from 'antd-mobile'
import useScrollList from 'hooks/useScrollList'
import Dropdown from 'components/Dropdown'
import CurrencyIcon from './CurrencyIcon'
import IconFont from 'components/IconFont2'
import { dayjsWithTZ } from 'utils/timezone'
import { useSelector } from 'react-redux'

export const fmt = 'YYYY-MM-DD'

export const tomorrow = dayjsWithTZ()
  .subtract(-1, 'days')
  .toDate()

//币种
export const currencyDefaultList = [
  { name: '全部币种', label: '全部', value: null },
  ...Object.keys(CURRENCY_UNIT).map(s => ({
    label: CURRENCY_UNIT[s],
    value: s,
    name: CURRENCY_UNIT[s]
  }))
]

//h5 quick time list
export const toDayAndTomorrowTimeList = [
  {
    label: '今天',
    value: `${dayjsWithTZ()
      .subtract(0, 'days')
      .format(fmt)}~${dayjsWithTZ()
      .subtract(-1, 'days')
      .format(fmt)}`
  },
  {
    label: '昨天',
    value: `${dayjsWithTZ()
      .subtract(1, 'days')
      .format(fmt)}~${dayjsWithTZ()
      .subtract(0, 'days')
      .format(fmt)}`
  }
]

//时间
export const timeList = [
  ...toDayAndTomorrowTimeList,
  {
    label: '3天',
    value: `${dayjsWithTZ()
      .subtract(2, 'days')
      .format(fmt)}~${dayjsWithTZ()
      .subtract(-1, 'days')
      .format(fmt)}`
  },
  {
    label: '7天',
    value: `${dayjsWithTZ()
      .subtract(6, 'days')
      .format(fmt)}~${dayjsWithTZ()
      .subtract(-1, 'days')
      .format(fmt)}`
  }
]

export const teamViewTimeList = [
  ...toDayAndTomorrowTimeList,
  {
    label: '3天',
    value: `${dayjsWithTZ()
      .subtract(2, 'days')
      .format(fmt)}~${dayjsWithTZ()
      .subtract(-1, 'days')
      .format(fmt)}`
  },
  {
    label: '5天',
    value: `${dayjsWithTZ()
      .subtract(4, 'days')
      .format(fmt)}~${dayjsWithTZ()
      .subtract(-1, 'days')
      .format(fmt)}`
  }
]
//时间
export const desktopTimeOptions = [
  ...toDayAndTomorrowTimeList,
  {
    label: '3天',
    value: `${dayjsWithTZ()
      .subtract(2, 'days')
      .format(fmt)}~${dayjsWithTZ()
      .subtract(-1, 'days')
      .format(fmt)}`
  },
  {
    label: '7天',
    value: `${dayjsWithTZ()
      .subtract(6, 'days')
      .format(fmt)}~${dayjsWithTZ()
      .subtract(-1, 'days')
      .format(fmt)}`
  },
  {
    label: '15天',
    value: `${dayjsWithTZ()
      .subtract(14, 'days')
      .format(fmt)}~${dayjsWithTZ()
      .subtract(-1, 'days')
      .format(fmt)}`
  }
  // {
  //   label: '30天',
  //   value: `${dayjsWithTZ()
  //     .subtract(29, 'days')
  //     .format(fmt)}~${dayjsWithTZ()
  //     .subtract(-1, 'days')
  //     .format(fmt)}`
  // }
]

const DropdownView = styled(Flex)`
  position: relative;
  display: grid;
  grid-template-columns: repeat(${p => p.dropdownSpan}, 1fr);
  grid-auto-rows: max-content;
  max-height: 70vh;
  height: auto;
  overflow: auto;
  gap: 6px;
`

const Ellipsis = styled(Text)`
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
`

export const CurrencyFilter = ({
  top = '105px',
  width = '31%',
  currencyList = currencyDefaultList,
  ...props
}) => {
  const {
    filters,
    setFilterValue,
    dropdownVisible,
    setDropdownVisible,
    currentType,
    setCurrentType
  } = props
  const { currency } = filters
  const { t } = useTranslation()
  const TYPE = 'currency'
  const isCurrent = TYPE === currentType
  const visible = isCurrent && dropdownVisible
  const cur = currencyList.find(s => s.value === currency) || currencyList[0]
  return (
    <>
      <BetweenFlex
        width={width}
        height="28px"
        borderRadius="6px"
        bg="#f2f7ff"
        padding="0 10px"
        onClick={() => {
          setCurrentType(TYPE)
          setDropdownVisible(!visible)
        }}
      >
        <StartFlex width="auto">
          {CURRENCY_UNIT[cur.value] && (
            <CurrencyIcon type={currency} width="12px" height="auto" mr="3px" />
          )}
          <Text fontSize="12px" color={visible ? 'active' : '#aab7cf'}>
            {t(cur.name || cur.label)}
          </Text>
        </StartFlex>
        <Img
          src={require('assets/agent/sjx.png')}
          width="10px"
          height="auto"
          style={{
            transform: `rotate(${visible ? '180deg' : '0deg'})`
          }}
        />
      </BetweenFlex>
      <Dropdown
        top={top}
        dropdownState={{
          visible: visible,
          setVisible: setDropdownVisible
        }}
        content={
          <StartFlex flexWrap="wrap" bg="#fff" padding="5px 10px">
            {currencyList.map((s, i) => {
              const active = currency ? s.value === currency : s.value === null
              return (
                <CenterFlex
                  key={i}
                  width="22.75%"
                  height="28px"
                  borderRadius="6px"
                  mr={(i + 1) % 4 === 0 ? '0' : '3%'}
                  bg={'#f2f7ff'}
                  style={{
                    border: `1px solid ${active ? '#4080FF' : 'transparent'}`
                  }}
                  onClick={() => {
                    setFilterValue('currency', s.value)
                    setDropdownVisible(!dropdownVisible)
                  }}
                >
                  {CURRENCY_UNIT[s.value] && (
                    <CurrencyIcon
                      type={s.value}
                      width="12px"
                      height="auto"
                      mr="3px"
                    />
                  )}
                  <Text fontSize="12px" color={active ? 'active' : '#aab7cf'}>
                    {s.label}
                  </Text>
                </CenterFlex>
              )
            })}
          </StartFlex>
        }
      />
    </>
  )
}
export const StatusFilter = ({
  statusList = [],
  top = '105px',
  TYPE = 'status',
  width = '31%',
  isObject = false,
  ...props
}) => {
  const {
    filters,
    setFilterValue,
    dropdownVisible,
    setDropdownVisible,
    currentType,
    setCurrentType,
    setFilters: updateFilters,
    resetListRelated
  } = props
  const { t } = useTranslation()
  const isCurrent = TYPE === currentType
  const visible = isCurrent && dropdownVisible
  const cur =
    statusList.find(s => {
      if (s.value === null) return filters[TYPE] === null
      if (isObject && typeof s.value === 'object') {
        return Object.keys(s.value).every(key => filters[key] === s.value[key])
      }
      return s.value === filters[TYPE]
    }) || statusList[0]

  return (
    <>
      <BetweenFlex
        width={width}
        height="28px"
        borderRadius="6px"
        bg="#f2f7ff"
        padding="0 10px"
        onClick={() => {
          setCurrentType(TYPE)
          setDropdownVisible(!visible)
        }}
      >
        <StartFlex width="auto">
          <Text fontSize="12px" color={visible ? 'active' : '#aab7cf'}>
            {t(cur?.name || cur?.label)}
          </Text>
        </StartFlex>
        <Img
          src={require('assets/agent/sjx.png')}
          width="10px"
          height="auto"
          style={{
            transform: `rotate(${visible ? '180deg' : '0deg'})`
          }}
        />
      </BetweenFlex>
      <Dropdown
        top={top}
        dropdownState={{
          visible: visible,
          setVisible: setDropdownVisible
        }}
        content={
          <StartFlex flexWrap="wrap" bg="#fff" padding="5px 10px">
            {statusList.map((s, i) => {
              const active =
                s.value === null
                  ? filters[TYPE] === null
                  : isObject && typeof s.value === 'object'
                  ? Object.keys(s.value).every(
                      key => filters[key] === s.value[key]
                    )
                  : s.value === filters[TYPE]
              return (
                <CenterFlex
                  key={i}
                  width="31%"
                  height="28px"
                  borderRadius="6px"
                  mb="5px"
                  bg={'#f2f7ff'}
                  mr={(i + 1) % 3 === 0 ? '0' : '3.5%'}
                  style={{
                    border: `1px solid ${active ? '#4080FF' : 'transparent'}`
                  }}
                  onClick={() => {
                    if (s.value === null) {
                      // 当选择"全部"时，清除所有相关字段
                      if (isObject) {
                        // 如果是对象类型，需要清除对象中所有的字段
                        const emptyFilters = { ...filters }
                        Object.keys(statusList[1].value).forEach(key => {
                          delete emptyFilters[key]
                        })
                        updateFilters(emptyFilters)
                        resetListRelated()
                      } else {
                        setFilterValue(TYPE, null)
                      }
                    } else if (isObject && typeof s.value === 'object') {
                      updateFilters({
                        ...filters,
                        ...s.value
                      })
                      resetListRelated()
                    } else {
                      setFilterValue(TYPE, s.value)
                    }
                    setDropdownVisible(!dropdownVisible)
                  }}
                >
                  <Text fontSize="12px" color={active ? 'active' : '#aab7cf'}>
                    {s.label}
                  </Text>
                </CenterFlex>
              )
            })}
          </StartFlex>
        }
      />
    </>
  )
}
export const TypeFilter = ({
  top = '105px',
  width = '31%',
  typeList = [],
  ...props
}) => {
  const {
    filters,
    setFilterValue,
    dropdownVisible,
    setDropdownVisible,
    currentType,
    setCurrentType
  } = props
  const { type, type_in } = filters
  const { t } = useTranslation()
  const TYPE = 'type'
  const isCurrent = TYPE === currentType
  const visible = isCurrent && dropdownVisible
  let cur = null
  if (type) {
    cur = typeList.find(s => s.value === type) || typeList[0]
  } else if (!type && type_in) {
    cur = typeList.find(s => s.value === type_in) || typeList[0]
  } else {
    cur = typeList[0]
  }
  return (
    <>
      <BetweenFlex
        width={width}
        height="28px"
        borderRadius="6px"
        bg="#f2f7ff"
        padding="0 10px"
        onClick={() => {
          setCurrentType(TYPE)
          setDropdownVisible(!visible)
        }}
      >
        <StartFlex width="auto">
          <Ellipsis width="100%" fontSize="12px" color={visible ? 'active' : '#aab7cf'}>
            {t(cur?.name || cur?.label)}
          </Ellipsis>
        </StartFlex>
        <Img
          src={require('assets/agent/sjx.png')}
          width="10px"
          height="auto"
          style={{
            transform: `rotate(${visible ? '180deg' : '0deg'})`
          }}
        />
      </BetweenFlex>

      <Dropdown
        top={top}
        dropdownState={{
          visible: visible,
          setVisible: setDropdownVisible
        }}
        content={
          <StartFlex flexWrap="wrap" bg="#fff" padding="5px 10px">
            {typeList.map((s, i) => {
              const isOnly = typeof s.value === 'string'
              const active = isOnly ? s.value === type : JSON.stringify(s.value) === JSON.stringify(type_in)
              return (
                <CenterFlex
                  key={i}
                  width="31%"
                  height="28px"
                  borderRadius="6px"
                  mb="5px"
                  mr={(i + 1) % 3 === 0 ? '0' : '3.5%'}
                  bg={'#f2f7ff'}
                  style={{
                    border: `1px solid ${active ? '#4080FF' : 'transparent'}`
                  }}
                  onClick={() => {
                    if (isOnly) {
                      setFilterValue('type_in', null)
                      setFilterValue('type', s.value)
                    } else {
                      setFilterValue('type', null)
                      setFilterValue('type_in', s.value)
                    }
                    setDropdownVisible(!dropdownVisible)
                  }}
                >
                  <Text fontSize="12px" color={active ? 'active' : '#aab7cf'}>
                    {s.label}
                  </Text>
                </CenterFlex>
              )
            })}
          </StartFlex>
        }
      />
    </>
  )
}

export const LotteryGameFilter = ({
  top = '164px',
  width = '32%',
  dropdownSpan = 3,
  FIELD = 'game_name',
  ...props
}) => {
  const {
    filters,
    setFilterValue,
    dropdownVisible,
    setDropdownVisible,
    currentType,
    setCurrentType
  } = props

  const { lotteryGamesMap } = useSelector(state => state.lottery)
  const games = useMemo(
    () => [
      ...Object.keys(lotteryGamesMap).map(k => ({
        label:
          lotteryGamesMap[k]?.alias ||
          lotteryGamesMap[k]?.name ||
          lotteryGamesMap[k]?.game_name ||
          k,
        value: k
      }))
    ],
    [lotteryGamesMap]
  )
  const opctions = useMemo(
    () => [{ label: '全部彩种', value: null }, ...games],
    [games]
  )
  const { t } = useTranslation()
  const isCurrent = FIELD === currentType
  const visible = isCurrent && dropdownVisible
  const cur = opctions.find(s => s.value === filters[FIELD]) || opctions[0]
  return (
    <>
      <BetweenFlex
        width={width}
        height="28px"
        borderRadius="6px"
        bg="#f2f7ff"
        padding="0 5px"
        onClick={() => {
          setCurrentType(FIELD)
          setDropdownVisible(!visible)
        }}
      >
        <StartFlex width="auto">
          <Text fontSize="12px" color={visible ? 'active' : '#aab7cf'}>
            {t(cur?.label)}
          </Text>
        </StartFlex>
        <Img
          src={require('assets/agent/sjx.png')}
          width="10px"
          height="auto"
          style={{
            transform: `rotate(${visible ? '180deg' : '0deg'})`
          }}
        />
      </BetweenFlex>
      <Dropdown
        top={top}
        dropdownState={{
          visible: visible,
          setVisible: setDropdownVisible
        }}
        content={
          <DropdownView dropdownSpan={dropdownSpan} bg="#fff" padding="10px">
            {opctions.map((s, i) => {
              const active = s.value === cur?.value
              return (
                <CenterFlex
                  key={i}
                  height="28px"
                  borderRadius="6px"
                  bg={'#f2f7ff'}
                  style={{
                    border: `1px solid ${active ? '#4080FF' : 'transparent'}`
                  }}
                  onClick={() => {
                    setFilterValue(FIELD, s.value)
                    setDropdownVisible(!dropdownVisible)
                  }}
                >
                  <Text fontSize="12px" color={active ? 'active' : '#aab7cf'}>
                    {t(s.label)}
                  </Text>
                </CenterFlex>
              )
            })}
          </DropdownView>
        }
      />
    </>
  )
}

export const LotteryRuleFilter = ({
  top = '164px',
  width = '32%',
  dropdownSpan = 3,
  FIELD = 'rule_full_name',
  ...props
}) => {
  const {
    filters,
    setFilterValue,
    dropdownVisible,
    setDropdownVisible,
    currentType,
    setCurrentType
  } = props

  const { lotteryGamesMap, ruleMap } = useSelector(state => state.lottery)
  const group_rule = useMemo(
    () => lotteryGamesMap?.[filters?.game_name]?.group_rule || '',
    [filters.game_name, lotteryGamesMap]
  )
  const opctions = useMemo(
    () => [
      { label: '全部玩法', value: null },
      ...Object.keys(
        group_rule
          ? ruleMap[group_rule]
          : Object.values(ruleMap).reduce((p, c) => ({ ...p, ...c }), {})
      ).map(k => ({
        label: k,
        value: k
      }))
    ],
    [ruleMap, group_rule]
  )

  const { t } = useTranslation()
  const isCurrent = FIELD === currentType
  const visible = isCurrent && dropdownVisible
  const cur = opctions.find(s => s.value === filters[FIELD]) || opctions[0]

  return (
    <>
      <BetweenFlex
        width={width}
        height="28px"
        borderRadius="6px"
        bg="#f2f7ff"
        padding="0 5px"
        onClick={() => {
          setCurrentType(FIELD)
          setDropdownVisible(!visible)
        }}
      >
        <StartFlex width="auto">
          <Text fontSize="12px" color={visible ? 'active' : '#aab7cf'}>
            {t(cur?.label)}
          </Text>
        </StartFlex>
        <Img
          src={require('assets/agent/sjx.png')}
          width="10px"
          height="auto"
          style={{
            transform: `rotate(${visible ? '180deg' : '0deg'})`
          }}
        />
      </BetweenFlex>
      <Dropdown
        top={top}
        dropdownState={{
          visible: visible,
          setVisible: setDropdownVisible
        }}
        content={
          <DropdownView dropdownSpan={dropdownSpan} bg="#fff" padding="10px">
            {opctions.map((s, i) => {
              const active = s.value === cur?.value
              return (
                <CenterFlex
                  key={i}
                  height="28px"
                  borderRadius="6px"
                  bg={'#f2f7ff'}
                  style={{
                    border: `1px solid ${active ? '#4080FF' : 'transparent'}`
                  }}
                  onClick={() => {
                    setFilterValue(FIELD, s.value)
                    setDropdownVisible(!dropdownVisible)
                  }}
                >
                  <Text fontSize="12px" color={active ? 'active' : '#aab7cf'}>
                    {t(s.label)}
                  </Text>
                </CenterFlex>
              )
            })}
          </DropdownView>
        }
      />
    </>
  )
}

export const HashGameFilter = ({
  top = '164px',
  width = '32%',
  dropdownSpan = 3,
  FIELD = 'game_name',
  ...props
}) => {
  const {
    filters,
    setFilterValue,
    dropdownVisible,
    setDropdownVisible,
    currentType,
    setCurrentType
  } = props

  const { hashGameMap } = useSelector(state => state.hash)
  const games = useMemo(
    () => [
      ...Object.keys(hashGameMap).map(k => ({
        label:
          hashGameMap[k]?.alias ||
          hashGameMap[k]?.name ||
          hashGameMap[k]?.game_name ||
          k,
        value: k
      }))
    ],
    [hashGameMap]
  )
  const opctions = useMemo(
    () => [{ label: '全部游戏', value: null }, ...games],
    [games]
  )
  const { t } = useTranslation()
  const isCurrent = FIELD === currentType
  const visible = isCurrent && dropdownVisible
  const cur = opctions.find(s => s.value === filters[FIELD]) || opctions[0]
  return (
    <>
      <BetweenFlex
        width={width}
        height="28px"
        borderRadius="6px"
        bg="#f2f7ff"
        padding="0 5px"
        onClick={() => {
          setCurrentType(FIELD)
          setDropdownVisible(!visible)
        }}
      >
        <StartFlex width="auto">
          <Text fontSize="12px" color={visible ? 'active' : '#aab7cf'}>
            {t(cur?.label)}
          </Text>
        </StartFlex>
        <Img
          src={require('assets/agent/sjx.png')}
          width="10px"
          height="auto"
          style={{
            transform: `rotate(${visible ? '180deg' : '0deg'})`
          }}
        />
      </BetweenFlex>
      <Dropdown
        top={top}
        dropdownState={{
          visible: visible,
          setVisible: setDropdownVisible
        }}
        content={
          <DropdownView dropdownSpan={dropdownSpan} bg="#fff" padding="10px">
            {opctions.map((s, i) => {
              const active = s.value === cur?.value
              return (
                <CenterFlex
                  key={i}
                  height="28px"
                  borderRadius="6px"
                  bg={'#f2f7ff'}
                  style={{
                    border: `1px solid ${active ? '#4080FF' : 'transparent'}`
                  }}
                  onClick={() => {
                    setFilterValue(FIELD, s.value)
                    setDropdownVisible(!dropdownVisible)
                  }}
                >
                  <Text fontSize="12px" color={active ? 'active' : '#aab7cf'}>
                    {t(s.label)}
                  </Text>
                </CenterFlex>
              )
            })}
          </DropdownView>
        }
      />
    </>
  )
}

export const TimeFilter = ({
  mode = 'date',
  format = fmt,
  unit = '',
  top = '105px',
  width = '31%',
  timeFiled = 'created_dr',
  ...props
}) => {
  const { t } = useTranslation()
  const {
    filters,
    timeState,
    // resetFilters,
    dropdownVisible,
    setDropdownVisible,
    currentType,
    setCurrentType
  } = props
  const {
    date,
    setDate,
    customDate,
    setCustomDate,
    customVisible,
    setCustomVisible,
    start,
    setS,
    end,
    setE,
    resetTime
  } = timeState
  const TYPE = timeFiled
  const isCurrent = TYPE === currentType
  const visible = isCurrent && dropdownVisible
  const label =
    customDate || timeList.find(s => s.value === filters[TYPE])?.label
  return (
    <>
      <BetweenFlex
        width={width}
        height="28px"
        borderRadius="6px"
        bg="#f2f7ff"
        padding="0 10px"
        onClick={() => {
          setCurrentType(TYPE)
          setDropdownVisible(!visible)
        }}
      >
        <CenterFlex
          width="auto"
          flexDirection="column"
          style={{ alignItems: 'flex-start' }}
        >
          {customDate ? (
            <>
              <Text fontSize="11px" color={visible ? 'active' : '#aab7cf'}>
                {label?.split('~')?.[0]}
              </Text>
              <Text fontSize="11px" color={visible ? 'active' : '#aab7cf'}>
                {label?.split('~')?.[1]}
              </Text>
            </>
          ) : (
            <Text fontSize="12px" color={visible ? 'active' : '#aab7cf'}>
              {t(label)}
            </Text>
          )}
        </CenterFlex>
        <Img
          src={require('assets/agent/sjx.png')}
          width="10px"
          height="auto"
          style={{
            transform: `rotate(${visible ? '180deg' : '0deg'})`
          }}
        />
      </BetweenFlex>

      <Dropdown
        top={top}
        dropdownState={{
          visible: visible,
          setVisible: setDropdownVisible
        }}
        content={
          <>
            <BetweenFlex flexWrap="wrap" bg="#fff" padding="5px 10px 0">
              {timeList.map((s, i) => {
                const active = date === s.value && !customVisible
                return (
                  <CenterFlex
                    key={i}
                    width="18%"
                    height="28px"
                    borderRadius="6px"
                    bg={'#f2f7ff'}
                    fontSize="12px"
                    color={active ? 'active' : '#aab7cf'}
                    mb="5px"
                    onClick={() => {
                      setCurrentType(TYPE)
                      setDropdownVisible(!visible)
                      setCustomVisible(false)
                      setCustomDate(null)
                      setDate(s.value)
                    }}
                  >
                    {s.label}
                  </CenterFlex>
                )
              })}
              <CenterFlex
                width="18%"
                height="28px"
                borderRadius="6px"
                flexDirection="column"
                bg={'#f2f7ff'}
                fontSize="10px"
                color={'#aab7cf'}
                mb="5px"
                onClick={() => {
                  setCustomVisible(true)
                  setCustomDate(
                    `${dayjsWithTZ(start.date).format(fmt)}~${dayjsWithTZ(
                      end.date
                    ).format(fmt)}`
                  )
                  setDate(null)
                }}
              >
                {false ? (
                  <>
                    <Text
                      fontSize="12px"
                      lineHeight="12px"
                      color={customDate ? 'active' : '#aab7cf'}
                    >
                      {customDate?.split('~')[0]}
                    </Text>
                    <Text
                      fontSize="12px"
                      lineHeight="12px"
                      color={customDate ? 'active' : '#aab7cf'}
                    >
                      {customDate?.split('~')[1]}
                    </Text>
                  </>
                ) : (
                  <Text
                    fontSize="12px"
                    color={customVisible ? 'active' : '#aab7cf'}
                  >
                    {t('自定义')}
                  </Text>
                )}
              </CenterFlex>
            </BetweenFlex>
            {customVisible && (
              <>
                <BetweenFlex height="35px" bg="white" padding="0 10px 5px">
                  <CenterFlex
                    height="30px"
                    width="46%"
                    bg="#f6f9fe"
                    borderRadius="6px"
                    onClick={() => {
                      setS({ ...start, visible: true })
                    }}
                  >
                    <Text color="active" fontSize="12px">
                      {dayjsWithTZ(start.date).format(format)}
                      {unit ? unit : ''}
                    </Text>
                    <Text color="#aab7cf" fontSize="12px" ml="5px">
                      开始
                    </Text>
                  </CenterFlex>
                  <CenterFlex
                    height="30px"
                    color="#aab7cf"
                    fontSize="12px"
                    width="auto"
                    padding="0 10px"
                  >
                    ~
                  </CenterFlex>
                  <CenterFlex
                    height="30px"
                    width="46%"
                    bg="#f6f9fe"
                    borderRadius="4px"
                    onClick={() => {
                      setE({ ...end, visible: true })
                    }}
                  >
                    <Text color="active" fontSize="12px">
                      {dayjsWithTZ(end.date).format(format)}
                      {unit ? unit : ''}
                    </Text>
                    <Text color="#aab7cf" fontSize="12px" ml="5px">
                      结束
                    </Text>
                  </CenterFlex>
                </BetweenFlex>
                <BetweenFlex height="38px">
                  <CenterFlex
                    width="50%"
                    bg="#e7ebf9"
                    color="#6476a0"
                    fontSize="12px"
                    onClick={() => {
                      resetTime()
                      // resetFilters()
                    }}
                  >
                    {t('重置')}
                  </CenterFlex>
                  <CenterFlex
                    width="50%"
                    bg="active"
                    color="white"
                    fontSize="12px"
                    onClick={() => {
                      setCurrentType(TYPE)
                      setDropdownVisible(!visible)
                    }}
                  >
                    {t('确定')}
                  </CenterFlex>
                </BetweenFlex>
                <DatePicker
                  visible={start.visible}
                  mode={mode}
                  title="选择开始时间"
                  value={start.date}
                  maxDate={new Date()}
                  onOk={val => {
                    setS({
                      visible: false,
                      date: val
                    })
                    setCustomDate(
                      `${dayjsWithTZ(val).format(format)}~${dayjsWithTZ(
                        end.date
                      ).format(format)}`
                    )
                  }}
                  onDismiss={() => {
                    setS({ ...start, visible: false })
                  }}
                />
                <DatePicker
                  visible={end.visible}
                  value={end.date}
                  mode={mode}
                  title="选择结束时间"
                  maxDate={tomorrow}
                  onOk={val => {
                    setE({
                      visible: false,
                      date: val
                    })
                    setCustomDate(
                      `${dayjsWithTZ(start.date).format(format)}~${dayjsWithTZ(
                        val
                      ).format(format)}`
                    )
                  }}
                  onDismiss={() => {
                    setE({ ...end, visible: false })
                  }}
                />
              </>
            )}
          </>
        }
      />
    </>
  )
}

export const TeamTimeFilter = ({
  mode = 'date',
  format = fmt,
  unit = '',
  top = '105px',
  width = '31%',
  timeFiled = 'created_dr',
  ...props
}) => {
  const { t } = useTranslation()
  const {
    filters,
    timeState,
    // resetFilters,
    dropdownVisible,
    setDropdownVisible,
    currentType,
    setCurrentType
  } = props
  const {
    date,
    setDate,
    setCustomDate,
    customVisible,
    setCustomVisible,
    start,
    setS,
    end,
    setE,
    resetTime
  } = timeState
  const TYPE = timeFiled
  const isCurrent = TYPE === currentType
  const visible = isCurrent && dropdownVisible
  const label = teamViewTimeList.find(s => s.value === filters[TYPE])?.label
  return (
    <>
      <BetweenFlex
        width={width}
        height="28px"
        borderRadius="6px"
        bg="#f2f7ff"
        padding="0 10px"
        onClick={() => {
          setCurrentType(TYPE)
          setDropdownVisible(!visible)
        }}
      >
        <CenterFlex
          width="auto"
          flexDirection="column"
          style={{ alignItems: 'flex-start' }}
        >
          <Text fontSize="11px" color={visible ? 'active' : '#aab7cf'}>
            {label?.split('~')?.[0]}
          </Text>
          <Text fontSize="11px" color={visible ? 'active' : '#aab7cf'}>
            {label?.split('~')?.[1]}
          </Text>
        </CenterFlex>
        <Img
          src={require('assets/agent/sjx.png')}
          width="10px"
          height="auto"
          style={{
            transform: `rotate(${visible ? '180deg' : '0deg'})`
          }}
        />
      </BetweenFlex>

      <Dropdown
        top={top}
        dropdownState={{
          visible: visible,
          setVisible: setDropdownVisible
        }}
        content={
          <>
            <BetweenFlex flexWrap="wrap" bg="#fff" padding="5px 10px 0">
              {teamViewTimeList.map((s, i) => {
                const active = date === s.value && !customVisible
                return (
                  <CenterFlex
                    key={i}
                    width="18%"
                    height="28px"
                    borderRadius="6px"
                    bg={'#f2f7ff'}
                    fontSize="12px"
                    color={active ? 'active' : '#aab7cf'}
                    mb="5px"
                    onClick={() => {
                      setCurrentType(TYPE)
                      setDropdownVisible(!visible)
                      setCustomVisible(false)
                      setCustomDate(null)
                      setDate(s.value)
                    }}
                  >
                    {s.label}
                  </CenterFlex>
                )
              })}
            </BetweenFlex>
            {customVisible && (
              <>
                <BetweenFlex height="35px" bg="white" padding="0 10px 5px">
                  <CenterFlex
                    height="30px"
                    width="46%"
                    bg="#f6f9fe"
                    borderRadius="6px"
                    onClick={() => {
                      setS({ ...start, visible: true })
                    }}
                  >
                    <Text color="active" fontSize="12px">
                      {dayjsWithTZ(start.date).format(format)}
                      {unit ? unit : ''}
                    </Text>
                    <Text color="#aab7cf" fontSize="12px" ml="5px">
                      开始
                    </Text>
                  </CenterFlex>
                  <CenterFlex
                    height="30px"
                    color="#aab7cf"
                    fontSize="12px"
                    width="auto"
                    padding="0 10px"
                  >
                    ~
                  </CenterFlex>
                  <CenterFlex
                    height="30px"
                    width="46%"
                    bg="#f6f9fe"
                    borderRadius="4px"
                    onClick={() => {
                      setE({ ...end, visible: true })
                    }}
                  >
                    <Text color="active" fontSize="12px">
                      {dayjsWithTZ(end.date).format(format)}
                      {unit ? unit : ''}
                    </Text>
                    <Text color="#aab7cf" fontSize="12px" ml="5px">
                      结束
                    </Text>
                  </CenterFlex>
                </BetweenFlex>
                <BetweenFlex height="38px">
                  <CenterFlex
                    width="50%"
                    bg="#e7ebf9"
                    color="#6476a0"
                    fontSize="12px"
                    onClick={() => {
                      resetTime()
                      // resetFilters()
                    }}
                  >
                    {t('重置')}
                  </CenterFlex>
                  <CenterFlex
                    width="50%"
                    bg="active"
                    color="white"
                    fontSize="12px"
                    onClick={() => {
                      setCurrentType(TYPE)
                      setDropdownVisible(!visible)
                    }}
                  >
                    {t('确定')}
                  </CenterFlex>
                </BetweenFlex>
                <DatePicker
                  visible={start.visible}
                  mode={mode}
                  title="选择开始时间"
                  value={start.date}
                  maxDate={new Date()}
                  onOk={val => {
                    setS({
                      visible: false,
                      date: val
                    })
                    setCustomDate(
                      `${dayjsWithTZ(val).format(format)}~${dayjsWithTZ(
                        end.date
                      ).format(format)}`
                    )
                  }}
                  onDismiss={() => {
                    setS({ ...start, visible: false })
                  }}
                />
                <DatePicker
                  visible={end.visible}
                  value={end.date}
                  mode={mode}
                  title="选择结束时间"
                  maxDate={tomorrow}
                  onOk={val => {
                    setE({
                      visible: false,
                      date: val
                    })
                    setCustomDate(
                      `${dayjsWithTZ(start.date).format(format)}~${dayjsWithTZ(
                        val
                      ).format(format)}`
                    )
                  }}
                  onDismiss={() => {
                    setE({ ...end, visible: false })
                  }}
                />
              </>
            )}
          </>
        }
      />
    </>
  )
}

const Input = styled.input`
  width: 100%;
  height: 32px;
  line-height: 32px;
  font-size: 14px;
  padding: 0 15px;
  border: 1px solid #d9d9d9;
  box-sizing: border-box;
  border-radius: 4px;
  margin-top: 6px;
  color: rgba(0, 0, 0, 0.65);
  ::placeholder {
    color: #aab7cf;
    font-size: 12px;
  }
`
export const TeamFilter = ({
  top = '105px',
  TYPE = 'team',
  width = '31%',
  keywordField = 'sub_agent_name',
  accountField = 'sub_agent_id',
  isTeam = true,
  ...props
}) => {
  const {
    filters,
    dropdownVisible,
    setDropdownVisible,
    currentType,
    setCurrentType,
    setBatchFilterValue
  } = props
  const { t } = useTranslation()
  const isCurrent = TYPE === currentType
  const visible = isCurrent && dropdownVisible
  const [subAgentName, setSubAgentName] = useState(filters.sub_agent_name)

  const [id, setId] = useState(filters.id)
  return (
    <>
      <CenterFlex width={width} height="28px">
        <IconFont
          className={'icon-a-11'}
          style={{ fontSize: '22px' }}
          color="#aab7cf"
          onClick={() => {
            setCurrentType(TYPE)
            setDropdownVisible(!visible)
          }}
        />
      </CenterFlex>

      <Dropdown
        top={top}
        dropdownState={{
          visible: visible,
          setVisible: setDropdownVisible
        }}
        content={
          <StartFlex
            flexDirection="column"
            bg="#fff"
            padding="5px 10px"
            height="auto"
          >
            <BetweenFlex height="auto">
              {isTeam && (
                <Flex flexDirection="column" width="49%">
                  <Text color="#575e71" fontSize="14px" lineHeight="20px">
                    账号/ID查询
                  </Text>
                  <Input
                    value={subAgentName}
                    onChange={e => {
                      setSubAgentName(e.target.value)
                    }}
                    placeholder="输入账号/ID"
                  />
                </Flex>
              )}
              <Flex flexDirection="column" width={isTeam ? '49%' : '100%'}>
                <Text color="#575e71" fontSize="14px" lineHeight="20px">
                  注单查询
                </Text>
                <Input
                  value={id}
                  onChange={e => {
                    setId(e.target.value)
                  }}
                  placeholder="输入注单号"
                />
              </Flex>
            </BetweenFlex>
            <BetweenFlex height="32px" mt="10px">
              <CenterFlex
                width={'49%'}
                bg="active"
                color="white"
                fontSize="12px"
                borderRadius="6px"
                onClick={() => {
                  setBatchFilterValue([
                    { field: 'id', value: id || null },
                    ...(isTeam
                      ? [
                          { field: keywordField, value: subAgentName || null },
                          { field: 'sub_agent_id', value: subAgentName || null }
                        ]
                      : [])
                  ])
                  setCurrentType(TYPE)
                  setDropdownVisible(!visible)
                }}
              >
                {t('查询')}
              </CenterFlex>
              <CenterFlex
                width="49%"
                color="active"
                fontSize="12px"
                border="1px solid #4080FF"
                borderRadius="6px"
                onClick={() => {
                  setBatchFilterValue([
                    { field: 'id', value: null },
                    {
                      field: 'sub_agent_id',
                      value: null
                    },
                    {
                      field: keywordField,
                      value: null
                    },
                    ...(isTeam ? [{ field: accountField, value: null }] : [])
                  ])
                  setSubAgentName('')
                  setId('')
                  setCurrentType(TYPE)
                  setDropdownVisible(!visible)
                }}
              >
                {t('重置')}
              </CenterFlex>
            </BetweenFlex>
          </StartFlex>
        }
      />
    </>
  )
}

export const TextInputFilter = ({
  top = '105px',
  TYPE = 'team',
  width = '31%',
  keywordField = 'sub_agent_name',
  accountField  = 'order_on',
  showKeyword = true,
  ...props
}) => {
  const {
    filters,
    dropdownVisible,
    setDropdownVisible,
    currentType,
    setCurrentType,
    setBatchFilterValue
  } = props
  const { t } = useTranslation()
  const isCurrent = TYPE === currentType
  const visible = isCurrent && dropdownVisible
  const [keyword, setKeyword] = useState(filters[keywordField])
  const [account, setAccount] = useState(filters[accountField])
  return (
    <>
      <CenterFlex width={width} height="28px">
        <IconFont
          className={'icon-a-11'}
          style={{ fontSize: '22px' }}
          color="#aab7cf"
          onClick={() => {
            setCurrentType(TYPE)
            setDropdownVisible(!visible)
          }}
        />
      </CenterFlex>

      <Dropdown
        top={top}
        dropdownState={{
          visible: visible,
          setVisible: setDropdownVisible
        }}
        content={
          <StartFlex
            flexDirection="column"
            bg="#fff"
            padding="5px 10px"
            height="auto"
          >
            <BetweenFlex height="auto" style={{ gap: '10px' }}>
              {showKeyword && (
                <Flex flexDirection="column" style={{ flex: 1 }}>
                  <Input
                    value={account}
                    placeholder="输入订单号"
                    onChange={e => {
                      setAccount(e.target.value)
                    }}
                  />
                </Flex>
              )}
              
              <Flex flexDirection="column" style={{ flex: 1 }}>
                <Input
                  value={keyword}
                  placeholder="输入账号/ID"
                  onChange={e => {
                    setKeyword(e.target.value)
                  }}
                />
              </Flex>
            </BetweenFlex>
            <BetweenFlex height="32px" mt="10px" style={{ gap: '10px' }}>
              <CenterFlex
                style={{ flex: 1, cursor: 'pointer' }}
                color="active"
                fontSize="12px"
                border="1px solid #4080FF"
                borderRadius="6px"
                onClick={() => {
                  let filters = [
                    { field: accountField, value: null }
                  ]
                  if (showKeyword) {
                    filters.push({ field: keywordField, value: null })
                  }
                  setBatchFilterValue(filters)
                  setAccount('')
                  setKeyword('')
                  setCurrentType(TYPE)
                  setDropdownVisible(!visible)
                }}
              >
                {t('重置')}
              </CenterFlex>
              <CenterFlex
                style={{ flex: 1, cursor: 'pointer' }}
                bg="active"
                color="white"
                fontSize="12px"
                borderRadius="6px"
                onClick={() => {
                  let filters = [
                    { field: accountField, value: account || null }
                  ]
                  if (showKeyword) {
                    filters.push({ field: keywordField, value: keyword || null })
                  }
                  setBatchFilterValue(filters)
                  setCurrentType(TYPE)
                  setDropdownVisible(!visible)
                }}
              >
                {t('查询')}
              </CenterFlex>
            </BetweenFlex>
          </StartFlex>
        }
      />
    </>
  )
}

export const MobileQueryTargetTab = ({
  options = [
    { label: '个人', value: 'user' },
    { label: '团队', value: 'team' }
  ],
  value = 'user',
  onChange,
  style = {}
}) => {
  const { t } = useTranslation()
  
  return (
    <BetweenFlex
      borderRadius="6px"
      bg="#f6f9fe"
      style={{ overflow: 'hidden', ...style }}
    >
        {options.map((s, i) => {
          const active = value === s.value
          return (
            <CenterFlex
              key={i}
              width="50%"
              height="28px"
              bg={active ? 'active' : 'transparent'}
              color={active ? 'white' : '#575e71'}
              fontSize="12px"
              onClick={() => {
                onChange && onChange(s.value)
              }}
            >
              {t(s.label)}
            </CenterFlex>
          )
        })}
    </BetweenFlex>
  )
}

export const NoData = () => {
  const { t } = useTranslation()
  return (
    <CenterFlex flexDirection="column" height="320px">
      <Img
        src={require('assets/agent/noData.png')}
        width="70px"
        height="auto"
      />
      <Text color="#aab7cf" fontSize="12px" mt="5px">
        {t('暂无数据')}
      </Text>
    </CenterFlex>
  )
}
const useTimeState = ({ setFilterValue, timeFiled }) => {
  const initDate = timeList?.[0]?.value
  const [date, setDate] = useState(initDate)
  const [customDate, setCustomDate] = useState(null)
  const [customVisible, setCustomVisible] = useState(false)
  const [start, setS] = useState({
    visible: false,
    date: new Date()
  })
  const [end, setE] = useState({
    visible: false,
    date: tomorrow
  })
  const resetTime = () => {
    setS({ ...start, date: new Date() })
    setE({ ...end, date: tomorrow })
    setDate(initDate)
    setCustomVisible(false)
    setCustomDate(null)
  }
  useEffect(() => {
    setFilterValue(timeFiled, customDate || date)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date, customDate])

  return {
    date,
    setDate,
    customDate,
    setCustomDate,
    customVisible,
    setCustomVisible,
    start,
    setS,
    end,
    setE,
    resetTime
  }
}
export const useFilter = ({
  initialFilters = {},
  action,
  timeFiled = 'created_dr'
}) => {
  const [filters, setFilters] = useState(initialFilters)
  const [actionMap, setActionFn] = useState({ action })
  

  const setActionFnValue = (fn) => {
    setActionFn({action: fn})
    fetchData()
  }
  const setFilterValue = (field, value) => {
    if (value === null) {
      delete filters[field]
      setFilters({ ...filters })
    } else {
      setFilters({ ...filters, [field]: value })
    }
    resetListRelated()
  }
  const setBatchFilterValue = (arr = []) => {
    setFilters(f => {
      const _f = JSON.parse(JSON.stringify(f))
      arr.forEach(s => {
        if (s.value === null) {
          delete _f[s.field]
        } else {
          _f[s.field] = s.value
        }
      })
      return _f
    })
    resetListRelated()
  }
  const resetFilters = () => {
    setFilters(initialFilters)
  }
  const timeState = useTimeState({ setFilterValue, timeFiled })
  const {
    isFetching,
    list = [],
    resetListRelated,
    current,
    fetchData
  } = useScrollList({
    fetchAction: actionMap.action,
    filters
  })
  return {
    filters,
    setFilterValue,
    resetFilters,
    timeState,
    isFetching,
    list,
    resetListRelated,
    current,
    fetchData,
    setBatchFilterValue,
    setFilters,
    setActionFnValue
  }
}
