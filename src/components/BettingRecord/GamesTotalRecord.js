import React, { useCallback, useEffect, useState } from 'react'
import styled from 'styled-components'
import { Header } from 'components/Header'
import { useTranslation } from 'react-i18next'
import { StartFlex, CenterFlex, BetweenFlex, Img, Text } from 'components/El'
import { fetchUserBetGames, fetchUserBetGamesTotal } from 'slices/bets'
import {
  NoData,
  CurrencyFilter,
  TimeFilter,
  timeList,
  useFilter
} from 'components/Filter'
import { navigate } from '@reach/router'
import Icon from 'components/IconFont'
import { ListLoading } from 'components/Loading'
import { useDispatch, useSelector } from 'react-redux'
import { Toast } from 'antd-mobile'
import { CURRENCY_UNIT, CURRENCY_RECORD_FIELDS, API_GAME_TYPE_KEY } from 'enum'
import CurrencyIcon from 'components/CurrencyIcon'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  padding: 82px 0 60px;
  overflow: hidden;
  background: #f6f9fe;
`

const ResultItem = ({ item, isLast, currency }) => {
  const { game_name } = item
  const { t } = useTranslation()
  const { hashGameMap } = useSelector(state => state.hash)
  const { gamingGamesMap } = useSelector(state => state.games)
  const { lotteryGamesMap } = useSelector(state => state.lottery)
  const gameItem = API_GAME_TYPE_KEY[game_name]
    ? Object.values(gamingGamesMap).find(s => s.name === game_name)
    : hashGameMap[game_name] || lotteryGamesMap[game_name]
  const { isApiGame, isHashGame } = gameItem || {}
  const img = isApiGame ? gameItem.typeKey : gameItem?.type
  return (
    <BetweenFlex
      height="auto"
      padding="10px 0"
      borderBottom={isLast ? '1px solid transparent' : '1px solid #e7ebf9'}
      onClick={e => {
        const p = {
          state: { item: gameItem }
        }
        isApiGame
          ? navigate('/gamingRecord', p)
          : isHashGame
          ? navigate('/gamesRecord', p)
          : navigate('/lotteryRecord', p)
      }}
    >
      <CenterFlex width="40px" mr="10px">
        {Boolean(img) && (
          <Img
            src={require(`assets/games/betRecord/${img}.png`)}
            width="40px"
            height="auto"
          />
        )}
      </CenterFlex>
      <StartFlex flexDirection="column" alignItems="flex-start">
        <Text color="#575e71" fontSize="14px" fontWeight="600" mb="6px">
          {t(gameItem?.name)}
        </Text>
        {Object.keys(CURRENCY_UNIT)
          ?.filter(s => (!isApiGame ? true : s === '0'))
          .map((s, i) => {
            return currency === undefined || currency === s ? (
              <BetweenFlex height="20px" key={i}>
                <StartFlex width="auto">
                  <CurrencyIcon type={s} width="12px" height="auto" />
                  <Text
                    color="#aab7cf"
                    fontSize="12px"
                    ml="6px"
                    lineHeight="20px"
                  >
                    {t('投注额')}&nbsp;
                    {item?.[CURRENCY_RECORD_FIELDS?.[s]?.valid_amount]}
                  </Text>
                </StartFlex>
                <StartFlex width="auto">
                  <StartFlex
                    justifyContent="flex-end"
                    width="auto"
                    fontSize="12px"
                    lineHeight="20px"
                    fontWeight="500"
                    color={
                      item?.[CURRENCY_RECORD_FIELDS?.[s]?.net_amount] > 0
                        ? '#25b3a2'
                        : '#ff3636'
                    }
                  >
                    {item?.[CURRENCY_RECORD_FIELDS?.[s]?.net_amount] > 0
                      ? '+'
                      : ''}
                    {item?.[CURRENCY_RECORD_FIELDS?.[s]?.net_amount]}
                  </StartFlex>
                  <StartFlex width="50px" justifyContent="flex-end">
                    <Text
                      color="active"
                      fontSize="12px"
                      fontWeight="500"
                      lineHeight="20px"
                      mr="2px"
                    >
                      {item?.[CURRENCY_RECORD_FIELDS?.[s]?.total_bets]}
                    </Text>
                    <Text color="#aab7cf" fontSize="12px" lineHeight="20px">
                      {t('单')}
                    </Text>
                  </StartFlex>
                </StartFlex>
              </BetweenFlex>
            ) : null
          })}
      </StartFlex>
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
      padding="5px 10px 5px"
      maxWidth="500px"
      bg="#fff"
      style={{ position: 'fixed', top: '44px', zIndex: 1 }}
    >
      <CurrencyFilter
        {...props}
        width="48%"
        top="78px"
        dropdownVisible={dropdownVisible}
        setDropdownVisible={setDropdownVisible}
        currentType={currentType}
        setCurrentType={setCurrentType}
      />
      <TimeFilter
        {...props}
        width="48%"
        top="78px"
        timeFiled="date_dr"
        dropdownVisible={dropdownVisible}
        setDropdownVisible={setDropdownVisible}
        currentType={currentType}
        setCurrentType={setCurrentType}
      />
    </BetweenFlex>
  )
}
const Result = ({ res, filters }) => {
  const { data = [] } = res
  const { currency } = filters
  return (
    <StartFlex
      flexDirection="column"
      padding="10px"
      mb="10px"
      bg="#fff"
      boxShadow="0 0 12px 0 #cfdff0"
      borderRadius="8px"
    >
      {data.map((s, i) => (
        <ResultItem
          key={i}
          item={s}
          isLast={i === data.length - 1}
          currency={currency}
        />
      ))}
    </StartFlex>
  )
}

const Total = ({ total, filters }) => {
  const { t } = useTranslation()
  const { currency } = filters
  return (
    <StartFlex height="auto" flexDirection="column" padding="0 0 10px">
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
      {Object.keys(CURRENCY_UNIT).map((s, i) => {
        return currency === undefined || currency === s ? (
          <BetweenFlex height="16px" key={i}>
            <StartFlex width="15%">
              <CurrencyIcon type={s} width="12px" height="auto" />
              <Text color="#575e71" fontSize="11px" fontWeight="500" ml="3px">
                {CURRENCY_UNIT[s]}
              </Text>
            </StartFlex>
            <CenterFlex width="35%">
              <Text color="active" fontSize="11px" fontWeight="500">
                {total?.[CURRENCY_RECORD_FIELDS?.[s]?.total_bets]}
              </Text>
            </CenterFlex>
            <CenterFlex width="35%">
              <Text color="active" fontSize="11px" fontWeight="500">
                {total?.[CURRENCY_RECORD_FIELDS?.[s]?.valid_amount]}
              </Text>
            </CenterFlex>
            <StartFlex width="15%" justifyContent="flex-end">
              <Text
                color={
                  total?.[CURRENCY_RECORD_FIELDS?.[s]?.net_amount] > 0
                    ? '#25b3a2'
                    : '#ff3636'
                }
                fontSize="11px"
                fontWeight="500"
              >
                {total?.[CURRENCY_RECORD_FIELDS?.[s]?.net_amount] > 0
                  ? '+'
                  : ''}
                {total?.[CURRENCY_RECORD_FIELDS?.[s]?.net_amount]}
              </Text>
            </StartFlex>
          </BetweenFlex>
        ) : null
      })}
    </StartFlex>
  )
}
const GamesTotalRecord = () => {
  const { t } = useTranslation()
  const state = useFilter({
    action: fetchUserBetGames,
    timeFiled: 'date_dr',
    initialFilters: {
      date_dr: timeList[0]?.value
    }
  })
  const { list, isFetching, filters } = state
  const [total, setTotal] = useState({})
  const dispatch = useDispatch()
  const fetchTotal = useCallback(() => {
    const params = {
      filters: {
        date_dr: filters.date_dr
      }
    }
    dispatch(fetchUserBetGamesTotal(params))
      .then(res => {
        setTotal(res.data?.[0] || {})
      })
      .catch(e => {
        Toast.fail(e.message, 1.5)
      })
  }, [filters, dispatch])
  useEffect(() => {
    fetchTotal()
  }, [fetchTotal])
  return (
    <Layout>
      <Header title={`${t('投注记录')}`} right={<CenterFlex width="20px" />} />
      <StartFlex flexDirection="column" padding="10px" height="auto">
        <Filter {...state} />
        <Total total={total} filters={filters} />
        {list.length > 0 && <Result res={{ data: list }} filters={filters} />}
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
export default GamesTotalRecord
