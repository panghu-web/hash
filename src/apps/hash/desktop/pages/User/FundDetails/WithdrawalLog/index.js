import React, { useMemo } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
// import { useLocation } from '@reach/router'
import { useDispatch } from 'react-redux'
// import { parse } from 'query-string'
import {
  CenterFlex,
  StartFlex,
  BetweenFlex,
  Text,
  Button,
  Flex
} from 'components/El'
import { CURRENCY_UNIT } from 'enum'
import { formatTime, copyTextToClipboard, formatAccount } from 'utils'
import { fetchRechargeTeamLog } from 'slices/recharge'
// fetchWithdrawalsList
// import { setResultData } from 'slices/withdrawal'
import { ListLoading } from 'components/Loading'
import {
  NoData,
  currencyDefaultList,
  desktopTimeOptions
} from 'components/Filter'
import CurrencyIcon from 'components/CurrencyIcon'
import useFetchList from 'hooks/useFetchList'
import useWithdrawalStatus from 'hooks/useWithdrawalStatus'
import { Select, DatePicker, Radio, Pagination } from 'antd'
import IconFont from 'components/IconFont2'
import moment from 'moment'
import { Toast } from 'antd-mobile'
import { setShowModal } from 'slices/ui'
import {
  DesktopQueryTargetTab,
  DesktopAccount
} from 'apps/hash/desktop/components/DesktopFilter'

const { RangePicker } = DatePicker
const { Option } = Select

// const tabData = {
//   balance: { label: '余额提现', value: 'balance' },
//   c_flow: { label: '佣金提现', value: 'c_flow' }
// }

const statusMap = {
  pending: '申请中',
  paying: '付款中',
  waiting_scheduled: '提款中',
  waiting_claim: '提款中',
  deny: '失败',
  cancel: '取消',
  approved: '提现中',
  scheduled: '提现中',
  auto_reviewing: '提现中',
  settled: '提现成功',
  waiting_pay: '待出款'
}
const rechargeMap = {
  pending: '等待到账',
  settled: '成功',
  canceled: '取消',
  approved: '成功',
  reviewing: '等待到账',
  denied: '取消',
  expired: '失效',
  failed: '失败'
}
// 充提明细状态
const statusList = [
  { name: '全部状态', label: '全部', value: null },
  {
    name: '充值成功',
    label: '充值成功',
    value: 'settled&recharge',
  },
  {
    name: '充值等待到账',
    label: '充值等待到账',
    value: 'pending&recharge',
  },
  {
    name: '充值取消',
    label: '充值取消',
    value: 'canceled&recharge',
  },
  {
    name: '余额提款成功',
    label: '余额提款成功',
    value: 'settled&withdraw&balance',
  },
  {
    name: '余额提现中',
    label: '余额提现中',
    value: 'pending&withdraw_balance',
  },
  {
    name: '余额资金退回',
    label: '余额资金退回',
    value: 'canceled&withdraw_balance',
  },
  {
    name: '佣金提款成功',
    label: '佣金提款成功',
    value: 'settled&withdraw&c_flow',
  },
  {
    name: '佣金提现中',
    label: '佣金提现中',
    value: 'pending&withdraw&c_flow'
  },
  {
    name: '佣金资金退回',
    label: '佣金资金退回',
    value: 'canceled&withdraw&c_flow'
  },
]
const statusColorsMap = {
  pending: '#ef9d23',
  paying: '#ef9d23',
  waiting_scheduled: '#ef9d23',
  waiting_claim: '#ef9d23',
  deny: '#ff3636',
  cancel:'#ff3636',
  failed:'#ff3636',
  expired:'#ff3636',
  settled: '#24b3a2',
  approved: '#ef9d23',
  scheduled: '#ef9d23',
  auto_reviewing: '#ef9d23',
  waiting_pay: '#ef9d23'
}

const Ellipsis = styled(Text)`
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
`

const columns = [
  {
    label: '账号',
    value: 'username',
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
    value: 'type',
    width: '8%',
    render: ({ item }) => {
      return (
        <Text color="#575e71" fontSize="12px">
          {item.source === 'recharge' ? '充值' : item.w_type === 'balance' ? '余额提现' : '佣金提现'}
        </Text>
      )
    }
  },
  {
    label: '注单编号',
    value: 'id',
    width: '12%',
    render: ({ item }) => {
      return (
        <CenterFlex
          onClick={() => {
            copyTextToClipboard(item?.bill_no)
            Toast.success('复制成功', 1)
          }}
          style={{
            cursor: 'pointer'
          }}
        >
          <Ellipsis maxWidth="80%" color="#575e71" fontSize="12px" mr="6px">
            {item?.bill_no}
          </Ellipsis>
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
    label: '金额',
    value: 'amount',
    width: '12%',
    render: ({ item }) => {
      return (
        <Text color="active" fontSize="12px">
          {item?.amount}
        </Text>
      )
    }
  },
  {
    label: '币种',
    value: 'currency',
    width: '8%',
    render: ({ item }) => {
      return (
        <CenterFlex height="auto">
          <CurrencyIcon type={item?.currency} />
          <Text color="#575e71" fontSize="12px" ml="6px">
            {CURRENCY_UNIT[item?.currency]}
          </Text>
        </CenterFlex>
      )
    }
  },
  {
    label: '到账金额',
    value: 'amount_settled',
    width: '12%',
    render: ({ item }) => {
      return (
        <Text color="active" fontSize="12px">
          {item?.amount_settled}
        </Text>
      )
    }
  },
  {
    label: '状态',
    value: 'status',
    width: '8%',
    render: ({ item }) => {
      return (
        <Text fontSize="12px" color={statusColorsMap[item?.status]}>
          {item.source === 'recharge' ? rechargeMap[item?.status] : statusMap[item?.status]}
        </Text>
      )
    }
  },
  {
    label: '时间',
    value: 'created',
    width: '16%',
    render: ({ item }) => {
      return (
        <CenterFlex flexDirection="column" height="auto">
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
    value: 'description',
    width: '14%',
    render: ({ item }) => {
      return (
        <CenterFlex
          flexDirection="column"
          style={{
            overflow: 'hidden'
          }}
        >
          {item?.description && item?.status === 'deny' && (
            <Text
              fontSize="10px"
              color="#aab7cf"
              textAlign="center"
              style={{ wordBreak: 'break-all' }}
            >
              {item?.description}
            </Text>
          )}
          {['approved', 'scheduled'].includes(item?.status) && (
            <Text
              fontSize="10px"
              color="#aab7cf"
              textAlign="center"
              style={{ wordBreak: 'break-all' }}
            >
              预计2小时左右到账
            </Text>
          )}
        </CenterFlex>
      )
    }
  },
  {
    label: '操作',
    value: 'action',
    width: '12%',
    render: ({ item, onClick, onCancel }) => {
      if (item.source === 'recharge') return  null
      return (
        <CenterFlex height="auto">
          <Button
            color="active"
            fontSize="12px"
            onClick={() => onClick && onClick(item)}
          >
            详情
          </Button>
          {['pending', 'waiting_claim'].includes(item.status) &&  (
             <Button
                color="#575e71"
                fontSize="12px"
                onClick={() => onCancel && onCancel(item)}
              >
                取消
              </Button>
          )}
         
        </CenterFlex>
      )
    }
  },
]

const ResultItem = ({ item, columnList, index, onClick, onCancel }) => {
  return (
    <BetweenFlex
      height="40px"
      onClick={e => {
        // navigate('/user/recharge_details', { state: { item } })
      }}
    >
      {columnList.map((s, i) => {
        const { width, field, value, render } = s
        return (
          <CenterFlex key={value || i} width={width}>
            {render ? (
              render({
                item,
                index,
                option: s,
                onClick,
                onCancel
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
  const { t } = useTranslation()
  const { filters, setFilterValue, resetFilters, fetchData } = props
  const statusValue = useMemo(() => {
    if (!filters.status) return null
    return filters.w_type ? `${filters.status}&${filters.search_type}&${filters.w_type}` : `${filters.status}&${filters.search_type}`
  }, [filters])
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
            {t('币种')}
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
            订单状态
          </Text>
          <Select
            value={statusValue}
            style={{ width: 120 }}
            onChange={(val) => {
              if (val === null) {
                setFilterValue('status', null)
                setFilterValue('search_type', null)
                setFilterValue('w_type', null)
              } else {
                const values = val.split('&') || []
                if  (values.length === 3) {
                  setFilterValue('status', values[0])
                  setFilterValue('search_type', values[1])
                  setFilterValue('w_type', values[2])
                } else {
                  setFilterValue('status', values[0])
                  setFilterValue('search_type', values[1])
                }
              }
            }}
          >
            {statusList.map((s, i) => {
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

const Result = ({ res, columnList = [], onFetchData }) => {
  const dispatch = useDispatch()
  const { getWithdrawalsDetail, onCancelWithdrawal } = useWithdrawalStatus()
  const { data = [] } = res
  return (
    <>
      {data.map((s, i) => (
        <ResultItem
          key={i}
          item={s}
          index={i}
          columnList={columnList}
          onClick={async() => {
            // dispatch(setResultData(s))
            await getWithdrawalsDetail(s.bill_no)
            dispatch(setShowModal({ type: 'WithdrawalStatus'}))
          }}
          onCancel={() => {
           onCancelWithdrawal(s, () => onFetchData && onFetchData())
          }}
        />
      ))}
    </>
  )
}

const WithdrawalLog = () => {
  // const location = useLocation()
  // const { queryTarget = 'user' } = parse(location.search)
  const state = useFetchList({
      action: fetchRechargeTeamLog,
      initialFilters: {
        created_dr: desktopTimeOptions[0]?.value,
        page: 1,
        limit: 10,
        t_type: 'user'
      }
    })

  const { list, loading, total, filters, setFilterValue, fetchData } = state

  const columnList = useMemo(() => {
    if (filters.t_type === 'user') {
      return columns.filter(i => !['账号'].includes(i.label))
    }
    return columns
  }, [filters.t_type])
  function onShowSizeChange(current, pageSize) {
    setFilterValue('limit', pageSize)
  }
  function onChange(page, pageSize) {
    setFilterValue('page', page)
  }
  return (
    <StartFlex flexDirection="column" padding="10px" height="auto">
      <Filter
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
        <Result res={{ data: list }} columnList={columnList} onFetchData={() => fetchData('refresh')} />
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
export default WithdrawalLog
