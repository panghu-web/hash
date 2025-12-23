import React, { useState } from 'react'
import { CenterFlex, StartFlex, BetweenFlex, Text } from 'components/El'
import { ACTIVITY_NAME, CURRENCY_UNIT } from 'enum'
import { formatDateTime } from 'utils'
import { useTranslation } from 'react-i18next'
import { fetchRechargeLog } from 'slices/recharge'
import { ListLoading } from 'components/Loading'
import Icon from 'components/IconFont'
import {
  NoData,
  CurrencyFilter,
  StatusFilter,
  TimeFilter,
  timeList,
  useFilter
} from 'components/Filter'
import { navigate } from '@reach/router'
import CurrencyIcon from 'components/CurrencyIcon'

const showMap = {
  pending: '等待到账',
  settled: '成功',
  canceled: '取消',
  approved: '成功',
  reviewing: '等待到账',
  denied: '取消'
}
//提现明细状态
const statusList = [
  {
    name: '全部状态',
    label: '全部',
    value: null
  },
  {
    name: '充值等待到账',
    label: '充值等待到账',
    value: { status: 'pending', search_type: 'recharge' }
  },
  {
    name: '充值成功',
    label: '充值成功',
    value: { status: 'settled', search_type: 'recharge' }
  },
  {
    name: '充值取消',
    label: '充值取消',
    value: { status: 'canceled', search_type: 'recharge' }
  },
  {
    name: '活动等待到账',
    label: '活动等待到账',
    value: { status: 'pending', search_type: 'active' }
  },
  {
    name: '活动成功',
    label: '活动成功',
    value: { status: 'settled', search_type: 'active' }
  },
  {
    name: '活动取消',
    label: '活动取消',
    value: { status: 'canceled', search_type: 'active' }
  }
]
const statusColorsMap = {
  pending: '#ef9d23',
  settled: '#24b3a2',
  canceled: '#ff0000',
  approved: '#24b3a2',
  reviewing: '#ef9d23',
  denied: '#ff0000'
}
const ResultItem = ({ item }) => {
  const { currency, created, amount, status } = item
  const { t } = useTranslation()
  return (
    <BetweenFlex
      padding="10px"
      mb="10px"
      bg="#fff"
      borderRadius="8px"
      height="54px"
      style={{ boxShadow: '0 0 12px 0 #cfdff0' }}
      onClick={e => {
        navigate('/user/recharge_details', { state: { item } })
      }}
    >
      <CenterFlex flexDirection="column" width="36px">
        <CurrencyIcon type={currency} width="20px" height="auto" />
        <Text fontSize="12px" color="#aab7cf" mt="2px">
          {CURRENCY_UNIT[`${currency}`]}
        </Text>
      </CenterFlex>
      <BetweenFlex
        flexDirection="column"
        ml="5px"
        style={{ alignItems: 'flex-start', flex: 1 }}
      >
        <Text fontSize="14px" color="#6476a0">
          {ACTIVITY_NAME[item?.channel_name]
            ? `活动 - ${ACTIVITY_NAME[item?.channel_name]}`
            : '充值'}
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
          {amount}
        </Text>
        <Text fontSize="12px" color={statusColorsMap[status]}>
          {t(showMap[status])}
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
    <BetweenFlex
      height="auto"
      padding="5px 10px 0"
      maxWidth="500px"
      style={{ position: 'fixed', top: '72px', zIndex: 1 }}
    >
      <CurrencyFilter
        {...props}
        dropdownVisible={dropdownVisible}
        setDropdownVisible={setDropdownVisible}
        currentType={currentType}
        setCurrentType={setCurrentType}
      />
      <StatusFilter
        {...props}
        dropdownVisible={dropdownVisible}
        setDropdownVisible={setDropdownVisible}
        currentType={currentType}
        setCurrentType={setCurrentType}
        statusList={statusList}
        isObject={true}
      />
      <TimeFilter
        {...props}
        dropdownVisible={dropdownVisible}
        setDropdownVisible={setDropdownVisible}
        currentType={currentType}
        setCurrentType={setCurrentType}
      />
    </BetweenFlex>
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
const RechargeLog = () => {
  const { t } = useTranslation()
  const state = useFilter({
    action: fetchRechargeLog,
    initialFilters: {
      created_dr: timeList[0]?.value
    }
  })
  const { list, isFetching } = state
  return (
    <StartFlex flexDirection="column" padding="10px" height="auto">
      <Filter {...state} />
      <Result res={{ data: list }} />
      {isFetching && (
        <CenterFlex height="100px" color="#aab7cf" fontSize="14px">
          {t('正在加载')}...
        </CenterFlex>
      )}
      {list.length === 0 && <NoData />}
      {isFetching && <ListLoading />}
    </StartFlex>
  )
}
export default RechargeLog
