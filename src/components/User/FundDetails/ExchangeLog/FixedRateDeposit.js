import React, { useState, Fragment } from 'react'
import { CenterFlex, StartFlex, BetweenFlex, Text } from 'components/El'
import { CURRENCY_UNIT } from 'enum'
import { formatDateTime } from 'utils'
import { useTranslation } from 'react-i18next'
import { fetchAccountLogs } from 'slices/withdrawal'
import { useLocation } from '@reach/router'
import { parse } from 'query-string'
import { ListLoading } from 'components/Loading'
import {
  NoData,
  TypeFilter,
  TimeFilter,
  timeList,
  useFilter
} from 'components/Filter'
import CurrencyIcon from 'components/CurrencyIcon'
import Icon from 'components/IconFont'
import { navigate } from '@reach/router'

const typeMap = {
  'u_to_cg.b': 'U>>C(固):增加',
  u_to_cg: 'U>>C(固):扣减',
  'c_to_ug.b': 'C>>U(固):增加',
  c_to_ug: 'C>>U(固):扣减',
 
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

const directionMap = {
  OUT: '存入'
}
const ResultItem = ({ item }) => {
  const { currency, created, amount, type, direction, extra = {} } = item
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
        navigate('/user/exchange_details', { state: { item, type: 'balance' } })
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
          {typeMap[type]}
        </Text>
        <Text fontSize="12px" color="#aab7cf" lineHeight="24px">
          {t('存入')} {Math.abs(amount)} {CURRENCY_UNIT[currency]}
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
          {extra?.ex_amount}
        </Text>
        <Text fontSize="12px" color="#aab7cf" lineHeight="26px">
          {t(directionMap[direction])}
        </Text>
        <Text fontSize="12px" color={'#24b3a2'}>
          {t('成功')}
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
        <TypeFilter
          {...props}
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
          typeList={typeList}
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
