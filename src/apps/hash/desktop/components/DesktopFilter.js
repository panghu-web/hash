import React, { useMemo, useState } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
// import {useLocation } from '@reach/router'
// import queryString from 'query-string'
import { StartFlex, CenterFlex, Text, Img, Button } from 'components/El'
import CurrencyIcon from 'components/CurrencyIcon'
import { currencyDefaultList, desktopTimeOptions } from 'components/Filter'
import { useSelector } from 'react-redux'
import { DatePicker, Radio, Select } from 'antd'
import { THIRD_GAME_PLATFORM_MAP, hashQueryStatusList } from 'enum'
import moment from 'moment'
const { Option } = Select
const { RangePicker } = DatePicker

//币种
export const DesktopCurrency = ({
  filters,
  setFilterValue,
  width = 180,
  opctions = currencyDefaultList,
  ...props
}) => {
  return (
    <StartFlex width="auto">
      <Text color="#575e71" fontSize="13px" mr="15px">
        币种
      </Text>
      <Select
        value={filters.currency || null}
        style={{ width }}
        onChange={v => {
          setFilterValue('currency', v)
        }}
      >
        {opctions.map((s, i) => {
          return (
            <Option value={s.value} key={i}>
              {s.value !== undefined && s.value !== null && (
                <CurrencyIcon type={s.value} width="14px" mr="4px" />
              )}
              {s.name}
            </Option>
          )
        })}
      </Select>
    </StartFlex>
  )
}

//彩票游戏和玩法
export const DesktopLotteryGameSelect = ({
  filters,
  setFilterValue,
  width = 180,
  ...props
}) => {
  const { lotteryGamesMap, ruleMap } = useSelector(state => state.lottery)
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
  const gameList = useMemo(
    () => [{ label: '全部彩种', value: null }, ...games],
    [games]
  )
  const group_rule = useMemo(
    () => lotteryGamesMap?.[filters?.game_name]?.group_rule || '',
    [filters.game_name, lotteryGamesMap]
  )
  const rulelist = useMemo(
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

  // useEffect(() => {
  //   setFilterValue('rule_full_name', null)
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [group_rule])

  return (
    <>
      <StartFlex width="auto">
        <Text color="#575e71" fontSize="13px" mr="15px">
          彩种
        </Text>
        <Select
          value={filters.game_name || null}
          style={{ width }}
          onChange={v => {
            setFilterValue('game_name', v)
          }}
        >
          {gameList.map((s, i) => {
            return (
              <Option value={s.value} key={i}>
                {s.label}
              </Option>
            )
          })}
        </Select>
      </StartFlex>
      <StartFlex width="auto">
        <Text color="#575e71" fontSize="13px" mr="15px">
          玩法
        </Text>
        <Select
          value={filters.rule_full_name || null}
          style={{ width }}
          onChange={v => {
            setFilterValue('rule_full_name', v)
          }}
        >
          {rulelist.map((s, i) => {
            return (
              <Option value={s.value} key={i}>
                {s.label}
              </Option>
            )
          })}
        </Select>
      </StartFlex>
    </>
  )
}

//哈希游戏
export const DesktopHashGameSelect = ({
  filters,
  setFilterValue,
  width = 180,
  ...props
}) => {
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
  const gameList = useMemo(
    () => [{ label: '全部游戏', value: null }, ...games],
    [games]
  )
  return (
    <StartFlex width="auto">
      <Text color="#575e71" fontSize="13px" mr="15px">
        选择游戏
      </Text>
      <Select
        value={filters.game_name || null}
        style={{ width }}
        onChange={v => {
          setFilterValue('game_name', v)
        }}
      >
        {gameList.map((s, i) => {
          return (
            <Option value={s.value} key={i}>
              {s.label}
            </Option>
          )
        })}
      </Select>
    </StartFlex>
  )
}

//娱乐游戏
const platformList = [
  { label: '全部平台', value: null },
  ...Object.keys(THIRD_GAME_PLATFORM_MAP).map(s => ({
    label: THIRD_GAME_PLATFORM_MAP[s],
    value: s
  }))
]
export const DesktopGamingSelect = ({
  filters,
  setFilterValue,
  width = 180,
  opctions = platformList,
  ...props
}) => {
  return (
    <StartFlex width="auto">
      <Text color="#575e71" fontSize="13px" width="auto" mr="15px">
        平台
      </Text>
      <Select
        value={filters.platform || null}
        style={{ width }}
        onChange={v => {
          setFilterValue('platform', v)
        }}
      >
        {opctions.map((s, i) => {
          return (
            <Option value={s.value} key={i}>
              {s.label}
            </Option>
          )
        })}
      </Select>
    </StartFlex>
  )
}

//注单状态
export const DesktopBetStatus = ({
  filters,
  setFilterValue,
  width = 180,
  opctions = hashQueryStatusList,
  ...props
}) => {
  return (
    <StartFlex width="auto">
      <Text color="#575e71" fontSize="13px" width="60px">
        注单状态
      </Text>
      <Select
        value={JSON.stringify(filters.status_in) || null}
        style={{ width }}
        onChange={v => {
          setFilterValue('status_in', JSON.parse(v))
        }}
      >
        {opctions
          .map(s => ({
            ...s,
            value: s.value === null ? s.value : JSON.stringify(s.value)
          }))
          .map((s, i) => {
            return (
              <Option value={s.value} key={i}>
                {s.label}
              </Option>
            )
          })}
      </Select>
    </StartFlex>
  )
}

const Input = styled.input`
  width: 180px;
  height: 32px;
  line-height: 32px;
  font-size: 14px;
  padding: 0 15px;
  border: 1px solid #d9d9d9;
  box-sizing: border-box;
  border-radius: 4px;
  color: rgba(0, 0, 0, 0.65);
  ::placeholder {
    color: #aab7cf;
    font-size: 12px;
    padding-left: 15px;
  }
`
//注单号
export const DesktopBetNumber = ({
  filters,
  setFilterValue,
  width = 180,
  ...props
}) => {
  const [id, setId] = useState(filters?.id || '')
  return (
    <StartFlex width="auto">
      <Text color="#575e71" fontSize="13px" width="60px">
        注单查询
      </Text>
      <StartFlex
        width="auto"
        height="32px"
        style={{
          position: 'relative'
        }}
      >
        <Input
          value={id}
          style={{ width }}
          onChange={e => {
            setId(e.target.value)
          }}
          onBlur={e => {
            setFilterValue('id', e.target.value || null)
          }}
          placeholder="输入注单号"
        />
        {Boolean(id) && (
          <Img
            src={require('assets/agent/clear.png')}
            width="14px"
            height="auto"
            onClick={() => {
              setId('')
              setFilterValue('id', null)
            }}
            style={{
              position: 'absolute',
              right: '10px',
              top: '50%',
              transform: 'translateY(-50%)',
              cursor: 'pointer'
            }}
          />
        )}
      </StartFlex>
    </StartFlex>
  )
}

//账号查询
export const DesktopAccount = ({
  filters,
  setFilterValue,
  width = 180,
  ...props
}) => {
  const [sub_agent_name, setSubAgentName] = useState(
    filters?.sub_agent_name || ''
  )
  return (
    <StartFlex width="auto">
      <Text color="#575e71" fontSize="13px" mr="15px">
        账号查询
      </Text>
      <StartFlex
        width="auto"
        height="32px"
        style={{
          position: 'relative'
        }}
      >
        <Input
          value={sub_agent_name}
          style={{ width }}
          onChange={e => {
            setSubAgentName(e.target.value)
          }}
          onBlur={e => {
            setFilterValue('sub_agent_name', e.target.value || null)
          }}
          placeholder="输入账号"
        />
        {Boolean(sub_agent_name) && (
          <Img
            src={require('assets/agent/clear.png')}
            width="14px"
            height="auto"
            onClick={() => {
              setSubAgentName('')
              setFilterValue('sub_agent_name', null)
            }}
            style={{
              position: 'absolute',
              right: '10px',
              top: '50%',
              transform: 'translateY(-50%)',
              cursor: 'pointer'
            }}
          />
        )}
      </StartFlex>
    </StartFlex>
  )
}

//日期选择
export const DesktopDateSelect = ({
  filters,
  setFilterValue,
  resetFilters,
  fetchData,
  onChangeCommonDate,
  DateField = 'bet_time_dr',
  width = 310,
  ...props
}) => {
  return (
    <StartFlex width="auto">
      <Text color="#575e71" fontSize="13px" width="60px">
        选择日期
      </Text>
      <RangePicker
        onChange={(date, dateString) => {
          setFilterValue(DateField, dateString?.join('~'))
        }}
        style={{
          width
        }}
        allowClear={false}
        suffixIcon={<></>}
        // locale={locale}
        value={filters?.[DateField]?.split('~').map(s =>
          moment(s, 'YYYY-MM-DD HH:mm:ss')
        )}
        format={'YYYY-MM-DD HH:mm:ss'}
      />
      <Radio.Group
        value={filters?.[DateField]}
        style={{
          marginLeft: '15px'
        }}
        onChange={e => {
          setFilterValue(DateField, e.target.value)
          onChangeCommonDate && onChangeCommonDate(e.target.value)
        }}
      >
        {desktopTimeOptions.map((s, i) => {
          return (
            <Radio.Button value={s.value} key={i}>
              {s.label}
            </Radio.Button>
          )
        })}
      </Radio.Group>
    </StartFlex>
  )
}

//操作按钮
export const DesktopActionButtons = ({
  filters,
  setFilterValue,
  resetFilters,
  fetchData,
  DateField = 'bet_time_dr',
  ...props
}) => {
  return (
    <StartFlex width="auto">
      <Button
        height="36px"
        width="100px"
        borderRadius="8px"
        bg="active"
        style={{ cursor: 'pointer' }}
        onClick={() => {
          fetchData()
        }}
      >
        <Text color="#fff" fontSize="14px">
          查询
        </Text>
      </Button>
      <Button
        height="36px"
        width="100px"
        borderRadius="8px"
        ml="15px"
        bg="transparent"
        border="1px solid #4080FF"
        style={{ cursor: 'pointer' }}
        onClick={() => {
          resetFilters({ [DateField]: desktopTimeOptions[0]?.value })
        }}
      >
        <Text color="active" fontSize="14px">
          重置
        </Text>
      </Button>
    </StartFlex>
  )
}
export const DesktopQueryTargetTab = ({
  options = [
    { label: '个人', value: 'user' },
    { label: '团队', value: 'team' }
  ],
  value = 'user',
  onChange,
  style = {}
}) => {
  const { t } = useTranslation()
  // const location = useLocation()
  
  return (
    <StartFlex
        height="30px"
        width="auto"
        borderRadius="6px"
        bg="#F6F9FE"
        margin="5px 0"
        style={style}
    >
        {options.map((s, i) => {
          const active = value === s.value
          return (
              <CenterFlex
                  key={i}
                  width="82px"
                  fontSize="14px"
                  color={active ? '#fff' : '#575E71'}
                  bg={active ? 'active' : ''}
                  style={{ cursor: 'pointer' }}
                  active={active}
                  borderRadius="6px"
                  onClick={() => {
                      onChange && onChange(s.value)
                  }}
              >
                  {t(s.label)}
              </CenterFlex>
          )
        })}
    </StartFlex>
  )
}
