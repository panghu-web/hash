import React, { useState } from 'react'
import styled from 'styled-components'
import { Toast } from 'antd-mobile'
import { CenterFlex, StartFlex, BetweenFlex, Text } from 'components/El'
import { formatDateTime, copyTextToClipboard, maskAccount } from 'utils'
import { useTranslation } from 'react-i18next'
import { fetchAccountTeamLogs } from 'slices/withdrawal'
import { ListLoading } from 'components/Loading'
import {
  NoData,
  CurrencyFilter,
  TypeFilter,
  TimeFilter,
  TextInputFilter,
  MobileQueryTargetTab,
  timeList,
  useFilter
} from 'components/Filter'
import { useSelector } from 'react-redux'
import { navigate, useLocation } from '@reach/router'
import { parse } from 'query-string'
import CurrencyIcon from 'components/CurrencyIcon'
import Icon2 from 'components/IconFont2'
import {
  STATUSENUMS,
  LOGTYPEENUMS3,
  SOURCEENUMS3
} from 'components/EnvelopeCenter/components/EnvelopeForm/EnumData'

const Ellipsis = styled(Text)`
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
`
//类型
const typeList = [
  {
    name: '全部类型',
    label: '全部',
    value: [
      'transfer.balance',
      'transfer.balance.b',
      'transfer.c.balance',
      'transfer.c.balance.b',
      'red_packet.recv',
      'red_packet.send',
      'red_packet.back'
    ]
  },
  { label: '余额转出', value: 'transfer.balance' },
  { label: '余额转入', value: 'transfer.balance.b' },
  { label: '佣金转出', value: 'transfer.c.balance' },
  { label: '佣金转入', value: 'transfer.c.balance.b' },
  { label: '红包已发送', value: 'red_packet.send' },
  { label: '红包已领取', value: 'red_packet.recv' },
  { label: '红包已退回', value: 'red_packet.back' }
]

//type
const TypeMaps = {
  'transfer.balance': '余额转出',
  'transfer.balance.b': '余额转入',
  'transfer.c.balance': '佣金转出',
  'transfer.c.balance.b': '佣金转入'
}

// const DTypeMaps = {
//   'transfer.balance': '给',
//   'transfer.c.balance': '给',

//   'transfer.balance.b': '来自',
//   'transfer.c.balance.b': '来自'
// }

const uField = {
  'transfer.balance': 'to_username',
  'transfer.c.balance': 'to_username',
  'transfer.balance.b': 'from_username',
  'transfer.balance.c': 'from_username'
}

const ResultItem = ({ item }) => {
  const { t } = useTranslation()
  const user = useSelector(state => state.user)
  const { amount, created, currency, type, username } = item
  const isTransfer = [
    'transfer.balance',
    'transfer.balance.b',
    'transfer.c.balance',
    'transfer.c.balance.b'
  ].includes(item.type)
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
        <Text color="#575e71" fontSize="14px">
          {maskAccount(username || user.username)}
        </Text>
        <StartFlex
          width="auto"
          height="auto"
          maxWidth="50%"
          onClick={() => {
            copyTextToClipboard(item.order_no)
            Toast.success(t('复制成功'))
          }}
        >
          <Ellipsis maxWidth="80%" fontSize="12px" color="#575e71">
            {item.order_no}
          </Ellipsis>
          <Icon2
            className="icon-copy1"
            style={{ color: '#5180f6', fontSize: 12, marginLeft: 6 }}
          />
        </StartFlex>
        {isTransfer && (
          <Text
            color="active"
            fontSize="14px"
            ml="10px"
            onClick={() => {
              navigate('/user/transfer_details', { state: { item } })
            }}
          >
            {t('详情')}
          </Text>
        )}
      </BetweenFlex>
      <BetweenFlex height="auto" padding="10px 0 0 0">
        {isTransfer && (
          <Text color="#575e71" fontSize="14px">
            {maskAccount(item?.extra?.[uField[type]])}
            {t(TypeMaps[type])}
          </Text>
        )}
        {!isTransfer && (
          <Text color="#575e71" fontSize="14px">
            {SOURCEENUMS3[item.extra?.recv_source]}
            {LOGTYPEENUMS3[item?.type]}
          </Text>
        )}

        <StartFlex width="auto" height="auto">
          <CurrencyIcon type={currency} width="14px" height="auto" />
          <Text fontSize="12px" color="active" fontWeight="600" ml="6px">
            {amount}
          </Text>
        </StartFlex>
      </BetweenFlex>
      <BetweenFlex height="auto" padding="4px 0">
        <Text fontSize="12px" color="#aab7cf">
          {formatDateTime(created)}
        </Text>
        <Text fontSize="12px" color="#24b3a2">
          {STATUSENUMS[item.status] || '成功'}
        </Text>
      </BetweenFlex>
      {item.extra?.link && (
        <BetweenFlex height="auto" padding="4px 0">
          <Text fontSize="12px" color="active">
            {item.extra?.link || ''}
          </Text>
        </BetweenFlex>
      )}
    </StartFlex>
  )
}
const Filter = props => {
  const [dropdownVisible, setDropdownVisible] = useState(false)
  const [currentType, setCurrentType] = useState('')
  const { filters, setFilterValue } = props
  return (
    <>
      <BetweenFlex
        flexDirection="column"
        height="auto"
        padding="0 12px 10px 5px"
        maxWidth="500px"
        bg="#fff"
        style={{ position: 'fixed', top: '72px', zIndex: 1 }}
      >
        <BetweenFlex height="auto" padding="0 10px 5px">
          <MobileQueryTargetTab
            value={filters.t_type}
            onChange={val => {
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
      </BetweenFlex>
    </>
  )
}
const Result = ({ res }) => {
  const { data = [] } = res
  return (
    <>
      {data
        .filter(i => !(i?.extra?.display === false))
        .map((s, i) => (
          <ResultItem key={i} item={s} />
        ))}
    </>
  )
}
const TransferLog = () => {
  const { t } = useTranslation()
  const location = useLocation()
  const { type } = parse(location.search)
  const state = useFilter({
    action: fetchAccountTeamLogs,
    initialFilters: {
      created_dr: timeList[0]?.value,
      sub_agent_name: null,
      order_on: null,
      t_type: 'user',
      ...(type ? { type } : { type_in: typeList?.[0]?.value })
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
export default TransferLog
