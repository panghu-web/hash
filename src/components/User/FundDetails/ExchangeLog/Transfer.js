import React, { useState, Fragment } from 'react'
import { CenterFlex, StartFlex, BetweenFlex, Text } from 'components/El'
import { CURRENCY_UNIT } from 'enum'
import { formatDateTime } from 'utils'
import { useTranslation } from 'react-i18next'
import { fetchExchangeTransferLogs } from 'slices/withdrawal'
import { useLocation } from '@reach/router'
import { parse } from 'query-string'
import { useSelector } from 'react-redux'
import { ListLoading } from 'components/Loading'
import {
  NoData,
  StatusFilter,
  TimeFilter,
  timeList,
  useFilter
} from 'components/Filter'
import CurrencyIcon from 'components/CurrencyIcon'
import Icon from 'components/IconFont'
import { navigate } from '@reach/router'

const statusMap = {
  '0': '待兑换',
  '1': '兑换成功',
  '2': '兑换失败',
  '3': '拒绝兑换',
  '4': '退回本金',
  '5': '自动兑换中',
  '6': '退回失败'
}
const statusColorMap = {
  '0': '#ef9d23',
  '1': '#24b3a2',
  '2': '#ff3636',
  '3': '#ff3636',
  '4': 'active',
  '5': '#ef9d23',
  '6': '#ff3636'
}

const typeMap = {
  0: 'USDT >> TRX',
  1: 'TRX >> USDT'
}
const typeArr = Object.keys(typeMap)
//类型
const statusList = [
  {
    name: '全部方式',
    label: '全部',
    value: null
  },
  ...typeArr.map(k => ({
    label: typeMap[k],
    value: k
  }))
]

const ResultItem = ({ item }) => {
  const {
    currency,
    created,
    amount,
    settled_currency,
    settled_amount,
    status
  } = item
  const { t } = useTranslation()
  return (
    <BetweenFlex
      padding="10px"
      mb="10px"
      bg="#fff"
      borderRadius="8px"
      height="auto"
      style={{ boxShadow: '0 0 12px 0 #cfdff0' }}
      onClick={e => {
        navigate('/user/exchange_details', {
          state: { item, type: 'transfer' }
        })
      }}
    >
      <CenterFlex flexDirection="column" width="36px">
        <CurrencyIcon type={currency} width="20px" height="auto" />
        <Text fontSize="12px" color="#aab7cf" mt="4px">
          {CURRENCY_UNIT[`${currency}`]}
        </Text>
      </CenterFlex>
      <BetweenFlex
        flexDirection="column"
        ml="5px"
        style={{ alignItems: 'flex-start', flex: 1 }}
      >
        <Text fontSize="14px" color="#575e71">
          {CURRENCY_UNIT[currency]} {'>>'} {CURRENCY_UNIT[settled_currency]}
        </Text>
        <Text fontSize="12px" color="#aab7cf" lineHeight="24px">
          {t('兑换')} {Math.abs(amount)} {CURRENCY_UNIT[currency]}
        </Text>
        <Text fontSize="12px" color="#aab7cf">
          {formatDateTime(created)}
        </Text>
      </BetweenFlex>
      <BetweenFlex
        flexDirection="column"
        width="auto"
        style={{ alignItems: 'flex-end' }}
      >
        <Text fontSize="12px" color="active" fontWeight="600">
          {settled_amount}
        </Text>
        <Text fontSize="12px" color="#aab7cf" lineHeight="26px">
          {t('转账兑换')}
        </Text>
        <Text fontSize="12px" color={statusColorMap[status]}>
          {t(statusMap[status])}
        </Text>
      </BetweenFlex>
      <CenterFlex width="auto" ml="10px">
        <Icon
          className={'icon-fanhui'}
          color="#dce5f5"
          style={{ fontSize: '12px', transform: 'rotate(180deg)' }}
        />
      </CenterFlex>
    </BetweenFlex>
  )
}
const Filter = props => {
  const [dropdownVisible, setDropdownVisible] = useState(false)
  const [currentType, setCurrentType] = useState('')
  return (
    <StartFlex
      flexDirection="column"
      bg="#fff"
      height="auto"
      padding="5px 0"
      maxWidth="500px"
      style={{ position: 'fixed', top: '105px', zIndex: 1 }}
    >
      <BetweenFlex height="auto" padding="0 10px">
        <StatusFilter
          {...props}
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
          TYPE={'currency'}
          statusList={statusList}
          width="49%"
          top="138px"
        />
        <TimeFilter
          {...props}
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
          width="49%"
          top="138px"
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
        <ResultItem key={i} item={s} />
      ))}
    </>
  )
}
export default () => {
  const { t } = useTranslation()
  const location = useLocation()
  const { currency } = parse(location.search)
  const { address } = useSelector(state => state.user)
  const state = useFilter({
    action: fetchExchangeTransferLogs,
    initialFilters: {
      created_dr: timeList[0]?.value,
      ...(currency !== undefined ? { currency } : {}),
      ...(address ? { address } : {})
    }
  })
  const { list, isFetching } = state
  return (
    <Fragment>
      <Filter {...state} />
      <Result res={{ data: list }} />
      {isFetching && (
        <CenterFlex height="100px" color="#aab7cf" fontSize="14px">
          {t('正在加载')}...
        </CenterFlex>
      )}
      {list.length === 0 && <NoData />}
      {isFetching && <ListLoading />}
    </Fragment>
  )
}
