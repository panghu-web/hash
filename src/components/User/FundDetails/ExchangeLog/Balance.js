import React, { useState, Fragment, useMemo } from 'react'
import styled from 'styled-components'
import { Toast } from 'antd-mobile'
import { CenterFlex, StartFlex, BetweenFlex, Text } from 'components/El'
import { CURRENCY_UNIT2 } from 'enum'
import { formatDateTime, formatExcItem, copyTextToClipboard, formatAccount, filterByOrderNoAndType } from 'utils'
import { useTranslation } from 'react-i18next'
import { fetchExchangeTeamLogs } from 'slices/withdrawal'
import { useLocation } from '@reach/router'
import { parse } from 'query-string'
import { ListLoading } from 'components/Loading'
import {
  NoData,
  TypeFilter,
  TimeFilter,
  CurrencyFilter,
  TextInputFilter,
  MobileQueryTargetTab,
  timeList,
  useFilter
} from 'components/Filter'
import CurrencyIcon from 'components/CurrencyIcon'
import Icon2 from 'components/IconFont2'
import { navigate } from '@reach/router'
import { useSelector } from 'react-redux'

const Ellipsis = styled(Text)`
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
`

const typeMap = {
  'u_to_c': 'USDT >> CNY',
  'u_to_t': 'USDT >> TRX',
  'c_to_u': 'CNY >> USDT',
  'c_to_t': 'CNY >> TRX',
  't_to_u': 'TRX >> USDT',
  't_to_c': 'TRX >> CNY',
  'c_to_u_c_flow': 'CNY >> USDT',
  't_to_u_c_flow': 'TRX >> USDT',
  'u_to_cg.b': 'U>>C(固):增加',
  'u_to_cg': 'U>>C(固):扣减',
  'c_to_ug.b': 'C>>U(固):增加',
  'c_to_ug': 'C>>U(固):扣减',
  'cg_to_u.b': 'C(固)>>U:增加',
  'cg_to_u': 'C(固)>>U:扣减',
  'ug_to_c.b': 'U(固)>>C:增加',
  'ug_to_c': 'U(固)>>C:扣减'
}
const typeMaps = {
  'u_to_c': 'USDT >> CNY',
  'u_to_t': 'USDT >> TRX',
  'c_to_u': 'CNY >> USDT',
  'c_to_t': 'CNY >> TRX',
  't_to_u': 'TRX >> USDT',
  't_to_c': 'TRX >> CNY',
  'u_to_c.b': 'CNY >> USDT',
  'c_to_u.b': 'USDT >> CNY',
  'c_to_u_c_flow': 'CNY >> USDT',
  't_to_u_c_flow': 'TRX >> USDT',
  'u_to_cg.b': 'USDT >> CNY',
  'u_to_cg': 'USDT >> CNY',
  'c_to_ug.b': 'CNY >> USDT',
  'c_to_ug': 'CNY >> USDT',
  'cg_to_u.b': 'CNY >> USDT',
  'cg_to_u': 'CNY >> USDT',
  'ug_to_c.b': 'USDT >> CNY',
  'ug_to_c': 'USDT >> CNY'
}

const typesMap = {
  'u_to_c': '余额兑换',
  'u_to_t': '余额兑换',
  'c_to_u': '余额兑换',
  'c_to_t': '余额兑换',
  't_to_u': '余额兑换',
  't_to_c': '余额兑换',
  'c_to_u_c_flow': '佣金兑换',
  't_to_u_c_flow': '佣金兑换',
  'cg_to_u': '取出固率',
  'cg_to_u.b': '取出固率',
  'ug_to_c': '取出固率',
  'ug_to_c.b': '取出固率',
  'u_to_cg': '存入固率',
  'u_to_cg.b': '存入固率',
  'c_to_ug': '存入固率',
  'c_to_ug.b': '存入固率',
}
const typeArr = Object.keys(typeMap)
//类型
const typeList = [
  {
    name: '全部方式',
    label: '全部',
    value: typeArr
  },
  ...typeArr.map(k => ({
    label: typeMap[k],
    value: k
  }))
]

// const directionMap = {
//   OUT: '余额转账'
// }

const ResultItem = ({ item, user }) => {
  const { t } = useTranslation()
  const { currency, created, amount, type, username, extra = {} } = item
  const { from_currency, exchange_rate, to_currency } = formatExcItem(item, 'balance')
  return(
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
          <Text color="#575e71" fontSize="14px">{formatAccount(username || user.username)}</Text>
          <StartFlex
            width="auto"
            height="auto"
            maxWidth="50%"
            onClick={() => {
              copyTextToClipboard(item.order_no)
              Toast.success(t('复制成功'))
            }}
          >
            <Ellipsis maxWidth="80%" fontSize="12px" color="#575e71">{item.order_no}</Ellipsis>
            <Icon2 className="icon-copy1" style={{ color: '#5180f6', fontSize: 12, marginLeft: 6 }}/>
          </StartFlex>
          <Text
            color="active"
            fontSize="12px"
            ml="10px"
            onClick={() => {
              navigate('/user/exchange_details', { state: { item, type: 'balance' } })
            }}
          >{t('详情')}</Text>
        </BetweenFlex>
        <BetweenFlex height="auto" padding="10px 0 0 0">
          <Text color="#575e71" fontSize="12px">
            {item.log_type === 'transfer' ? '转账兑换' : typesMap[item?.type]} {typeMaps[type]}
          </Text>
          <StartFlex width="auto" height="auto">
            <CurrencyIcon type={to_currency} width="14px" height="auto" />
            <Text fontSize="12px" color="active" fontWeight="600" ml="6px">{extra?.ex_amount}</Text>
          </StartFlex>
        </BetweenFlex>
        <BetweenFlex height="auto">
          <Text fontSize="12px" color="#aab7cf">
            {t('兑换')} {Math.abs(amount)} {CURRENCY_UNIT2[currency]}
          </Text>
          <Text fontSize="12px" color="#24b3a2">
            {t(`成功`)}
          </Text>
        </BetweenFlex>
        <BetweenFlex height="auto" padding="0 0 8px 0">
          <Text fontSize="12px" color="#aab7cf">{formatDateTime(created)}</Text>
          <Text fontSize="12px" color="#aab7cf">
            1 {CURRENCY_UNIT2[from_currency]} ≈ {exchange_rate}{CURRENCY_UNIT2[to_currency]}
          </Text>
        </BetweenFlex>
      </StartFlex>
    )
}

const Filter = props => {
  const { filters, setFilterValue } = props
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
        <TypeFilter
          {...props}
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
          typeList={typeList}
          width="29%"
          top="138px"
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
const Result = ({ res }) => {
  const user = useSelector(state => state.user)
  const { data = [] } = res
  return (
    <>
      {data.map((s, i) => (
        <ResultItem key={i} item={s} user={user} />
      ))}
    </>
  )
}
export default () => {
  const { t } = useTranslation()
  const location = useLocation()
  const { type } = parse(location.search)
  const state = useFilter({
    action: fetchExchangeTeamLogs,
    initialFilters: {
      created_dr: timeList[0]?.value,
      t_type: 'user',
      sub_agent_name: null,
      order_on: null,
      ...(type ? { type } : { type_in: typeList?.[0]?.value })
    }
  })
  const { list, isFetching } = state
  const dataList = useMemo(() => {
    return filterByOrderNoAndType(list)
  }, [list])
  return (
    <Fragment>
      <Filter {...state} />
      <Result res={{ data: dataList }} />
      {isFetching && (
        <CenterFlex height="100px" color="#aab7cf" fontSize="14px">
          {t('正在加载')}...
        </CenterFlex>
      )}
      {dataList.length === 0 && <NoData />}
      {isFetching && <ListLoading />}
    </Fragment>
  )
}
