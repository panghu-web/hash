import React, { useState } from 'react'
import styled from 'styled-components'
import { useSelector } from 'react-redux'
import { CenterFlex, StartFlex, BetweenFlex, Text } from 'components/El'
import { CURRENCY_UNIT } from 'enum'
import { formatDateTime } from 'utils'
import { useTranslation } from 'react-i18next'
import { fetchWithdrawalsFlowByGame } from 'slices/withdrawal'
import { ListLoading } from 'components/Loading'
import { NoData, useFilter, CurrencyFilter } from 'components/Filter'
import CurrencyIcon from 'components/CurrencyIcon'
import { Header } from 'components/Header'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  padding: 68px 0 60px 0;
  overflow: hidden;
  background: #f6f9fe;
`
const TableHeader = styled(BetweenFlex)`
  position: fixed;
  left: 50%;
  transform: translateX(-50%);
  top: 44px;
  max-width: 500px;
  height: auto;
  padding: 10px;
  background-color: #e7ebf9;
`
//币种
const currencyDefaultList = [
  ...Object.keys(CURRENCY_UNIT).map(s => ({
    label: CURRENCY_UNIT[s],
    value: s
  }))
]
const CodingvolumeResultItem = ({
  game_name,
  valid_flow,
  bet_time = '',
  currency,
  index
}) => {
  const { t } = useTranslation()
  return (
    <BetweenFlex
      padding="10px"
      bg={index % 2 ? '#fff' : '#f6f9fe'}
      height="auto"
    >
      <CenterFlex flex="2" height="auto">
        <Text color="#6476a0" fontSize="12px">
          {t(game_name)}
        </Text>
      </CenterFlex>
      <CenterFlex flex="1" height="auto">
        <Text color="#6476a0" fontSize="12px">
          {valid_flow}
        </Text>
      </CenterFlex>
      <CenterFlex flex="2" height="auto">
        <Text color="#6476a0" fontSize="12px">
          {bet_time ? formatDateTime(bet_time) : ''}
        </Text>
      </CenterFlex>
    </BetweenFlex>
  )
}
const CodingvolumeResult = ({ res }) => {
  const { data = [] } = res
  return (
    <>
      {data.map((s, i) => (
        <CodingvolumeResultItem key={i} index={i} {...s} />
      ))}
    </>
  )
}
const CodingvolumeLog = () => {
  const { t } = useTranslation()
  const { currency } = useSelector(state => state.wallet)
  const [dropdownVisible, setDropdownVisible] = useState(false)
  const [currentType, setCurrentType] = useState(currency)
  const state = useFilter({
    action: fetchWithdrawalsFlowByGame,
    initialFilters: {
      currency
    }
  })
  const { list, isFetching } = state
  return (
    <Layout>
      <Header
        title={`${t('打码量列表')}`}
        isCurrencyShow={false}
        isFiltersShow={true}
        right={
          <CurrencyFilter
            {...state}
            top="40px"
            width="100%"
            currencyList={currencyDefaultList}
            dropdownVisible={dropdownVisible}
            setDropdownVisible={setDropdownVisible}
            currentType={currentType}
            setCurrentType={setCurrentType}
          />
        }
      />
      <TableHeader>
        <CenterFlex flex="2" height="auto">
          <Text color="#6476a0" fontSize="12px">
            {t('类型')}
          </Text>
        </CenterFlex>
        <CenterFlex flex="1" height="auto">
          <Text color="#6476a0" fontSize="12px">
            {t('打码量')}
          </Text>
          <CurrencyIcon type={state?.filters?.currency} width="12px" />
        </CenterFlex>
        <CenterFlex flex="2" height="auto">
          <Text color="#6476a0" fontSize="12px">
            {t('时间')}
          </Text>
        </CenterFlex>
      </TableHeader>
      <StartFlex flexDirection="column" padding="10px 0" height="auto">
        <CodingvolumeResult res={{ data: list }} />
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
export default CodingvolumeLog
