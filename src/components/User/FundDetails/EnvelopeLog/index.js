import React, { useState } from 'react'
import { navigate } from '@reach/router'
import { CenterFlex, StartFlex, BetweenFlex, Text } from 'components/El'
import { CURRENCY_UNIT } from 'enum'
import { formatDateTime, numberFiexd } from 'utils'
import { useTranslation } from 'react-i18next'
import { fetchEnvelopeAccountLogList } from 'slices/envelope'
import { ListLoading } from 'components/Loading'
import {
  NoData,
  CurrencyFilter,
  StatusFilter,
  TimeFilter,
  timeList,
  useFilter
} from 'components/Filter'
import Icon from 'components/IconFont'
import CurrencyIcon from 'components/CurrencyIcon'

//类型
const statusList = [
  {
    name: '全部状态',
    label: '全部',
    value: ['red_packet.recv', 'red_packet.send', 'red_packet.back']
  },
  { label: '已发送', value: ['red_packet.send'] },
  { label: '已领取', value: ['red_packet.recv'] },
  { label: '已退回', value: ['red_packet.back'] }
]

const EnvelopeResultItem = item => {
  const { t } = useTranslation()
  const { amount, created, currency } = item

  return (
    <BetweenFlex
      padding="10px"
      mb="10px"
      bg="#fff"
      borderRadius="8px"
      height="auto"
      style={{ boxShadow: '0 0 12px 0 #cfdff0' }}
      onClick={e => {
        navigate('/user/envelope_details', { state: { item } })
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
          {t('红包')}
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
        <Text fontSize="14px" color="active">
          {amount > 0 ? '+' : ''}
          {numberFiexd(amount)}
        </Text>
        <Text fontSize="12px" color="#24b3a2" mt="6px">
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
const EnvelopeFilter = props => {
  const [dropdownVisible, setDropdownVisible] = useState(false)
  const [currentType, setCurrentType] = useState('')
  return (
    <>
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
          TYPE="type_in"
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
          statusList={statusList}
        />
        <TimeFilter
          {...props}
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
        />
      </BetweenFlex>
    </>
  )
}
const EnvelopeResult = ({ res }) => {
  const { data = [] } = res
  return (
    <>
      {data.map((s, i) => (
        <EnvelopeResultItem key={i} {...s} />
      ))}
    </>
  )
}
const EnvelopeLog = () => {
  const { t } = useTranslation()
  const state = useFilter({
    action: fetchEnvelopeAccountLogList,
    initialFilters: {
      created_dr: timeList[0]?.value,
      type_in: ['red_packet.recv', 'red_packet.send', 'red_packet.back']
    }
  })
  const { list, isFetching } = state
  return (
    <StartFlex flexDirection="column" padding="10px" height="auto">
      <EnvelopeFilter {...state} />
      <EnvelopeResult res={{ data: list }} />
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
export default EnvelopeLog
