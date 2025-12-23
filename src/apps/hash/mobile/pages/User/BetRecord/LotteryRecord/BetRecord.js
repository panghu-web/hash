import React, { useState, useCallback, useEffect, useMemo } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { useLocation } from '@reach/router'
import { parse } from 'query-string'
import { CURRENCY_UNIT, lotteryQueryStatusList } from 'enum'
import { StartFlex, CenterFlex, BetweenFlex, Text } from 'components/El'
import { fetchWebBets, fetchWebBetTotal } from 'slices/hash'
import { useSelector, useDispatch } from 'react-redux'
import { Toast } from 'antd-mobile'
import { ListLoading } from 'components/Loading'
import {
  NoData,
  CurrencyFilter,
  LotteryGameFilter,
  LotteryRuleFilter,
  StatusFilter,
  TimeFilter,
  TeamFilter,
  timeList,
  useFilter
} from 'components/Filter'
import CurrencyIcon from 'components/CurrencyIcon'
import { BetLotteryDetailsCom } from 'components/BetDetails'
import MessageModel from 'components/MessageModel'
import CancelLotteryBetModal from 'components/CancelLotteryBetModal'

const ResultItem = ({ item, tabKey = 'web', onBetting, fetchData }) => {
  return (
    <BetLotteryDetailsCom
      modelType={tabKey}
      item={item}
      onBetting={onBetting}
      fetchData={fetchData}
    />
  )
}
const Filter = props => {
  const { QueryTargetTab = null } = props
  const [dropdownVisible, setDropdownVisible] = useState(false)
  const [currentType, setCurrentType] = useState('')
  return (
    <StartFlex
      flexDirection="column"
      height="auto"
      padding="0 10px"
      bg="#fff"
      maxWidth="500px"
      style={{ position: 'fixed', top: '101px', zIndex: 1 }}
    >
      <BetweenFlex height="auto">
        {QueryTargetTab}
        <CurrencyFilter
          {...props}
          top="130px"
          width="30%"
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
        />
        <StatusFilter
          {...props}
          TYPE="status_in"
          top="130px"
          width="30%"
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
          statusList={lotteryQueryStatusList}
        />
        <TeamFilter
          {...props}
          top="130px"
          width="auto"
          accountField="sub_agent_name"
          isTeam={false}
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
        />
      </BetweenFlex>
      <BetweenFlex height="auto" padding="5px 0">
        <LotteryGameFilter
          {...props}
          top="164px"
          width="32%"
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
        />
        <LotteryRuleFilter
          {...props}
          top="164px"
          width="32%"
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
        />

        <TimeFilter
          {...props}
          unit=" 00:00:00"
          timeFiled="bet_time_dr"
          top="164px"
          width="32%"
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
        />
      </BetweenFlex>
    </StartFlex>
  )
}
const Result = ({ res, tabKey, onBetting, fetchData }) => {
  const { data = [] } = res
  return (
    <>
      {data.map((s, i) => (
        <ResultItem
          key={i}
          item={s}
          tabKey={tabKey}
          onBetting={onBetting}
          fetchData={fetchData}
        />
      ))}
    </>
  )
}
const Total = ({ total, filters }) => {
  const { t } = useTranslation()
  return (
    <StartFlex height="auto" flexDirection="column" padding="0 0 5px">
      <BetweenFlex height="16px">
        <StartFlex width="15%" pl="10px">
          <Text color="#6476a0" fontSize="11px">
            {t('币种')}
          </Text>
        </StartFlex>
        <CenterFlex width="35%">
          <Text color="#6476a0" fontSize="11px">
            {t('总投注(单)')}
          </Text>
        </CenterFlex>
        <CenterFlex width="35%">
          <Text color="#6476a0" fontSize="11px">
            {t('有效投注')}
          </Text>
        </CenterFlex>
        <StartFlex width="15%" justifyContent="flex-end">
          <Text color="#6476a0" fontSize="11px">
            {t('输赢总计')}
          </Text>
        </StartFlex>
      </BetweenFlex>
      {Object.keys(CURRENCY_UNIT).map(s => {
        const item = total.find(o => Number(o.currency) === Number(s)) || {}
        return (
          <BetweenFlex height="16px" key={s}>
            <StartFlex width="15%">
              <CurrencyIcon type={s} width="12px" height="auto" />
              <Text color="#575e71" fontSize="11px" fontWeight="500" ml="3px">
                {CURRENCY_UNIT[s]}
              </Text>
            </StartFlex>
            <CenterFlex width="35%">
              <Text color="active" fontSize="11px" fontWeight="500">
                {item?.bet_num || 0}
              </Text>
            </CenterFlex>
            <CenterFlex width="35%">
              <Text color="active" fontSize="11px" fontWeight="500">
                {item?.bet_amount || 0}
              </Text>
            </CenterFlex>
            <StartFlex width="15%" justifyContent="flex-end">
              <Text
                color={item?.net_amount > 0 ? '#25b3a2' : '#ff3636'}
                fontSize="11px"
                fontWeight="500"
              >
                {item?.net_amount > 0 ? '+' : ''}
                {item?.net_amount || 0}
              </Text>
            </StartFlex>
          </BetweenFlex>
        )
      })}
    </StartFlex>
  )
}

const BettingNumbers = styled(Text)`
  width: 100%;
  height: 150px;
  padding: 10px;
  margin: 0 15px;
  font-size: 14px;
  color: #333;
  word-break: break-all;
  border: 1px solid #e9e9e9;
  overflow-x: hidden;
  overflow-y: auto;
  cursor: pointer;
`
const BettingNumbersModal = ({ visible, text, onHide }) => {
  const { t } = useTranslation()

  return visible ? (
    <MessageModel
      mask={visible}
      model={visible}
      title={t('投注号码')}
      buttonShow={false}
      Contents={() => (
        <CenterFlex height="auto" mx="15px" my="15px">
          <BettingNumbers>{text}</BettingNumbers>
        </CenterFlex>
      )}
      hideMaskClick={() => {
        onHide && onHide()
      }}
      hideClick={() => {
        onHide && onHide()
      }}
      style={{
        height: 'auto',
        width: '80%',
        background: '#fff'
      }}
    />
  ) : null
}

export default ({ QueryTargetTab = null }) => {
  const { t } = useTranslation()
  const { lotteryGamesMap, loading } = useSelector(state => state.lottery)
  const game_name_in = useMemo(
    () => [...Object.keys(lotteryGamesMap).map(k => k)],
    [lotteryGamesMap]
  )
  const location = useLocation()
  const { game_name } = parse(location.search)
  const state = useFilter({
    action: fetchWebBets,
    timeFiled: 'bet_time_dr',
    initialFilters: {
      game_name_in,
      ...(game_name ? { game_name } : {}),
      bet_time_dr: timeList[0]?.value
    }
  })
  const { list, isFetching, filters, fetchData } = state
  const [total, setTotal] = useState([])
  const [visible, setVisible] = useState(false)
  const [bettingText, setBettingText] = useState(false)
  const dispatch = useDispatch()
  const fetchTotal = useCallback(() => {
    const params = {
      filters: {
        bet_time_dr: filters.bet_time_dr,
        game_name_in,
        ...(filters.game_name ? { game_name: filters.game_name } : {}),
        ...(filters.rule_full_name
          ? { rule_full_name: filters.rule_full_name }
          : {})
      }
    }
    dispatch(fetchWebBetTotal(params))
      .then(res => {
        setTotal(res.data || [])
      })
      .catch(e => {
        Toast.fail(e.message, 1.5)
      })
  }, [filters, dispatch, game_name_in])

  useEffect(() => {
    fetchTotal()
  }, [fetchTotal])

  return (
    <>
      <StartFlex flexDirection="column" padding="10px" height="auto" mt="110px">
        <Filter {...state} QueryTargetTab={QueryTargetTab} />
        <Total total={total} filters={filters} />
        <Result
          res={{ data: list }}
          onBetting={text => {
            setBettingText(text)
            setVisible(true)
          }}
          fetchData={fetchData}
        />
        {isFetching && (
          <CenterFlex height="100px" color="#aab7cf" fontSize="14px">
            {t('正在加载')}...
          </CenterFlex>
        )}
        {list.length === 0 && <NoData />}
        {(isFetching || loading) && <ListLoading />}
      </StartFlex>
      <CancelLotteryBetModal fetchData={fetchData} />
      <BettingNumbersModal
        visible={visible}
        text={bettingText}
        onHide={() => setVisible(false)}
      />
    </>
  )
}
