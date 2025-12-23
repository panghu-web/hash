import React, { useState, useCallback, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation } from '@reach/router'
import {
  CURRENCY_UNIT,
  CURRENCY_RECORD_FIELDS,
  THIRD_GAME_PLATFORM_MAP
} from 'enum'
import { StartFlex, CenterFlex, BetweenFlex, Text } from 'components/El'
import { fetchTeamGamingBets } from 'slices/games'
import { fetchUserTeamBetGamesTotal } from 'slices/bets'
import { useDispatch } from 'react-redux'
import { Toast } from 'antd-mobile'
import { ListLoading } from 'components/Loading'
import {
  NoData,
  StatusFilter,
  TimeFilter,
  timeList,
  useFilter,
  TeamFilter,
  CurrencyFilter
} from 'components/Filter'
import CurrencyIcon from 'components/CurrencyIcon'
import { parse } from 'query-string'
import { GamingBetSimpleCom } from 'components/BetDetails'

const statusMap = {
  0: '下注中',
  1: '下注成功',
  2: '赢',
  3: '和',
  4: '输',
  5: '取消',
  6: '过期',
  7: '追单取消',
  8: '无效',
  9: '拒绝'
}
const statusList = [
  { name: '全部状态', label: '全部', value: null },
  ...Object.keys(statusMap).map(s => ({
    label: statusMap[s],
    value: [s]
  }))
]

const platformList = [
  { label: '全部平台', value: null },
  ...Object.keys(THIRD_GAME_PLATFORM_MAP).map(s => ({
    label: THIRD_GAME_PLATFORM_MAP[s],
    value: s
  }))
]
const Filter = props => {
  const { QueryTargetTab = null } = props
  const [dropdownVisible, setDropdownVisible] = useState(false)
  const [currentType, setCurrentType] = useState('')
  return (
    <StartFlex
      flexDirection="column"
      height="auto"
      padding="0 10px"
      bg="#fff"
      maxWidth="500px"
      style={{ position: 'fixed', top: '64px', zIndex: 1 }}
    >
      <BetweenFlex height="auto" pt="5px">
        {QueryTargetTab}
        <CurrencyFilter
          {...props}
          top="100px"
          width="30%"
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
        />
        <StatusFilter
          {...props}
          TYPE="status_in"
          top="100px"
          width="30%"
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
          statusList={statusList}
        />
        <TeamFilter
          {...props}
          top="100px"
          width="auto"
          accountField="sub_agent_name"
          isTeam={true}
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
        />
      </BetweenFlex>
      <BetweenFlex height="auto" padding="5px 0">
        <StatusFilter
          {...props}
          top="134px"
          width="49%"
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
          statusList={platformList}
          TYPE="platform"
        />
        <TimeFilter
          {...props}
          unit=" 00:00:00"
          timeFiled="bet_time_dr"
          top="134px"
          width="49%"
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
        />
      </BetweenFlex>
    </StartFlex>
  )
}

const Result = ({ res }) => {
  const { data = [] } = res
  return (
    <>
      {data.map((s, i) => (
        <GamingBetSimpleCom key={i} item={s} modelType="web" isTeam={true} />
      ))}
    </>
  )
}

const Total = ({ total }) => {
  const { t } = useTranslation()
  return (
    <StartFlex height="auto" flexDirection="column">
      <BetweenFlex height="16px">
        <StartFlex width="15%" pl="10px">
          <Text color="#6476a0" fontSize="11px">
            {t('币种')}
          </Text>
        </StartFlex>
        <CenterFlex width="35%">
          <Text color="#6476a0" fontSize="11px">
            {t('总投注(单)')}
          </Text>
        </CenterFlex>
        <CenterFlex width="35%">
          <Text color="#6476a0" fontSize="11px">
            {t('有效投注')}
          </Text>
        </CenterFlex>
        <StartFlex width="15%" justifyContent="flex-end">
          <Text color="#6476a0" fontSize="11px">
            {t('输赢总计')}
          </Text>
        </StartFlex>
      </BetweenFlex>
      {Object.keys(CURRENCY_UNIT).map((s, i) => {
        return (
          <BetweenFlex height="16px" key={i}>
            <StartFlex width="15%">
              <CurrencyIcon type={s} width="12px" height="auto" />
              <Text color="#575e71" fontSize="11px" fontWeight="500" ml="3px">
                {CURRENCY_UNIT[s]}
              </Text>
            </StartFlex>
            <CenterFlex width="35%">
              <Text color="active" fontSize="11px" fontWeight="500">
                {total?.[CURRENCY_RECORD_FIELDS?.[s]?.total_bets] || 0}
              </Text>
            </CenterFlex>
            <CenterFlex width="35%">
              <Text color="active" fontSize="11px" fontWeight="500">
                {total?.[CURRENCY_RECORD_FIELDS?.[s]?.valid_amount] || 0}
              </Text>
            </CenterFlex>
            <StartFlex width="15%" justifyContent="flex-end">
              <Text
                color={
                  total?.[CURRENCY_RECORD_FIELDS?.[s]?.net_amount] > 0
                    ? '#25b3a2'
                    : '#ff3636'
                }
                fontSize="11px"
                fontWeight="500"
              >
                {total?.[CURRENCY_RECORD_FIELDS?.[s]?.net_amount] > 0
                  ? '+'
                  : ''}
                {total?.[CURRENCY_RECORD_FIELDS?.[s]?.net_amount] || 0}
              </Text>
            </StartFlex>
          </BetweenFlex>
        )
      })}
    </StartFlex>
  )
}

const platform_in = Object.keys(THIRD_GAME_PLATFORM_MAP).map(s => s)

export default ({ QueryTargetTab = null }) => {
  const { t } = useTranslation()
  const location = useLocation()
  const { game_name } = parse(location.search)
  const state = useFilter({
    action: fetchTeamGamingBets,
    timeFiled: 'bet_time_dr',
    initialFilters: {
      platform_in,
      ...(game_name ? { platform: game_name } : {}),
      bet_time_dr: timeList[0]?.value
    }
  })
  const { list, isFetching, filters } = state
  const [total, setTotal] = useState({})
  const dispatch = useDispatch()
  const fetchTotal = useCallback(() => {
    const params = {
      filters: {
        date_dr: filters.bet_time_dr,
        game_name_in: platform_in,
        ...(filters.platform ? { game_name: filters.platform } : {})
      }
    }
    dispatch(fetchUserTeamBetGamesTotal(params))
      .then(res => {
        setTotal(res.data?.[0] || {})
      })
      .catch(e => {
        Toast.fail(e.message, 1.5)
      })
  }, [filters, dispatch])

  useEffect(() => {
    fetchTotal()
  }, [fetchTotal])
  return (
    <>
      <StartFlex flexDirection="column" padding="10px" height="auto" mt="85px">
        <Filter {...state} QueryTargetTab={QueryTargetTab} />
        <Total total={total} />
        <Result res={{ data: list }} filters={filters} />
        {isFetching && (
          <CenterFlex height="100px" color="#aab7cf" fontSize="14px">
            {t('正在加载')}...
          </CenterFlex>
        )}
        {list.length === 0 && <NoData />}
        {isFetching && <ListLoading />}
      </StartFlex>
    </>
  )
}
