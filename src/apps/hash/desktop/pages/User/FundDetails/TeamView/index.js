import React, { useState } from 'react'
import {
  CenterFlex,
  StartFlex,
  BetweenFlex,
  Text,
  Button,
  Flex,
  Img
} from 'components/El'
import { CURRENCY_UNIT } from 'enum'
import { copyTextToClipboard, formatTime, maskAccount } from 'utils'
import { ListLoading } from 'components/Loading'
import {
  currencyDefaultList,
  NoData,
  teamViewTimeList
} from 'components/Filter'
// import { navigate } from '@reach/router'
import CurrencyIcon from 'components/CurrencyIcon'
import useFetchList from 'hooks/useFetchList'
import { Select, Radio, Pagination, Tooltip } from 'antd'
import IconFont from 'components/IconFont2'
import { Toast } from 'antd-mobile'
import styled from 'styled-components'
import { navigate } from '@reach/router'
import { fetchTeamDetails } from '../../../../../../../slices/agent'
import { useSelector } from 'react-redux'

const { Option } = Select

let types = {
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
//提现明细状态
const statusList = [
  { name: '全部状态', label: '全部', value: null },
  ...Object.keys(types).map(k => ({
    label: types[k],
    value: k
  }))
]
const typeShow = {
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

const columns = [
  {
    label: '账号',
    width: '14%',
    field: 'username',
    render: ({ item }) => {
      return (
        <Tooltip title={item?.username}>
          <Text
            style={{
              cursor: 'pointer'
            }}
            color="#575e71"
            fontSize="14px"
            onClick={() => {
              copyTextToClipboard(item?.username)
              Toast.success('复制成功', 1)
            }}
          >
            {maskAccount(item?.username)}
          </Text>
        </Tooltip>
      )
    }
  },
  {
    label: '交易时间',
    width: '14%',
    render: ({ item }) => {
      return (
        <CenterFlex flexDirection="column">
          <Text color="#575e71" fontSize="12px">
            {formatTime(item?.created, 'YYYY-MM-DD')}
          </Text>
          <Text color="#575e71" fontSize="12px">
            {formatTime(item?.created, 'HH:mm:ss')}
          </Text>
        </CenterFlex>
      )
    }
  },
  {
    label: '订单编号',
    width: '12%',
    render: ({ item }) => {
      return (
        <CenterFlex
          onClick={() => {
            copyTextToClipboard(item?.id)
            Toast.success('复制成功', 1)
          }}
          style={{
            cursor: 'pointer'
          }}
        >
          <Text color="#575e71" fontSize="12px" mr="6px">
            {item?.id}
          </Text>
          <IconFont
            className={'icon-copy1'}
            color="active"
            style={{ fontSize: '12px' }}
          />
        </CenterFlex>
      )
    }
  },
  {
    label: '交易类型',
    width: '12%',
    render: ({ item }) => {
      return (
        <Text color="#575e71" fontSize="12px" ml="6px">
          {typeShow[item?.type] || '红包退回'}
        </Text>
      )
    }
  },
  {
    label: '变动币种',
    width: '16%',
    render: ({ item }) => {
      return (
        <CenterFlex>
          <CurrencyIcon type={item?.currency} />
          <Text color="#575e71" fontSize="12px" ml="6px">
            {CURRENCY_UNIT[item?.currency]}
          </Text>
        </CenterFlex>
      )
    }
  },
  {
    label: '变动金额',
    width: '13%',
    field: 'amount',
    color: '#575e71'
  },
  {
    label: '账户余额',
    width: '13%',
    field: 'balance',
    color: '#575e71'
  },
  {
    label: '说明',
    width: '18%',
    render: ({ item }) => {
      return (
        <Text color="#ff3636" fontSize="11px">
          {item?.extra?.description}
        </Text>
      )
    }
  }
]

const ResultItem = ({ item, index }) => {
  return (
    <BetweenFlex
      height="40px"
      onClick={e => {
        // navigate('/user/recharge_details', { state: { item } })
      }}
    >
      {columns.map((s, i) => {
        const { width, field, render } = s
        return (
          <CenterFlex key={i} width={width}>
            {render ? (
              render({
                item,
                index,
                option: s
              })
            ) : (
              <Text
                color="#6476a0"
                fontSize="13px"
                lineHeight="20px"
                textAlign="center"
                style={{ wordBreak: 'break-all' }}
              >
                {item[field]}
              </Text>
            )}
          </CenterFlex>
        )
      })}
    </BetweenFlex>
  )
}
const Input = styled.input`
  width: 140px;
  height: 32px;
  line-height: 32px;
  font-size: 14px;
  padding: 0 15px;
  border: 1px solid #d9d9d9;
  box-sizing: border-box;
  border-radius: 4px;
  color: rgba(0, 0, 0, 0.65);
  ::placeholder {
    color: #aab7cf;
    font-size: 12px;
    padding-left: 15px;
  }
`
const Filter = ({
  filters,
  setFilterValue,
  resetFilters,
  fetchData,
  ...props
}) => {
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
    <StartFlex flexDirection="column" height="auto">
      <BetweenFlex height="auto">
        <StartFlex width="auto">
          <Text color="#575e71" fontSize="13px" mr="15px">
            币种
          </Text>
          <Select
            value={filters.currency || null}
            style={{ width: 120, marginRight: '15px' }}
            onChange={v => {
              setFilterValue('currency', v)
            }}
          >
            {currencyDefaultList.map((s, i) => {
              return (
                <Option value={s.value} key={i}>
                  {s.value !== undefined && s.value !== null && (
                    <CurrencyIcon type={s.value} width="14px" mr="4px" />
                  )}
                  {s.name}
                </Option>
              )
            })}
          </Select>
          <Text color="#575e71" fontSize="13px" width="80px">
            账号/ID查询
          </Text>
          <StartFlex
            width="auto"
            height="32px"
            style={{
              position: 'relative'
            }}
          >
            <Input
              value={props.sub_agent_name}
              onChange={e => {
                props.setSubAgentName(e.target.value)
              }}
              onBlur={e => {
                setFilterValue('sub_agent_name', e.target.value || null)
                setFilterValue('user_id', e.target.value || null)
                // e.target.value && updateHierarchy(e.target.value, -1)
              }}
              placeholder="输入账号/ID"
            />
            {props.sub_agent_name === '' ? (
              <Img
                src={require('assets/agent/search.png')}
                width="14px"
                height="auto"
                style={{
                  position: 'absolute',
                  left: '10px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  zIndex: 0
                }}
              />
            ) : (
              <Img
                src={require('assets/agent/clear.png')}
                width="14px"
                height="auto"
                onClick={() => {
                  // updateHierarchy()
                  props.setSubAgentName('')
                  setFilterValue('sub_agent_name', null)
                  navigate(`/user/fund_details?tabIndex=TeamDetails`)
                }}
                style={{
                  position: 'absolute',
                  right: '10px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  cursor: 'pointer'
                }}
              />
            )}
          </StartFlex>
          <Text color="#575e71" fontSize="13px" ml="15px" mr="15px">
            类型
          </Text>
          <Select
            value={filters.type || null}
            style={{ width: 180 }}
            onChange={v => {
              setFilterValue('type', v)
            }}
          >
            {statusList
              .filter(item => {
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
              })
              .map((s, i) => {
                return (
                  <Option value={s.value} key={i}>
                    {s.label}
                  </Option>
                )
              })}
          </Select>
          <Text color="#575e71" fontSize="13px" ml={'15px'} width="60px">
            订单编号
          </Text>
          <StartFlex
            width="auto"
            height="32px"
            style={{
              position: 'relative'
            }}
          >
            <Input
              value={props.order_no}
              onChange={e => {
                props.setOrderNo(e.target.value)
              }}
              onBlur={e => {
                setFilterValue('order_no', e.target.value || null)
                // e.target.value && updateHierarchy(e.target.value, -1)
              }}
              placeholder="输入订单号"
            />
          </StartFlex>
        </StartFlex>
      </BetweenFlex>
      <BetweenFlex height="auto" mt="5px">
        <StartFlex width="auto">
          <Text color="#575e71" fontSize="13px" width="60px">
            选择日期
          </Text>
          <Radio.Group
            value={filters?.created_dr}
            style={{
              marginLeft: '15px'
            }}
            onChange={e => {
              setFilterValue('created_dr', e.target.value)
            }}
          >
            {teamViewTimeList.map((s, i) => {
              return (
                <Radio.Button value={s.value} key={i}>
                  {s.label}
                </Radio.Button>
              )
            })}
          </Radio.Group>
        </StartFlex>
        <StartFlex width="auto">
          <Button
            height="36px"
            width="100px"
            borderRadius="8px"
            bg="active"
            style={{ cursor: 'pointer' }}
            onClick={() => {
              fetchData()
            }}
          >
            <Text color="#fff" fontSize="14px">
              查询
            </Text>
          </Button>
          <Button
            height="36px"
            width="100px"
            borderRadius="8px"
            ml="15px"
            bg="transparent"
            border="1px solid #4080FF"
            style={{ cursor: 'pointer' }}
            onClick={() => {
              resetFilters()
            }}
          >
            <Text color="active" fontSize="14px">
              重置
            </Text>
          </Button>
        </StartFlex>
      </BetweenFlex>
    </StartFlex>
  )
}

const Result = ({ res }) => {
  const { data = [] } = res
  console.log('data', data)

  return (
    <>
      {data.map((s, i) => (
        <ResultItem key={i} item={s} index={i} />
      ))}
    </>
  )
}

const TeamViewCom = () => {
  const state = useFetchList({
    action: fetchTeamDetails,
    initialFilters: {
      created_dr: teamViewTimeList[0]?.value,
      page: 1,
      limit: 10
    }
  })
  const { list, loading, total, filters, setFilterValue } = state

  function onShowSizeChange(current, pageSize) {
    setFilterValue('limit', pageSize)
  }
  function onChange(page, pageSize) {
    setFilterValue('page', page)
  }
  const [sub_agent_name, setSubAgentName] = useState('')
  const [orderNo, setOrderNo] = useState('')
  return (
    <StartFlex flexDirection="column" padding="10px" height="auto">
      <Filter
        setOrderNo={setOrderNo}
        orderNo={orderNo}
        sub_agent_name={sub_agent_name}
        setSubAgentName={setSubAgentName}
        {...state}
      />
      <Flex
        flexDirection="column"
        border="1px solid #e7ebf9"
        minHeight="442px"
        mb="10px"
        mt="10px"
        borderRadius="8px"
        style={{
          background:
            'repeating-linear-gradient(0deg,#fff 0, #fff 40px, #f6f9fe 40px, #f6f9fe 80px)'
        }}
      >
        <BetweenFlex height="40px">
          {columns.map((s, i) => {
            return (
              <CenterFlex
                key={i}
                width={s.width}
                color="#6476a0"
                fontSize="14px"
                lineHeight="40px"
              >
                {s.label}
              </CenterFlex>
            )
          })}
        </BetweenFlex>
        <Result res={{ data: list }} />
        {list.length === 0 && !loading && <NoData />}
        {loading && <ListLoading relativeParent="absolute" />}
      </Flex>

      {total > filters.limit && (
        <Pagination
          showSizeChanger
          onShowSizeChange={onShowSizeChange}
          onChange={onChange}
          current={filters.page}
          total={total}
          pageSize={filters.limit}
        />
      )}
    </StartFlex>
  )
}
export default TeamViewCom
