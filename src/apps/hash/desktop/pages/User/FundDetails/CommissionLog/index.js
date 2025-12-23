import React, { useMemo } from 'react'
import { Select, DatePicker, Radio, Pagination } from 'antd'
import moment from 'moment'
import { useSelector } from 'react-redux'
// import { navigate } from '@reach/router'
import {
  CenterFlex,
  StartFlex,
  BetweenFlex,
  Text,
  Button,
  Flex
} from 'components/El'
import { CURRENCY_UNIT } from 'enum'
import { formatTime, formatAccount } from 'utils'
import { fetchAccountTeamLogs } from 'slices/withdrawal'
import { ListLoading } from 'components/Loading'
import {
  NoData,
  currencyDefaultList,
  desktopTimeOptions
} from 'components/Filter'
import CurrencyIcon from 'components/CurrencyIcon'
import useFetchList from 'hooks/useFetchList'
import {
  DesktopQueryTargetTab,
  DesktopAccount
} from 'apps/hash/desktop/components/DesktopFilter'

const { RangePicker } = DatePicker
const { Option } = Select

//类型
const typeList = [
  {
    name: '全部类型',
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
  {
    label: '彩票日工资',
    value: ['day_lott.flow']
  },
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
const TypesMaps = {
  'real.flow': '实时工资',
  'hash_real.flow': '实时工资',
  'day.flow': '日结工资',
  'day_lott.flow': '日结工资',
  'odds_diff.flow': '赔率差额',
  'hash_odds_diff.flow': '赔率差额',
  'day.slot_flow': '日结工资',
  'day.live_flow': '日结工资',
  'day.sport_flow': '日结工资',
  'day.poker_flow': '日结工资',
  'day.lottery_flow': '日结工资',
  'day.fish_flow': '日结工资',
  'day.esport_flow': '日结工资',
  'activity': '活动',
  'hash_job_real.flow': '活动',
  'lott_job_real.flow': '活动',
  'c_flow_to_balance': '游戏余额',
  'pl35_active.settled': '活动',
  'first_pay.settled': '活动', 
  'slot_flow.settled': '活动',
  'daily.settled': '活动',
}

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
  'web_bet.settled': '注单已结算',
  'hash_job_real.flow': '哈希双重返水',
  'lott_job_real.flow': '彩票双重返水',
  'pl35_active.settled': '幸运排列5活动',
  'first_pay.settled': '新用户首存', 
  'slot_flow.settled': '每日电子投注福利',
  'daily.settled': '每日充值赠送',
}

const directionMap = {
  IN: '已到账',
  OUT: '转出成功'
}

const columns = [
  {
    label: '账号',
    width: '10%',
    render: ({ item }) => {
      return (
        <Text color="#575e71" fontSize="12px">
          {formatAccount(item?.username)}
        </Text>
      )
    }
  },
  {
    label: '类型',
    width: '10%',
    render: ({ item }) => {
      return (
        <Text color="#575e71" fontSize="12px">
          {TypesMaps[item?.type]}
        </Text>
      )
    }
  },
  {
    label: '来源',
    width: '12%',
    render: ({ item }) => {
      return (
        <CenterFlex>
          <Text color="#575e71" fontSize="12px">
            {TypeMaps[item?.type]}
          </Text>
        </CenterFlex>
      )
    }
  },
  {
    label: '金额',
    width: '12%',
    render: ({ item }) => {
      return (
        <Text fontSize="12px" color="active">
          {item.amount > 0 ? '+' : ''}
          {item.amount}
        </Text>
      )
    }
  },
  {
    label: '币种',
    width: '8%',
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
    label: '状态',
    width: '12%',
    render: ({ item }) => {
      return (
        <Text fontSize="12px" color={'#575e71'}>
          {directionMap[item?.direction]}
        </Text>
      )
    }
  },
  {
    label: '时间',
    width: '16%',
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
    label: '说明',
    width: '20%',
    render: ({ item }) => {
      return (
        <Text color="#ff3636" fontSize="11px">
          {item?.extra?.description}
        </Text>
      )
    }
  }
]

const ResultItem = ({ item, columnList = [], index }) => {
  return (
    <BetweenFlex
      height="40px"
      onClick={e => {
        // navigate('/user/recharge_details', { state: { item } })
      }}
    >
      {columnList.map((s, i) => {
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
const Filter = (props) => {
  const { filters, setFilterValue, resetFilters, fetchData } = props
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
        } else if (value === 'third.flow') {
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
    <StartFlex flexDirection="column" height="auto">
      <StartFlex height="auto">
        <DesktopQueryTargetTab
          value={filters.t_type}
          onChange={(val) => {
           setFilterValue('t_type', val)
          }}
        />
        <StartFlex width="auto" margin="0 15px">
          <Text color="#575e71" fontSize="13px" mr="15px">
            币种
          </Text>
          <Select
            value={filters.currency || null}
            style={{ width: 120 }}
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
          <Text color="#575e71" fontSize="13px" ml="15px" mr="15px">
            来源
          </Text>
          <Select
            value={JSON.stringify(filters.type_in) || null}
            style={{ width: 130 }}
            onChange={v => {
              setFilterValue('type_in', JSON.parse(v))
            }}
          >
            {typeDataList.map(s => ({ ...s, value: JSON.stringify(s.value) }))
              .map((s, i) => {
                return (
                  <Option value={s.value} key={i}>
                    {s.label}
                  </Option>
                )
              })}
          </Select>
        </StartFlex>
        {filters.t_type === 'team' && <DesktopAccount {...props} />}
      </StartFlex>
      <BetweenFlex height="auto" mt="5px">
        <StartFlex width="auto">
          <Text color="#575e71" fontSize="13px" width="60px">
            选择日期
          </Text>
          <RangePicker
            onChange={(date, dateString) => {
              setFilterValue('created_dr', dateString?.join('~'))
            }}
            style={{
              width: 220
            }}
            allowClear={false}
            suffixIcon={<></>}
            // locale={locale}
            value={filters?.created_dr
              ?.split('~')
              .map(s => moment(s, 'YYYY-MM-DD'))}
            format={'YYYY-MM-DD'}
          />
          <Radio.Group
            value={filters?.created_dr}
            style={{
              marginLeft: '15px'
            }}
            onChange={e => {
              setFilterValue('created_dr', e.target.value)
            }}
          >
            {desktopTimeOptions.map((s, i) => {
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

const Result = ({ res, columnList }) => {
  const { data = [] } = res
  return (
    <>
      {data.map((s, i) => (
        <ResultItem key={i} item={s} columnList={columnList} index={i} />
      ))}
    </>
  )
}

const CommissionLog = () => {
  const state = useFetchList({
    action: fetchAccountTeamLogs,
    initialFilters: {
      created_dr: desktopTimeOptions[0]?.value,
      page: 1,
      limit: 10,
      type_in: typeList[0]?.value,
      t_type: 'user'
    }
  })
  const { list, loading, total, filters, setFilterValue } = state
  function onShowSizeChange(current, pageSize) {
    setFilterValue('limit', pageSize)
  }
  function onChange(page, pageSize) {
    setFilterValue('page', page)
  }
  const columnList = useMemo(() => {
    if (filters.t_type === 'user') {
      return columns.filter(i => !['账号'].includes(i.label))
    }
    return columns
  }, [filters.t_type])
  return (
    <StartFlex flexDirection="column" padding="10px" height="auto">
      <Filter {...state} />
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
          {columnList.map((s, i) => {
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
        <Result res={{ data: list }} columnList={columnList}/>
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
export default CommissionLog
