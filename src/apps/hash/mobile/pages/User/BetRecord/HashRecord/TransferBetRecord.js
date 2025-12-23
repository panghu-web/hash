import React, { useEffect, useState, useCallback, useMemo } from 'react'
import { CenterFlex, StartFlex, BetweenFlex, Text } from 'components/El'
import { CURRENCY_UNIT, hashQueryStatusList } from 'enum'
import { useTranslation } from 'react-i18next'
import { fetchBets, fetchBetToal } from 'slices/hash'
import { /*useSelector,*/ useDispatch, useSelector } from 'react-redux'
import { Toast } from 'antd-mobile'
import { ListLoading } from 'components/Loading'
import {
  NoData,
  CurrencyFilter,
  StatusFilter,
  TimeFilter,
  timeList,
  useFilter,
  TeamFilter,
  HashGameFilter
} from 'components/Filter'
import { HashBetSimpleCom } from 'components/BetDetails'
import CurrencyIcon from 'components/CurrencyIcon'
import { useLocation } from '@reach/router'
import { parse } from 'query-string'
import { getAllGameNames } from 'utils/utils'

//币种
const currencyList = [
  { name: '全部币种', label: '全部', value: null },
  ...['0', '1'].map(s => ({
    label: CURRENCY_UNIT[s],
    value: s
  }))
]
const ResultItem = ({ item, tabKey, isTeam = false }) => {
  return <HashBetSimpleCom modelType={tabKey} item={item} isTeam={isTeam} />
}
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
      style={{ position: 'fixed', top: '101px', zIndex: 1 }}
    >
      <BetweenFlex height="auto">
        {QueryTargetTab}
        <CurrencyFilter
          {...props}
          currencyList={currencyList}
          top="130px"
          width="30%"
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
        />
        <StatusFilter
          {...props}
          TYPE="status_in"
          top="130px"
          width="30%"
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
          statusList={hashQueryStatusList}
        />
        <TeamFilter
          {...props}
          top="130px"
          width="auto"
          accountField="sub_agent_name"
          isTeam={false}
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
        />
      </BetweenFlex>
      <BetweenFlex height="auto" padding="5px 0">
        <HashGameFilter
          {...props}
          top="164px"
          width="49%"
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
        />
        <TimeFilter
          {...props}
          unit=" 00:00:00"
          timeFiled="bet_time_dr"
          top="164px"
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
const Result = ({ res, tabKey }) => {
  const { data = [] } = res
  return (
    <>
      {data.map((s, i) => (
        <ResultItem key={i} item={s} tabKey={tabKey} />
      ))}
    </>
  )
}

const Total = ({ total, filters }) => {
  const { t } = useTranslation()
  return (
    <StartFlex height="auto" flexDirection="column" padding="0 0 10px">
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
      {['0', '1'].map(s => {
        const item = total.find(o => Number(o.currency) === Number(s)) || {}
        return (
          <BetweenFlex height="16px" key={s}>
            <StartFlex width="15%">
              <CurrencyIcon type={s} width="12px" height="auto" />
              <Text color="#575e71" fontSize="11px" fontWeight="500" ml="3px">
                {CURRENCY_UNIT[s]}
              </Text>
            </StartFlex>
            <CenterFlex width="35%">
              <Text color="active" fontSize="11px" fontWeight="500">
                {item?.bet_num || 0}
              </Text>
            </CenterFlex>
            <CenterFlex width="35%">
              <Text color="active" fontSize="11px" fontWeight="500">
                {item?.bet_amount || 0}
              </Text>
            </CenterFlex>
            <StartFlex width="15%" justifyContent="flex-end">
              <Text
                color={item?.net_amount > 0 ? '#25b3a2' : '#ff3636'}
                fontSize="11px"
                fontWeight="500"
              >
                {item?.net_amount > 0 ? '+' : ''}
                {item?.net_amount || 0}
              </Text>
            </StartFlex>
          </BetweenFlex>
        )
      })}
    </StartFlex>
  )
}

export default ({ QueryTargetTab = null }) => {
  const { t } = useTranslation()
  const { hashGameMap } = useSelector(state => state.hash)
  const game_name_in = useMemo(
    () => getAllGameNames(hashGameMap),
    [hashGameMap]
  )
  const location = useLocation()
  const { game_name } = parse(location.search)
  const state = useFilter({
    action: fetchBets,
    timeFiled: 'bet_time_dr',
    initialFilters: {
      ...(game_name ? { game_name } : {}),
      game_name_in,
      bet_time_dr: timeList[0]?.value
    }
  })
  const { list, isFetching, filters } = state
  const [total, setTotal] = useState([])
  const dispatch = useDispatch()
  const fetchTotal = useCallback(() => {
    const params = {
      filters: {
        bet_time_dr: filters.bet_time_dr,
        game_name_in,
        ...(filters.game_name ? { game_name: filters.game_name } : {})
      }
    }
    dispatch(fetchBetToal(params))
      .then(res => {
        setTotal(res.data || [])
      })
      .catch(e => {
        Toast.fail(e.message, 1.5)
      })
  }, [filters, dispatch, game_name_in])
  useEffect(() => {
    fetchTotal()
  }, [fetchTotal])
  return (
    <StartFlex flexDirection="column" padding="10px" height="auto" mt="110px">
      <Filter {...state} QueryTargetTab={QueryTargetTab} />
      <Total total={total} filters={filters} />
      <Result res={{ data: list }} tabKey={'transfer'} />
      {isFetching && (
        <CenterFlex height="100px" color="#aab7cf" fontSize="14px">
          {t('正在加载...')}
        </CenterFlex>
      )}
      {list.length === 0 && <NoData />}
      {isFetching && <ListLoading />}
    </StartFlex>
  )
}
