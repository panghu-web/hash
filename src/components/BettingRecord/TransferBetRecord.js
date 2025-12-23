import React, { useEffect, useState, useCallback } from 'react'
import { CenterFlex, StartFlex, BetweenFlex, Text } from 'components/El'
import { CURRENCY_UNIT } from 'enum'
import { useTranslation } from 'react-i18next'
import { fetchBets, fetchBetToal } from 'slices/hash'
import { useSelector, useDispatch } from 'react-redux'
import { Toast } from 'antd-mobile'
import { ListLoading } from 'components/Loading'
import {
  NoData,
  CurrencyFilter,
  StatusFilter,
  TimeFilter,
  timeList,
  useFilter
} from 'components/Filter'
import { BetDetailsCom } from 'components/BetDetails'
import CurrencyIcon from 'components/CurrencyIcon'

//提现明细状态
const statusList = [
  { name: '全部状态', label: '全部', value: null },
  { name: '中奖', label: '中奖', value: [2] },
  { name: '未中奖', label: '未中奖', value: [3, 4] }
]
//币种
const currencyList = [
  { name: '全部币种', label: '全部', value: null },
  ...['0', '1'].map(s => ({
    label: CURRENCY_UNIT[s],
    value: s
  }))
]
const ResultItem = ({ item, tabKey }) => {
  return <BetDetailsCom modelType={tabKey} item={item} />
}
const Filter = props => {
  const [dropdownVisible, setDropdownVisible] = useState(false)
  const [currentType, setCurrentType] = useState('')
  return (
    <BetweenFlex
      height="auto"
      padding="5px 10px 0"
      maxWidth="500px"
      style={{ position: 'fixed', top: '72px', zIndex: 1 }}
    >
      <CurrencyFilter
        {...props}
        currencyList={currencyList}
        dropdownVisible={dropdownVisible}
        setDropdownVisible={setDropdownVisible}
        currentType={currentType}
        setCurrentType={setCurrentType}
      />
      <StatusFilter
        {...props}
        TYPE="status_in"
        dropdownVisible={dropdownVisible}
        setDropdownVisible={setDropdownVisible}
        currentType={currentType}
        setCurrentType={setCurrentType}
        statusList={statusList}
      />
      <TimeFilter
        {...props}
        timeFiled="bet_time_dr"
        dropdownVisible={dropdownVisible}
        setDropdownVisible={setDropdownVisible}
        currentType={currentType}
        setCurrentType={setCurrentType}
      />
    </BetweenFlex>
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

const TransferBetRecord = ({ gameItem, tabKey }) => {
  const { t } = useTranslation()
  const { game_name } = gameItem
  const { address } = useSelector(state => state.user)
  const state = useFilter({
    action: fetchBets,
    timeFiled: 'bet_time_dr',
    initialFilters: {
      address,
      game_name,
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
        address: filters.address,
        game_name: filters.game_name
      }
    }
    dispatch(fetchBetToal(params))
      .then(res => {
        setTotal(res.data || [])
      })
      .catch(e => {
        Toast.fail(e.message, 1.5)
      })
  }, [filters, dispatch])
  useEffect(() => {
    fetchTotal()
  }, [fetchTotal])
  return (
    <StartFlex flexDirection="column" padding="10px" height="auto">
      <Filter {...state} />
      <Total total={total} filters={filters} />
      <Result res={{ data: list }} gameItem={gameItem} tabKey={tabKey} />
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
export default TransferBetRecord
