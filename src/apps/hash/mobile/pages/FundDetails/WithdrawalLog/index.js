import React, { useState } from 'react'
import { CenterFlex, StartFlex, BetweenFlex, Text } from 'components/El'
import { CURRENCY_UNIT } from 'enum'
import { formatDateTime } from 'utils'
import { useTranslation } from 'react-i18next'
import { fetchWithdrawalsList } from 'slices/withdrawal'
import { ListLoading } from 'components/Loading'
import {
  NoData,
  CurrencyFilter,
  StatusFilter,
  TimeFilter,
  timeList,
  useFilter
} from 'components/Filter'
import CurrencyIcon from 'components/CurrencyIcon'

const tabData = {
  balance: { label: '余额提现', value: 'balance' },
  c_flow: { label: '佣金提现', value: 'c_flow' }
}
const statusMap = {
  pending: '申请中',
  paying: '付款中',
  waiting_scheduled: '提款中',
  deny: '失败',
  approved: '提现中',
  scheduled: '提现中',
  settled: '提现成功',
  waiting_pay: '待出款'
}
//提现明细状态
const statusList = [
  { name: '全部状态', label: '全部', value: null },
  ...Object.keys(statusMap).map(k => ({
    label: statusMap[k],
    value: k
  }))
]
const statusColorsMap = {
  pending: '#ef9d23',
  paying: '#ef9d23',
  waiting_scheduled: '#ef9d23',
  deny: '#ff3636',
  settled: '#24b3a2',
  approved: '#ef9d23',
  scheduled: '#ef9d23',
  waiting_pay: '#ef9d23'
}
const WithdrawalResultItem = ({
  currency,
  created,
  amount,
  status,
  description,
  withdrawalType
}) => {
  const { t } = useTranslation()
  return (
    <BetweenFlex
      flexDirection="column"
      padding="10px"
      mb="10px"
      bg="#fff"
      borderRadius="8px"
      // height="54px"
      style={{ boxShadow: '0 0 12px 0 #cfdff0' }}
    >
      <BetweenFlex>
        <CenterFlex flexDirection="column" width="36px">
          <CurrencyIcon type={currency} width="20px" height="auto" />
          <Text fontSize="12px" color="#aab7cf" mt="3px">
            {CURRENCY_UNIT[`${currency}`]}
          </Text>
        </CenterFlex>
        <BetweenFlex
          flexDirection="column"
          ml="5px"
          style={{ alignItems: 'flex-start', flex: 1 }}
        >
          <Text fontSize="14px" color="#6476a0">
            {t(tabData[withdrawalType]?.label)}
          </Text>
          <Text mt="7px" fontSize="12px" color="#aab7cf">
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
          <Text mt="7px" fontSize="12px" color={statusColorsMap[status]}>
            {t(statusMap[status])}
          </Text>
        </BetweenFlex>
      </BetweenFlex>
      {description && status === 'deny' && (
        <BetweenFlex mt="5px" style={{ paddingLeft: '40px' }}>
          <Text fontSize="10px" color="#aab7cf">
            失败原因：{description}
          </Text>
        </BetweenFlex>
      )}
      {['approved', 'scheduled'].includes(status) && (
        <StartFlex mt="5px" style={{ justifyContent: 'flex-end' }}>
          <Text fontSize="10px" color="#aab7cf">
            预计2小时左右到账
          </Text>
        </StartFlex>
      )}
    </BetweenFlex>
  )
}

const WithdrawalFilter = ({ withdrawalType, ...props }) => {
  const [dropdownVisible, setDropdownVisible] = useState(false)
  const [currentType, setCurrentType] = useState('')
  return (
    <StartFlex
      flexDirection="column"
      bg="#fff"
      height="auto"
      padding="5px 0"
      maxWidth="500px"
      style={{ position: 'fixed', top: '72px', zIndex: 1 }}
    >
      <BetweenFlex height="auto" padding="0 10px">
        <CurrencyFilter
          {...props}
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
          top="100px"
        />
        <StatusFilter
          {...props}
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
          statusList={statusList}
          top="100px"
        />
        <TimeFilter
          {...props}
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
          top="100px"
        />
      </BetweenFlex>
    </StartFlex>
  )
}
const WithdrawalResult = ({ res, withdrawalType }) => {
  const { data = [] } = res
  return (
    <>
      {data.map((s, i) => (
        <WithdrawalResultItem key={i} {...s} withdrawalType={withdrawalType} />
      ))}
    </>
  )
}
const WithdrawalLog = () => {
  const { t } = useTranslation()
  const state = useFilter({
    action: fetchWithdrawalsList,
    initialFilters: {
      created_dr: timeList[0]?.value,
      w_type: 'balance'
    }
  })
  const { list, isFetching } = state

  return (
    <StartFlex flexDirection="column" padding="10px" height="auto">
      <WithdrawalFilter {...state} withdrawalType={'balance'} />
      <WithdrawalResult res={{ data: list }} withdrawalType={'balance'} />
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
export default WithdrawalLog
