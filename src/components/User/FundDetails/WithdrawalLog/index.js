import React, { useState, useMemo } from 'react'
import { CenterFlex, StartFlex, BetweenFlex, Text, Button } from 'components/El'
// import { CURRENCY_UNIT } from 'enum'
import { Toast } from 'antd-mobile'
import { navigate } from '@reach/router'
import { formatDateTime, copyTextToClipboard, formatAccount } from 'utils'
import { useTranslation } from 'react-i18next'
// import { useLocation } from '@reach/router'
// import { useDispatch } from 'react-redux'
// import { parse } from 'query-string'
import { fetchRechargeTeamLog } from 'slices/recharge'
// import { setResultData } from 'slices/withdrawal'
import { ListLoading } from 'components/Loading'
import {
  NoData,
  CurrencyFilter,
  StatusFilter,
  TimeFilter,
  TextInputFilter,
  MobileQueryTargetTab,
  timeList,
  useFilter
} from 'components/Filter'
import CurrencyIcon from 'components/CurrencyIcon'
import Icon2 from 'components/IconFont2'
import useWithdrawalStatus from 'hooks/useWithdrawalStatus'

// const tabData = {
//   balance: { label: '余额提现', value: 'balance' },
//   c_flow: { label: '佣金提现', value: 'c_flow' }
// }
const statusMap = {
  pending: '申请中',
  paying: '付款中',
  waiting_scheduled: '提现中',
  waiting_claim: '提现中',
  deny: '失败',
  cancel: '取消',
  approved: '提现中',
  scheduled: '提现中',
  auto_reviewing: '提现中',
  settled: '提现成功',
  waiting_pay: '待出款'
}
const rechargeMap = {
  pending: '等待到账',
  settled: '成功',
  canceled: '取消',
  approved: '成功',
  reviewing: '等待到账',
  denied: '取消',
  expired: '失效',
  failed: '失败'
}

// 充提明细状态
const statusList = [
  { name: '全部状态', label: '全部', value: null },
  {
    name: '充值成功',
    label: '充值成功',
    value: { status: 'settled', search_type: 'recharge' }
  },
  {
    name: '充值等待到账',
    label: '充值等待到账',
    value: { status: 'pending', search_type: 'recharge' }
  },
  {
    name: '充值取消',
    label: '充值取消',
    value: { status: 'canceled', search_type: 'recharge' }
  },
  {
    name: '余额提款成功',
    label: '余额提款成功',
    value: { status: 'settled', search_type: 'withdraw', w_type: 'balance' }
  },
  {
    name: '余额提现中',
    label: '余额提现中',
    value: { status: 'pending', search_type: 'withdraw', w_type: 'balance' }
  },
  {
    name: '余额资金退回',
    label: '余额资金退回',
    value: { status: 'canceled', search_type: 'withdraw', w_type: 'balance' }
  },
  {
    name: '佣金提款成功',
    label: '佣金提款成功',
    value: { status: 'settled', search_type: 'withdraw', w_type: 'c_flow' }
  },
  {
    name: '佣金提现中',
    label: '佣金提现中',
    value: { status: 'pending', search_type: 'withdraw', w_type: 'c_flow' }
  },
  {
    name: '佣金资金退回',
    label: '佣金资金退回',
    value: { status: 'canceled', search_type: 'withdraw', w_type: 'c_flow' }
  },
]
const statusColorsMap = {
  pending: '#ef9d23',
  paying: '#ef9d23',
  waiting_scheduled: '#ef9d23',
  waiting_claim: '#ef9d23',
  deny: '#ff3636',
  cancel: '#ff3636',
  failed: '#ff3636',
  expired: '#ff3636',
  settled: '#24b3a2',
  approved: '#ef9d23',
  scheduled: '#ef9d23',
  auto_reviewing: '#ef9d23',
  waiting_pay: '#ef9d23'
}
const WithdrawalResultItem = (props) => {
  // const dispatch = useDispatch()
  const { t } = useTranslation()
  const { loading, getWithdrawalsDetail, onCancelWithdrawal } = useWithdrawalStatus()
  const { currency, created, amount, status, description, w_type, order_no, bill_no, source, username, onFetchData } = props
  const typeText = useMemo(() => {
    if (source === 'recharge') return '充值'
    return w_type === 'balance' ? '余额提现' : '佣金提现'
  }, [source, w_type])
  const statusText = useMemo(() => {
    if (source === 'recharge') return rechargeMap[status]
    return statusMap[status]
  }, [source, status])
  return (
    <StartFlex
      flexDirection="column"
      height="auto"
      padding="0 12px"
      mb="10px"
      borderRadius="8px"
      bg="#fff"
    >
      <BetweenFlex
        height="auto"
        padding="8px 0"
        borderBottom="solid 1px #e7eaf9"
      >
        <Text color="#575e71" fontSize="14px">{formatAccount(username)}</Text>
        {source === 'withdraw' && (
          <BetweenFlex
            width="auto"
            height="auto"
          >
            {['pending', 'waiting_claim'].includes(status) && (
              <Button
                width="auto"
                height="auto"
                bg="#eee"
                fontSize="12px"
                color="#909fbb"
                padding="0 4px"
                borderRadius="4px"
                onClick={() => onCancelWithdrawal({ bill_no }, () => onFetchData && onFetchData())}
              >{t('取消')}</Button>
            )}

            <Button
              width="auto"
              height="auto"
              ml="18px"
              fontSize="12px"
              color="#5180f6"
              padding="0 4px"
              borderRadius="4px"
              disabled={loading}
              onClick={async () => {
                await getWithdrawalsDetail(bill_no)
                navigate('/user/withdrawal_details')
              }}
            >
              {t('详情')}
              <Icon2 className="icon-right" style={{ color: '#5180f6', fontSize: 10 }} />
            </Button>
          </BetweenFlex>
        )}

      </BetweenFlex>
      <BetweenFlex height="auto" padding="10px 0 0 0">
        <Text color="#575e71" fontSize="14px">{t(typeText)}</Text>
        <StartFlex width="auto" height="auto">
          <CurrencyIcon type={currency} width="14px" height="auto" />
          <Text fontSize="12px" color="active" fontWeight="600" ml="6px">{amount}</Text>
          <Text ml="8px" fontSize="12px" color={statusColorsMap[status]}>
            {t(statusText)}
          </Text>
        </StartFlex>
      </BetweenFlex>
      <BetweenFlex height="auto" padding="8px 0">
        <Text fontSize="12px" color="#aab7cf">{formatDateTime(created)}</Text>
        <StartFlex
          width="auto"
          height="auto"
          onClick={() => {
            copyTextToClipboard(order_no || bill_no)
            Toast.success(t('复制成功'))
          }}
        >
          <Text fontSize="12px" color="#575e71">{order_no || bill_no}</Text>
          <Icon2 className="icon-copy1" style={{ color: '#5180f6', fontSize: 14, marginLeft: 10 }} />
        </StartFlex>
      </BetweenFlex>
      {description && status === 'deny' && (
        <StartFlex height="auto" pb="10px">
          <Text fontSize="10px" color="#aab7cf">
            失败原因：{description}
          </Text>
        </StartFlex>
      )}
      {['approved', 'scheduled'].includes(status) && (
        <StartFlex height="auto" pb="10px">
          <Text fontSize="10px" color="#aab7cf">
            预计2小时左右到账
          </Text>
        </StartFlex>
      )}
    </StartFlex>
  )
}
const WithdrawalFilter = (props) => {
  const [dropdownVisible, setDropdownVisible] = useState(false)
  const [currentType, setCurrentType] = useState('')
  const { filters, setFilterValue } = props
  return (
    <StartFlex
      flexDirection="column"
      bg="#fff"
      height="auto"
      padding="5px 0"
      maxWidth="500px"
      style={{ position: 'fixed', top: '72px', zIndex: 1 }}
    >
      <BetweenFlex height="auto" padding="0 10px 5px">
        <MobileQueryTargetTab
          value={filters.t_type}
          onChange={(val) => {
            setFilterValue('t_type', val)
          }}
        />
      </BetweenFlex>
      <BetweenFlex height="auto" padding="0 10px">
        <CurrencyFilter
          {...props}
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
          width="29%"
          top="138px"
        />
        <StatusFilter
          {...props}
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
          statusList={statusList}
          width="29%"
          top="138px"
          isObject={true}
        />
        <TimeFilter
          {...props}
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
          width="29%"
          top="138px"
        />
        <TextInputFilter
          {...props}
          showKeyword={filters.t_type === 'team'}
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
          width="10%"
          top="138px"
        />
      </BetweenFlex>
    </StartFlex>
  )
}
const WithdrawalResult = ({ res, filters, onFetchData }) => {
  const { data = [] } = res
  return (
    <>
      {data.map((s, i) => (
        <WithdrawalResultItem
          key={i}
          {...s}
          filters={filters}
          onFetchData={onFetchData}
        />
      ))}
    </>
  )
}
const WithdrawalLog = () => {
  const { t } = useTranslation()
  // const location = useLocation()
  // const { subTab = 'balance' } = parse(location.search)
  const state = useFilter({
    action: fetchRechargeTeamLog,
    initialFilters: {
      created_dr: timeList[0]?.value,
      sub_agent_name: null,
      order_on: null,
      t_type: 'user'
    }
  })
  const { list, isFetching, filters, fetchData } = state
  return (
    <StartFlex flexDirection="column" padding="10px" height="auto">
      <WithdrawalFilter
        {...state}
      />
      <WithdrawalResult res={{ data: list }} filters={filters} onFetchData={() => fetchData('refresh')} />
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
