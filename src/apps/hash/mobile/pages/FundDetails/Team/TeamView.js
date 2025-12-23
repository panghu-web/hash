import React, { useState, Fragment } from 'react'
import { CenterFlex, StartFlex, BetweenFlex, Text, Img } from 'components/El'
import { copyTextToClipboard, formatTime, maskAccount } from 'utils'
import { useTranslation } from 'react-i18next'
import { ListLoading } from 'components/Loading'
import {
  CurrencyFilter,
  NoData,
  StatusFilter,
  TeamFilter,
  TeamTimeFilter,
  teamViewTimeList,
  useFilter
} from 'components/Filter'
import { fetchTeamDetails } from '../../../../../../slices/agent'
import { Toast } from 'antd-mobile'
import CurrencyIcon from '../../../../../../components/CurrencyIcon'
import { CURRENCY_UNIT } from '../../../../../../enum'
import { useSelector } from 'react-redux'

const typeMap = {
  'withdrawal.c_flow': '佣金提款',
  'withdrawal.balance': '余额提款',
  'withdrawal.settled': '提现成功',
  'withdrawal.reversed': '提现回退',
  activity: '活动发放',
  'web_bet.deduction': '网页下注',
  'web_bet.settled': '网页结算',
  c_flow_to_balance: '佣金转余额:扣减佣金',
  'c_flow_to_balance.b': '佣金转余额:增加余额',
  ex_balance: '余额互换',
  ex_c_flow: '佣金互换',
  recharge: '充值',
  'red_packet.recv': '领取红包',
  'red_packet.send': '发送红包',
  'red_packet.back': '退回红包',

  'real.flow': '彩票实时工资',
  'day_lott.flow': '彩票日工资',
  'odds_diff.flow': '彩票赔率差额',
  'day.flow': '哈希日工资',
  'hash_real.flow': '哈希实时工资',
  'hash_odds_diff.flow': '哈希赔率差额',
  'lott.flow': '彩票占成分红',
  'deposit.merchant': '存保证金',
  'transfer.balance': '资金转出',
  'transfer.balance.b': '资金转入',
  'transfer.c.balance': '佣金转出',
  'transfer.c.balance.b': '佣金转入',
  'third.flow': '娱乐月分红',
  'day.slot_flow': '电子日工资',
  'day.live_flow': '百家乐日工资'
  // 'day.sport_flow': "体育日工资",
  // 'day.poker_flow': "棋牌日工资",
  // 'day.lottery_flow':"娱乐彩票日工资",
  // 'day.fish_flow': "捕鱼日工资",
  // 'day.esport_flow' :"电竞日工资",
}

const types = {
  'withdrawal.apply': '申请提款',
  'withdrawal.c_flow': '佣金提款',
  'withdrawal.balance': '余额提款',
  payout: '系统派彩',
  'payout.handle': '手动派彩',
  'withdrawal.settled': '提现成功',
  'recharge.settled': '充值成功',
  'withdrawal.fail': '提现失败',
  'withdrawal.fee': '提现手续费',
  'withdrawal.reversed': '提现回退',
  activity: '活动发放',
  deduction: '扣减资金',
  'bot_bet.deduction': '彩票下注',
  'bot_bet.settled': '彩票结算',
  'bot_bet.withdrawal': '彩票提款申请',
  'recharge.test': '测试资金',
  'bonus.settled': '赠金结算',
  'flow_c.settled': '流水佣金结算',
  'self_flow.settled': '返水结算',
  'np_c.settled': '负盈利结算',
  'web_bet.deduction': '网页下注',
  'web_bet.settled': '网页结算',
  'e_charge.settled': '充值成功[新]',
  't_charge.settled': '充值成功[三方]',
  c_flow_to_balance: '佣金转余额:扣减佣金',
  'c_flow_to_balance.b': '佣金转余额:增加余额',
  t_to_c: '余额兑换',
  't_to_c.b': '余额兑换',
  c_to_t: '余额兑换',
  'c_to_t.b': '余额兑换',
  t_to_u: '余额兑换',
  't_to_u.b': '余额兑换',
  u_to_t: '余额兑换',
  'u_to_t.b': '余额兑换',
  u_to_c: '余额兑换',
  'u_to_c.b': '余额兑换',
  c_to_u: '余额兑换',
  'c_to_u.b': '余额兑换',
  t_to_u_c_flow: '佣金兑换',
  't_to_u_c_flow.b': '佣金兑换',
  c_to_u_c_flow: '佣金兑换',
  'c_to_u_c_flow.b': '佣金兑换',
  'game_transfer.in': '三方游戏转回钱包',
  'game_transfer.out': '钱包转出三方游戏',
  'game_transfer.revert': '游戏转账失败退款',
  'red_packet.recv': '领取红包',
  'red_packet.send': '发送红包',
  'red_packet.back': '红包退回',
  'div.flow': '分红',
  'real.flow': '彩票实时工资',
  'day_lott.flow': '彩票日工资',
  'odds_diff.flow': '彩票赔率差额',
  'day.flow': '哈希日工资',
  'hash_real.flow': '哈希实时工资',
  'hash_odds_diff.flow': '哈希赔率差额',
  'lott.flow': '彩票占成分红',
  'day.slot_flow': '电子日工资',
  'day.live_flow': '百家乐日工资',
  'day.sport_flow': '体育日工资',
  'day.poker_flow': '棋牌日工资',
  'day.lottery_flow': '彩票日工资',
  'day.fish_flow': '捕鱼日工资',
  'day.esport_flow': '电竞日工资',
  game_transfer: '娱乐记录',
  'deposit.merchant': '存保证金',
  'transfer.balance': '资金转出',
  'transfer.balance.b': '资金转入',
  'transfer.c.balance': '佣金转出',
  'transfer.c.balance.b': '佣金转入',
  'third.flow': '娱乐月分红',
  'return_1.settled': '老用户回归一重礼物',
  'return_2.settled': '老用户回归二重礼物',
  'opening.settled': '开业专场',
  'weekly_climb.settled': '每周冲榜'
}
const typeArr = Object.keys(typeMap)
//类型
const statusList = [
  {
    name: '全部类型',
    label: '全部',
    value: null
  },
  ...typeArr.map(k => ({
    label: typeMap[k],
    value: k
  }))
]

const ResultItem = ({ item }) => {
  const { username, id, balance, amount, extra } = item
  return (
    <BetweenFlex
      padding="10px"
      mb="10px"
      bg="#fff"
      borderRadius="8px"
      height="auto"
      flexDirection="column"
      style={{ boxShadow: '0 0 12px 0 #cfdff0', width: '100%', gap: '5px' }}
    >
      <BetweenFlex>
        <Text fontSize="12px" color="#575E71" mt="4px">
          {maskAccount(username)}
        </Text>
        <StartFlex width="auto">
          <Text color="#575E71">{id}</Text>
          <Img
            onClick={() => {
              copyTextToClipboard(id)
              Toast.success('复制成功', 1.5)
            }}
            src={require('assets/agent/copy.png')}
            width="12px"
            height="auto"
            ml="10px"
          />
        </StartFlex>
      </BetweenFlex>
      <div style={{ borderBottom: '1px solid #f1f1f1 ', width: '100%' }} />
      <BetweenFlex>
        <Text color="#575e71" fontSize="12px">
          {types[item?.type] || '红包退回'}
        </Text>
        <StartFlex width="auto">
          <CurrencyIcon width={'14px'} type={item?.currency} />
          <Text color="#575e71" fontSize="12px" ml="6px">
            {amount}
          </Text>
        </StartFlex>
      </BetweenFlex>
      <StartFlex>
        <Text fontSize="12px" color={'#aab7cf'}>
          账户余额度 {balance} {CURRENCY_UNIT[item?.currency]}
        </Text>
      </StartFlex>
      <StartFlex>
        <Text color="#aab7cf" fontSize="12px">
          {formatTime(item?.created, 'YYYY-MM-DD')}
        </Text>
        <Text color="#aab7cf" fontSize="12px">
          {formatTime(item?.created, 'HH:mm:ss')}
        </Text>
      </StartFlex>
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
    </BetweenFlex>
  )
}
const Filter = props => {
  const [dropdownVisible, setDropdownVisible] = useState(false)
  const [currentType, setCurrentType] = useState('')
  const { rate = {} } = useSelector(state => state.agent)
  const {
    lott_odds,
    real_rate,
    lott_real_rate,
    cfc_id,
    hash_cfc_id,
    hash_odds
  } = rate
  const { is_merchant } = useSelector(state => state.user)

  return (
    <StartFlex
      flexDirection="column"
      bg="#fff"
      height="auto"
      padding="5px 0"
      maxWidth="500px"
      style={{ position: 'fixed', top: '105px', zIndex: 1 }}
    >
      <BetweenFlex height="auto" padding="0 10px" style={{ gap: '10px' }}>
        <CurrencyFilter
          {...props}
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
          width="29%"
          top="138px"
        />
        <StatusFilter
          {...props}
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
          TYPE={'type'}
          statusList={statusList.filter(item => {
            if (item.value === 'odds_diff.flow') {
              return lott_odds > 1900
            }
            if (
              item.value === 'lott.flow' ||
              item.value === 'deposit.merchant'
            ) {
              return (
                real_rate >= 0.02 &&
                lott_real_rate >= 0.02 &&
                lott_odds === 1940 &&
                hash_odds === 1950
              )
            }
            if (item.value === 'third.flow') {
              return is_merchant
            }
            // 自由注册无法显示
            if (
              [
                'day_lott.flow',
                'day.flow',
                'lott.flow',
                'deposit.merchant'
              ].includes(item.value)
            ) {
              const condition = cfc_id || hash_cfc_id || is_merchant
              return condition
            }
            return true
          })}
          width="29%"
          top="138px"
        />
        <TeamTimeFilter
          {...props}
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
          width="29%"
          top="138px"
        />

        <TeamFilter
          {...props}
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
  const { data = [] } = res
  return (
    <div style={{ marginTop: '30px', width: '100%' }}>
      {data.map((s, i) => (
        <ResultItem key={i} item={s} />
      ))}
    </div>
  )
}
export default () => {
  const { t } = useTranslation()
  const state = useFilter({
    action: fetchTeamDetails,
    initialFilters: {
      created_dr: teamViewTimeList[0]?.value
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
