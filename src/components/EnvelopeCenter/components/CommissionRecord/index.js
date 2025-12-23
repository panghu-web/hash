import React, { useState } from 'react'
import styled from 'styled-components'
import { CenterFlex, StartFlex, BetweenFlex, Text } from 'components/El'
import { Header } from 'components/Header'
import { CURRENCY_UNIT } from 'enum'
import { formatDateTime, formatName } from 'utils'
import { useTranslation } from 'react-i18next'
import { fetchAccountLogs } from 'slices/withdrawal'
import { ListLoading } from 'components/Loading'
import {
  NoData,
  CurrencyFilter,
  TypeFilter,
  TimeFilter,
  timeList,
  useFilter
} from 'components/Filter'
import { useLocation } from '@reach/router'
import { parse } from 'query-string'
import CurrencyIcon from 'components/CurrencyIcon'
import Icon from 'components/IconFont'
import { navigate } from '@reach/router'


const Layout = styled.div`
  box-sizing: border-box;
  position: relative;
  min-height: 100vh;
  overflow: hidden;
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
      'transfer.c.balance.b'
    ]
  },
  { label: '余额转出', value: 'transfer.balance' },
  { label: '余额转入', value: 'transfer.balance.b' },
  { label: '佣金转出', value: 'transfer.c.balance' },
  { label: '佣金转入', value: 'transfer.c.balance.b' }
]

//type
const TypeMaps = {
  'transfer.balance': '余额转出',
  'transfer.balance.b': '余额转入',
  'transfer.c.balance': '佣金转出',
  'transfer.c.balance.b': '佣金转入'
}

const DTypeMaps = {
  'transfer.balance': '给',
  'transfer.c.balance': '给',

  'transfer.balance.b': '来自',
  'transfer.c.balance.b': '来自'
}

const uField = {
  'transfer.balance': 'to_username',
  'transfer.c.balance': 'to_username',
  'transfer.balance.b': 'from_username',
  'transfer.c.balance.b': 'from_username'
}

const ResultItem = ({ item }) => {
  const { t } = useTranslation()
  const { amount, created, currency, type } = item

  return (
    <BetweenFlex
      padding="10px"
      mb="10px"
      bg="#fff"
      borderRadius="8px"
      height="auto"
      style={{ boxShadow: '0 0 12px 0 #cfdff0' }}
      onClick={e => {
        navigate('/user/transfer_details', { state: { item } })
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
        <Text fontSize="14px" color="#6476a0">
          {t(TypeMaps[type])}-{DTypeMaps[type]}
          {formatName(item?.extra?.[uField[type]])}
        </Text>
        <Text fontSize="12px" color="#aab7cf" mt="6px">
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
        <Text fontSize="12px" color="#24b3a2" mt="6px">
          {t(`成功`)}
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
      style={{ position: 'fixed', top: '44px', zIndex: 1 }}
    >
      <BetweenFlex
        bg="#fff"
        height="auto"
        padding="0 10px"
        maxWidth="500px"
      >
        <CurrencyFilter
          {...props}
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
          top="82px"
        />
        <TypeFilter
          {...props}
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
          typeList={typeList}
          top="82px"
        />
        <TimeFilter
          {...props}
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
          top="82px"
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
const TransferLog = () => {
  const { t } = useTranslation()
  const location = useLocation()
  const { type } = parse(location.search)
  const state = useFilter({
    action: fetchAccountLogs,
    initialFilters: {
      created_dr: timeList[0]?.value,
      ...(type ? { type } : { type_in: typeList?.[0]?.value })
    }
  })
  const { list, isFetching } = state
  return (
    <Layout>
      <Header title={t('我的转账记录')} />
      <StartFlex mt="72px" flexDirection="column" padding="10px" height="auto">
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
    </Layout>
    
  )
}
export default TransferLog
