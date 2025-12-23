import React, { useState, useCallback, useEffect } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { useLocation } from '@reach/router'
import { CURRENCY_UNIT, CURRENCY_RECORD_FIELDS } from 'enum'
import { Header } from 'components/Header'
import { StartFlex, CenterFlex, BetweenFlex, Text, Img } from 'components/El'
import { fetchGamingBets } from 'slices/games'
import { fetchUserBetGames } from 'slices/bets'
import { useSelector, useDispatch } from 'react-redux'
import { Toast } from 'antd-mobile'
import { ListLoading } from 'components/Loading'
import {
  NoData,
  StatusFilter,
  TimeFilter,
  timeList,
  useFilter
} from 'components/Filter'
import CurrencyIcon from 'components/CurrencyIcon'
import { copyTextToClipboard, formatDateTime, verifyBlockHash } from 'utils'

const statusMap = {
  0: '下注中',
  1: '下注成功',
  2: '赢',
  3: '和',
  4: '输',
  5: '取消',
  6: '过期',
  7: '追单取消',
  8: '无效',
  9: '拒绝'
}
const statusList = [
  { name: '全部状态', label: '全部', value: null },
  ...Object.keys(statusMap).map(s => ({
    label: statusMap[s],
    value: s
  }))
]

const resultStatusMap = {
  0: '下注中',
  1: '下注成功',
  2: '中奖',
  3: '和',
  4: '输',
  5: '取消投注',
  6: '过期',
  7: '追单取消',
  8: '无效投注',
  9: '拒绝'
}

const resultStatusColorMap = {
  0: '#aab7cf',
  1: '#575e71',
  2: '#25b3a2',
  3: '#7693cc',
  4: '#ff3636',
  5: '#575e71',
  6: '#aab7cf',
  7: '#aab7cf',
  8: '#aab7cf',
  9: '#aab7cf'
}

const PAY_STATUS_MAP = {
  '-1': '异常订单',
  '-2': '投注取消',
  0: '初始化',
  1: '待结算',
  2: '待派彩',
  3: '派彩中',
  4: '已派彩'
}

const PAY_STATUS_COLOR_MAP = {
  '-1': '#aab7cf',
  '-2': '#aab7cf',
  0: '#aab7cf',
  1: '#ef9d23',
  2: '#ff3636',
  3: '#4080ff',
  4: '#24b3a2'
}

const ResultItem = ({ item }) => {
  const { t } = useTranslation()
  const rValue = item?.status === 2 ? item?.payout_amount : item?.net_amount
  const { hashGameMap } = useSelector(state => state.hash)
  const { lotteryGamesMap } = useSelector(state => state.lottery)
  const handleToVerifyHash = value => {
    verifyBlockHash(
      value,
      hashGameMap[item.game_name] || lotteryGamesMap[item.game_name]
    )
  }
  return (
    <StartFlex
      bg="#fff"
      mt="10px"
      padding="5px 10px"
      borderRadius="8px"
      flexDirection="column"
      style={{
        boxShadow: '0 0 12px 0 #cfdff0'
      }}
    >
      {/* 注单编号 */}
      <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
        <Text fontSize="14px" color="#6476a0">
          {t('注单编号')}
        </Text>
        <StartFlex
          width="auto"
          onClick={() => {
            copyTextToClipboard(item?.id)
            Toast.success('复制成功', 1.5)
          }}
        >
          <Text fontSize="14px" color="#575e71">
            {item?.id}
          </Text>
          <Img
            src={require('assets/agent/copy.png')}
            width="12px"
            height="auto"
            ml="5px"
          />
        </StartFlex>
      </BetweenFlex>
      {/* 参与游戏 */}
      <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
        <Text fontSize="14px" color="#6476a0">
          {t('参与游戏')}
        </Text>
        <StartFlex width="auto">
          <Text fontSize="14px" color="#575e71">
            {t(item?.game_name)}
          </Text>
        </StartFlex>
      </BetweenFlex>
      {/* 下注金额 */}
      <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
        <Text fontSize="14px" color="#6476a0">
          {t('下注金额')}
        </Text>
        <StartFlex width="auto">
          <Text fontSize="14px" color="active" fontWeight="500">
            {item?.bet_amount}
          </Text>
          <CurrencyIcon
            type={item.currency}
            width="14px"
            height="auto"
            ml="5px"
          />
        </StartFlex>
      </BetweenFlex>
      {/* 有效投注额 */}
      <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
        <Text fontSize="14px" color="#6476a0">
          {t('有效投注额')}
        </Text>
        <StartFlex width="auto">
          <Text fontSize="14px" color="active" fontWeight="500">
            {item?.valid_flow}
          </Text>
          <CurrencyIcon
            type={item.currency}
            width="14px"
            height="auto"
            ml="5px"
          />
        </StartFlex>
      </BetweenFlex>
      {/* 赔率 */}
      <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
        <Text fontSize="14px" color="#6476a0">
          {t('赔率')}
        </Text>
        <StartFlex width="auto">
          <Text fontSize="14px" color="#575e71" fontWeight="500">
            {item?.odds}
          </Text>
        </StartFlex>
      </BetweenFlex>
      {/* 游戏结果 */}
      <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
        <Text fontSize="14px" color="#6476a0" width="auto">
          {t('游戏结果')}
        </Text>
        <StartFlex
          width="auto"
          onClick={() => {
            copyTextToClipboard(item?.game_result)
            Toast.success('复制成功', 1.5)
          }}
        >
          <Text
            fontSize="14px"
            fontWeight="500"
            color={'#575e71'}
            alt={item?.game_result}
          >
            {item?.game_result?.replace(/^(.{8}).+(.{8})$/, '$1......$2')}
          </Text>
          <Img
            src={require('assets/agent/copy.png')}
            width="12px"
            height="auto"
            ml="10px"
          />
        </StartFlex>
      </BetweenFlex>
      {/* 是否中奖 */}
      <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
        <Text fontSize="14px" color="#6476a0">
          {t('是否中奖')}
        </Text>
        <StartFlex width="auto">
          <Text
            fontSize="14px"
            fontWeight="500"
            color={resultStatusColorMap[item?.status]}
          >
            {resultStatusMap[item?.status]}
          </Text>
        </StartFlex>
      </BetweenFlex>
      {/* 派彩金额 */}
      <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
        <Text fontSize="14px" color="#6476a0">
          {t('派彩金额')}
        </Text>
        <StartFlex width="auto">
          <Text
            fontSize="14px"
            fontWeight="500"
            color={rValue >= 0 ? '#24b3a2' : '#ff3636'}
          >
            {rValue}
          </Text>
          <CurrencyIcon
            type={item.currency}
            width="14px"
            height="auto"
            ml="5px"
          />
        </StartFlex>
      </BetweenFlex>
      {/* 状态 */}
      <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
        <Text fontSize="14px" color="#6476a0">
          {t('状态')}
        </Text>
        <StartFlex width="auto">
          <Text
            fontSize="14px"
            fontWeight="500"
            color={PAY_STATUS_COLOR_MAP[item?.pay_status]}
          >
            {PAY_STATUS_MAP[item?.pay_status]}
          </Text>
        </StartFlex>
      </BetweenFlex>
      {/* 区块哈希 */}
      {item?.block_hash && (
        <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
          <Text fontSize="14px" color="#6476a0">
            {t('区块哈希')}
          </Text>
          <StartFlex width="auto">
            <StartFlex
              width="auto"
              onClick={() => {
                copyTextToClipboard(item?.block_hash)
                Toast.success('复制成功', 1.5)
              }}
            >
              <Text fontSize="14px" fontWeight="500" color={'#575e71'}>
                {item?.block_hash?.replace(/^(.{6}).+(.{6})$/, '$1......$2')}
              </Text>
              <Img
                src={require('assets/agent/copy.png')}
                width="12px"
                height="auto"
                ml="10px"
              />
            </StartFlex>
            <CenterFlex
              ml="10px"
              width="68px"
              height="24px"
              borderRadius="3px"
              bg="#e1f1ff"
              color="active"
              fontSize="12px"
              onClick={() => {
                handleToVerifyHash(item?.block_hash)
              }}
            >
              {t('点击验证')}
            </CenterFlex>
          </StartFlex>
        </BetweenFlex>
      )}
      {/* 下注时间 */}
      <BetweenFlex height="36px">
        <Text fontSize="14px" color="#6476a0">
          {t('下注时间')}
        </Text>
        <StartFlex width="auto">
          <Text fontSize="14px" color="#575e71">
            {formatDateTime(item?.created)}
          </Text>
        </StartFlex>
      </BetweenFlex>
    </StartFlex>
  )
}
const Filter = props => {
  const { gamingGamesMap } = useSelector(state => state.games)
  const gameList = Object.values(gamingGamesMap).map(s => ({
    label: s.name,
    value: s.name
  }))
  const [dropdownVisible, setDropdownVisible] = useState(false)
  const [currentType, setCurrentType] = useState('')
  return (
    <BetweenFlex
      height="auto"
      padding="0 10px 5px"
      bg="#fff"
      maxWidth="500px"
      style={{ position: 'fixed', top: '44px', zIndex: 1 }}
    >
      <StatusFilter
        {...props}
        TYPE="game_name"
        top="77px"
        dropdownVisible={dropdownVisible}
        setDropdownVisible={setDropdownVisible}
        currentType={currentType}
        setCurrentType={setCurrentType}
        statusList={gameList}
      />
      <StatusFilter
        {...props}
        TYPE="status"
        top="77px"
        dropdownVisible={dropdownVisible}
        setDropdownVisible={setDropdownVisible}
        currentType={currentType}
        setCurrentType={setCurrentType}
        statusList={statusList}
      />
      <TimeFilter
        {...props}
        timeFiled="bet_time_dr"
        top="77px"
        dropdownVisible={dropdownVisible}
        setDropdownVisible={setDropdownVisible}
        currentType={currentType}
        setCurrentType={setCurrentType}
      />
    </BetweenFlex>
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

const Total = ({ total }) => {
  const { t } = useTranslation()
  const currency = '0'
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
                {total?.[CURRENCY_RECORD_FIELDS?.[s]?.total_bets] || 0}
              </Text>
            </CenterFlex>
            <CenterFlex width="35%">
              <Text color="active" fontSize="11px" fontWeight="500">
                {total?.[CURRENCY_RECORD_FIELDS?.[s]?.valid_amount] || 0}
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
                {total?.[CURRENCY_RECORD_FIELDS?.[s]?.net_amount] || 0}
              </Text>
            </StartFlex>
          </BetweenFlex>
        ) : null
      })}
    </StartFlex>
  )
}

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  padding: 82px 0 60px;
  overflow: hidden;
  background: #f6f9fe;
`

const GamingRecord = () => {
  const { t } = useTranslation()
  const location = useLocation()
  const gameItem = location?.state?.item || {}
  const { name } = gameItem
  const state = useFilter({
    action: fetchGamingBets,
    timeFiled: 'bet_time_dr',
    initialFilters: {
      game_name: name,
      bet_time_dr: timeList[0]?.value
    }
  })
  const { list, isFetching, filters } = state
  const [total, setTotal] = useState({})
  const dispatch = useDispatch()
  const fetchTotal = useCallback(() => {
    const params = {
      filters: {
        date_dr: filters.bet_time_dr,
        game_name: filters.game_name
      }
    }
    dispatch(fetchUserBetGames(params))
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
      <Header
        title={`${filters?.game_name || name}-${t('投注记录')}`}
        right={<CenterFlex width="20px" />}
      />
      <StartFlex flexDirection="column" padding="10px" height="auto">
        <Filter {...state} />
        <Total total={total} />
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
export default GamingRecord
