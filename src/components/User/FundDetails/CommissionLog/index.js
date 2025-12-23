import React, { useState, useMemo } from 'react'
import { CenterFlex, StartFlex, BetweenFlex, Text } from 'components/El'
// import { CURRENCY_UNIT } from 'enum'
import { formatDateTime, formatAccount } from 'utils'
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
import { useLocation } from '@reach/router'
import { parse } from 'query-string'
import CurrencyIcon from 'components/CurrencyIcon'
import { useSelector } from 'react-redux'

//类型
const typeList = [
  {
    name: '全部来源',
    label: '全部',
    value: [
      'real.flow',
      'day.flow',
      'lott.flow',
      'c_flow_to_balance',
      'day.slot_flow',
      'day.live_flow',
      'odds_diff.flow',
      'day_lott.flow',
      'hash_odds_diff.flow',
      'third.flow',
      'deposit.merchant',
      'hash_real.flow',
      'return_1.settled',
      'return_2.settled',
      'opening.settled',
      'weekly_climb.settled',
      'user_job.settled',
      'job.commission',
      'hash_job_real.flow',
      'lott_job_real.flow',
      'pl35_active.settled',
      'first_pay.settled', // 新用户首存
      'slot_flow.settled', // 每日电子投注福利
      'daily.settled', // 每日充值赠送
    ]
  },
  { label: '彩票实时工资', value: ['real.flow'] },
  { label: '彩票赔率差额', value: ['odds_diff.flow'] },
  { label: '彩票日工资', value: ['day_lott.flow']},
  { label: '哈希日工资', value: ['day.flow'] },
  { label: '哈希赔率差额', value: ['hash_odds_diff.flow'] },
  { label: '哈希实时工资', value: ['hash_real.flow'] },
  { label: '娱乐月分红', value: ['third.flow'] },

  // { label: '彩票占成分红', value: ['lott.flow'] },
  // { label: '转到游戏余额', value: ['c_flow_to_balance'] },
  { label: '电子日工资', value: ['day.slot_flow'] },
  { label: '百家乐日工资', value: ['day.live_flow'] },
  // { label: '佣金转出', value: ['transfer.c.balance'] },
  // { label: '佣金转入', value: ['transfer.c.balance.b'] }

  { label: '体育日工资', value: ['day.sport_flow'] },
  // { label: '棋牌日工资', value: ['day.poker_flow'] },
  // { label: '娱乐彩票日工资', value: ['day.lottery_flow'] },
  // { label: '捕鱼日工资', value: ['day.fish_flow'] },
  // { label: '电竞日工资', value: ['day.esport_flow'] },
  { label: '活动', value: [
    'return_1.settled',
    'return_2.settled',
    'opening.settled',
    'weekly_climb.settled',
    'user_job.settled',
    'job.commission',
    'hash_job_real.flow',
    'lott_job_real.flow',
    'pl35_active.settled',
    'first_pay.settled', // 新用户首存
    'slot_flow.settled', // 每日电子投注福利
    'daily.settled', // 每日充值赠送
  ] }
]

//type
const TypeMaps = {
  'withdrawal.apply': '申请提款',
  'payout': '系统派彩',
  'payout.handle': '手动派彩',
  'withdrawal.settled': '提现成功',
  'withdrawal.fail': '提现失败',
  'withdrawal.fee': '提现手续费',
  'withdrawal.reversed': '提现回退',
  'commission': '返佣',
  'self_flow': '反水',
  'c_flow_to_balance': '转到游戏余额',
  'commission.np': '负盈利佣金',
  'real.flow': '彩票实时工资',
  'hash_real.flow': '哈希实时工资',
  'day.flow': '哈希日工资',
  'day_lott.flow': '彩票日工资',
  'lott.flow': '彩票占成分红',
  'deposit.merchant': '存保证金',
  'transfer.balance': '资金转出',
  'transfer.balance.b': '资金转入',
  'transfer.c.balance': '佣金转出',
  'transfer.c.balance.b': '佣金转入',
  'odds_diff.flow': '彩票赔率差额',
  'hash_odds_diff.flow': '哈希赔率差额',
  'day.slot_flow': '电子日工资',
  'day.live_flow': '百家乐日工资',
  'day.sport_flow': '体育日工资',
  'day.poker_flow': '棋牌日工资',
  'day.lottery_flow': '彩票日工资',
  'day.fish_flow': '捕鱼日工资',
  'day.esport_flow': '电竞日工资',
  'div.flow': '分红',
  'third.flow': '娱乐月分红',
  'activity': '活动',
  'hash_job_real.flow': '哈希双重返水',
  'lott_job_real.flow': '彩票双重返水',
  'pl35_active.settled': '幸运排列5活动',
  'first_pay.settled': '新用户首存', 
  'slot_flow.settled': '每日电子投注福利',
  'daily.settled': '每日充值赠送',
}

const directionMap = {
  IN: '已发放',
  OUT: '转出成功'
}
const CommissionResultItem = (props) => {
  const { t } = useTranslation()
  const user = useSelector(state => state.user)
  const {
  username,
  amount,
  pre_balance,
  balance,
  created,
  currency,
  type,
  direction,
  extra } = props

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
      </BetweenFlex>
      <BetweenFlex height="auto" padding="10px 0 0 0">
        <Text color="#575e71" fontSize="14px">{t(TypeMaps[type])}</Text>
        {direction === 'OUT' && (
          <Text fontSize="12px" color="#aab7cf">
            {t('转出前')}&nbsp;{pre_balance}
          </Text>
        )}
        {direction === 'OUT' && (
          <Text fontSize="12px" color="#aab7cf">
            {t('转出后')}&nbsp;{balance}
          </Text>
        )}
        <StartFlex width="auto" height="auto">
          <CurrencyIcon type={currency} width="14px" height="auto" />
          <Text fontSize="12px" color="active" fontWeight="600" ml="6px">{amount}</Text>
          
        </StartFlex>
      </BetweenFlex>
      <BetweenFlex height="auto" padding="8px 0">
        <Text fontSize="12px" color="#aab7cf">{formatDateTime(created)}</Text>
        <Text fontSize="12px" color="#24b3a2">
          {t(`${directionMap[direction]}`)}
        </Text>
      </BetweenFlex>
      {Boolean(extra?.description) && (
        <StartFlex
          height="auto"
          color="#ff3636"
          fontSize="11px"
          lineHeight="12px"
        >
          {extra?.description}
        </StartFlex>
      )}
    </StartFlex>
  )
}
const CommissionFilter = props => {
  const [dropdownVisible, setDropdownVisible] = useState(false)
  const [currentType, setCurrentType] = useState('')
  const { rate = {} } = useSelector(state => state.agent)
  const {
    lott_odds,
    real_rate,
    lott_real_rate,
    sport_rate,
    cfc_id,
    hash_cfc_id,
    hash_odds
  } = rate
  const { is_merchant } = useSelector(state => state.user)
  const { filters, setFilterValue } = props
  const typeDataList = useMemo(() => {
     return typeList.filter(item => {
        const value = Array.isArray(item.value) ? item.value[0] : item.value
        if (['odds_diff.flow', 'hash_odds_diff.flow'].includes(value)) {
          return lott_odds > 1900
        } else if (['lott.flow', 'deposit.merchant'].includes(value)) {
          return (
            real_rate >= 0.02 &&
            lott_real_rate >= 0.02 &&
            lott_odds === 1940 &&
            hash_odds === 1950
          )
        } else if (['day.sport_flow'].includes(value)) {
          return sport_rate > 0
        }  else if (value === 'third.flow') {
          // is_merchant为true，则表示有娱乐月分红
          return is_merchant
        } else if (['day_lott.flow','day.flow','lott.flow','deposit.merchant'].includes(value)) {
          // 自由注册无法显示
          const condition = cfc_id || hash_cfc_id || is_merchant
          return condition
        } else {
          return true
        }
        
      })
  }, [cfc_id, hash_cfc_id, hash_odds, is_merchant, lott_odds, lott_real_rate, real_rate, sport_rate])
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
          />
          <TypeFilter
            {...props}
            dropdownVisible={dropdownVisible}
            setDropdownVisible={setDropdownVisible}
            currentType={currentType}
            setCurrentType={setCurrentType}
            typeList={typeDataList}
            width="29%"
          />
          <TimeFilter
            {...props}
            dropdownVisible={dropdownVisible}
            setDropdownVisible={setDropdownVisible}
            currentType={currentType}
            setCurrentType={setCurrentType}
            width="29%"
          />
          <TextInputFilter
            {...props}
            showKeyword={filters.t_type === 'team'}
            dropdownVisible={dropdownVisible}
            setDropdownVisible={setDropdownVisible}
            currentType={currentType}
            setCurrentType={setCurrentType}
            width="10%"
          />
         </BetweenFlex>
      </BetweenFlex>
    </>
  )
}
const CommissionResult = ({ res }) => {
  const { data = [] } = res
  return (
    <>
      {data.map((s, i) => (
        <CommissionResultItem key={i} {...s} />
      ))}
    </>
  )
}
const CommissionLog = () => {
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
      <CommissionFilter {...state} />
      <CommissionResult res={{ data: list }} />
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
export default CommissionLog
