import React, { useMemo } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import UserHeader from '../../../components/desktop/UserHeader'
import UserPageLayout from '../../../components/desktop/UserPageLayout'
// import { useLocation } from '@reach/router'
import { useDispatch } from 'react-redux'
// import { parse } from 'query-string'
import {
  CenterFlex,
  StartFlex,
  BetweenFlex,
  Text,
  Button,
  Flex,
  ColumnFlex
} from 'components/El'
import { formatTime, copyTextToClipboard, formatAccount } from 'utils'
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
import { Select, DatePicker, Radio, Pagination, Tooltip } from 'antd'
import moment from 'moment'
import { Toast } from 'antd-mobile'
import { setShowModal } from 'slices/ui'
import { DesktopAccount } from 'apps/hash/desktop/components/DesktopFilter'
import { fetchEnergyRecord } from 'slices/energy'
import { navigate } from '@reach/router'
// import RechargeLog from './RechargeLog'
// import TeamDetails from './TeamDetails'
// import EnvelopeLog from './EnvelopeLog'
// 格式化时间显示
const formatDuration = minutes => {
  if (!minutes) return ''
  if (minutes < 60) return `${minutes}分钟`
  if (minutes < 1440) return `${Math.floor(minutes / 60)}小时`
  return `${Math.floor(minutes / 1440)}天`
}

const showMap = {
  0: '已支付',
  2: '质押中',
  7: '已退款',
  8: '已结算'
}

// type 类型 0 能量 1 带宽 2 算力
const typeMap = [
  {
    name: '全部',
    label: '全部',
    value: null
  },
  {
    name: '能量',
    label: '能量',
    value: 0
  },
  {
    name: '带宽',
    label: '带宽',
    value: 1
  }
]

// type   类型 0 余额购买 1 智能购买  3 激活地址
const typeList = [
  {
    name: '余额购买',
    label: '余额购买',
    value: 0
  },
  {
    name: '智能购买',
    label: '智能购买',
    value: 1
  },
  {
    name: '激活地址',
    label: '激活地址',
    value: 3
  }
]

const statusList = [
  {
    name: '全部状态',
    label: '全部',
    value: null
  },
  {
    name: '已支付',
    label: '已支付',
    value: 0
  },
  {
    name: '质押中',
    label: '质押中',
    value: 2
  },
  {
    name: '已退款',
    label: '已退款',
    value: 7
  },
  {
    name: '已结算',
    label: '已结算',
    value: 8
  }
]
const statusColorsMap = {
  0: {
    bg: '#24B32A2E',
    color: '#24B3A2'
  },
  2: {
    bg: '#E99B252E',
    color: '#EF9D23'
  },
  7: {
    bg: '#FFE5E5',
    color: '#FF3636'
  },
  8: {
    bg: '#E5EBF7',
    color: '#909FBB'
  }
}
const Layout = styled.div`
  position: relative;
  width: 100%;
  box-sizing: border-box;
  padding: 0 0 30px;
`

const { RangePicker } = DatePicker
const { Option } = Select

// const tabData = {
//   balance: { label: '余额提现', value: 'balance' },
//   c_flow: { label: '佣金提现', value: 'c_flow' }
// }

const columns = [
  {
    label: '订单号',
    width: '10%',
    render: ({ item }) => {
      return (
        <Text
          onClick={() => {
            copyTextToClipboard(item?.order_no)
            Toast.success('复制成功', 1)
          }}
          color="active"
          fontSize="12px"
          style={{ cursor: 'pointer' }}
        >
          <Tooltip title={item?.order_no}>
            {formatAccount(item?.order_no)}
          </Tooltip>
        </Text>
      )
    }
  },
  {
    label: '接收地址',
    value: 'type',
    width: '8%',
    render: ({ item }) => {
      // 判断是否为批量地址
      const isBatchAddress = item?.address_num > 1
      return (
        <Text
          onClick={() => {
            copyTextToClipboard(item?.to_address)
            Toast.success('复制成功', 1)
          }}
          color="active"
          fontSize="12px"
          style={{ cursor: 'pointer' }}
        >
          <Tooltip title={item?.to_address}>
            {isBatchAddress
              ? `${item?.to_address.substring(
                  0,
                  6
                )}${item?.to_address.substring(item?.to_address.length - 4)}...`
              : formatAccount(item?.to_address)}
          </Tooltip>
        </Text>
      )
    }
  },
  {
    label: '时间',
    value: 'created',
    width: '12%',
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
    label: '笔数/数量',
    value: 'amount',
    width: '12%',
    render: ({ item }) => {
      const { lease_type, buy_type, nums, transaction_num, address_num } = item

      if (lease_type === 1) {
        // 带宽显示
        return (
          <ColumnFlex height="auto">
            <Text color="#575e71" fontSize="12px">
              {nums || 0} 带宽
            </Text>
          </ColumnFlex>
        )
      } else if (buy_type === 1) {
        // 按能量数量购买
        return (
          <ColumnFlex height="auto">
            <Text color="#575e71" fontSize="12px">
              {nums || 0} 能量
            </Text>
            {nums && (
              <Text color="#575e71" fontSize="12px">
                (预估{Math.ceil((nums || 0) / 65000)}笔)
              </Text>
            )}
          </ColumnFlex>
        )
      } else {
        // 按笔数购买（原有逻辑）
        return (
          <ColumnFlex height="auto">
            <Text color="#575e71" fontSize="12px">
              {transaction_num * address_num || 1} 笔
            </Text>
            <Text color="#575e71" fontSize="12px">
              ({(transaction_num * address_num || 1) * 65000}能量)
            </Text>
          </ColumnFlex>
        )
      }
    }
  },
  {
    label: '时长',
    value: 'currency',
    width: '8%',
    render: ({ item }) => {
      return (
        <Text fontSize="12px" color="#575e71">
          {formatDuration(item?.duration)}
        </Text>
      )
    }
  },
  {
    label: '费用',
    width: '12%',
    render: ({ item }) => {
      return (
        <CenterFlex
          style={{
            gap: '5px'
          }}
        >
          <CurrencyIcon type={item?.currency} size={14} />
          <Text fontSize="14px" color="active">
            {item?.amount}
          </Text>
        </CenterFlex>
      )
    }
  },
  {
    label: '状态',
    value: 'status',
    width: '8%',
    render: ({ item }) => {
      return (
        <CenterFlex
          width="auto"
          height="auto"
          fontSize="12px"
          color={statusColorsMap[item?.status].color}
          bg={statusColorsMap[item?.status].bg}
          padding="2px 8px"
          borderRadius="10px"
        >
          {showMap[item?.status]}
        </CenterFlex>
      )
    }
  },
  {
    label: '类型',
    value: 'type',
    width: '8%',
    render: ({ item }) => {
      return (
        <CenterFlex width="auto" height="auto" fontSize="12px">
          {typeMap.find(s => s.value === item?.lease_type)?.label}
        </CenterFlex>
      )
    }
  },
  {
    label: '租赁类型',
    value: 'type',
    width: '8%',
    render: ({ item }) => {
      return (
        <CenterFlex width="auto" height="auto" fontSize="12px">
          {typeList.find(s => s.value === item?.type)?.label}
        </CenterFlex>
      )
    }
  },
  {
    label: '操作',
    value: 'action',
    width: '12%',
    render: ({ item, onClick, onCancel }) => {
      const {
        type,
        to_address,
        address_num,
        transaction_num,
        duration,
        currency,
        isBatchAddress
      } = item
      if (item.source === 'recharge') return null
      return (
        <CenterFlex height="auto">
          <Button
            color="active"
            fontSize="12px"
            onClick={() => onClick && onClick(item)}
          >
            {[0].includes(type) && (
              <Button
                height="32px"
                width="80px"
                bg="#E1F1FF"
                color="active"
                borderRadius="8px"
                fontSize="12px"
                onClick={e => {
                  e.stopPropagation()
                  // 根据租赁类型和购买类型传递不同的参数
                  if (item.lease_type === 0) {
                    // 能量购买
                    const repeatOrderData = {
                      type: 0,
                      toaddress: to_address,
                      batch_address: isBatchAddress ? to_address : '',
                      address: isBatchAddress ? '' : to_address,
                      time: duration || 60,
                      currency: currency,
                      address_num: address_num || 1,
                      buy_type: item.buy_type || 0,
                      lease_type: item.lease_type || 0,
                      include_bd: item.include_bd || false
                    }

                    // 根据购买类型设置不同的参数
                    if (item.buy_type === 1) {
                      // 按能量数量购买
                      repeatOrderData.nums = item.nums || 0
                    } else {
                      // 按笔数购买（原有逻辑）
                      repeatOrderData.pens = transaction_num || 1
                    }

                    navigate('/user/energy_rental?tabIndex=Energy', {
                      state: {
                        repeatOrder: repeatOrderData
                      }
                    })
                  } else {
                    // 带宽购买
                    navigate('/user/energy_rental?tabIndex=Bandwidth', {
                      state: {
                        repeatOrder: {
                          to_address: to_address,
                          duration: duration || 60,
                          currency: currency,
                          bandwidthQuantity: item.nums || 5000,
                          lease_type: item.lease_type || 1
                        }
                      }
                    })
                  }
                }}
              >
                再来一单
              </Button>
            )}
          </Button>
        </CenterFlex>
      )
    }
  }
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
const Filter = props => {
  const { t } = useTranslation()
  const { filters, setFilterValue, resetFilters, fetchData } = props
  const statusValue = useMemo(() => {
    if (filters.status === undefined || filters.status === null) {
      return null
    }
    return filters.status
  }, [filters])

  const leaseTypeValue = useMemo(() => {
    if (filters.lease_type === undefined || filters.lease_type === null) {
      return null
    }
    return filters.lease_type
  }, [filters])

  return (
    <StartFlex flexDirection="column" height="auto">
      <StartFlex height="auto">
        <StartFlex width="auto" style={{ gap: '15px' }}>
          <StartFlex width="auto" style={{ gap: '5px' }}>
            <Text color="#575e71" fontSize="13px">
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
          </StartFlex>
          <StartFlex width="auto" style={{ gap: '5px' }}>
            <Text color="#575e71" fontSize="13px">
              订单状态
            </Text>
            <Select
              value={statusValue}
              style={{ width: 120 }}
              onChange={val => {
                if (val === null) {
                  setFilterValue('status', null)
                } else {
                  setFilterValue('status', val)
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
          <StartFlex width="auto" style={{ gap: '5px' }}>
            <Text color="#575e71" fontSize="13px">
              租赁类型
            </Text>
            <Select
              value={leaseTypeValue}
              style={{ width: 120 }}
              onChange={val => {
                console.log(val, 'val')
                if (val === null) {
                  setFilterValue('lease_type', null)
                } else {
                  setFilterValue('lease_type', val)
                }
              }}
            >
              {typeMap.map((s, i) => {
                return (
                  <Option value={s.value} key={i}>
                    {s.label}
                  </Option>
                )
              })}
            </Select>
          </StartFlex>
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
          onClick={async () => {
            // dispatch(setResultData(s))
            await getWithdrawalsDetail(s.bill_no)
            dispatch(setShowModal({ type: 'WithdrawalStatus' }))
          }}
          onCancel={() => {
            onCancelWithdrawal(s, () => onFetchData && onFetchData())
          }}
        />
      ))}
    </>
  )
}

const Table = () => {
  // const location = useLocation()
  // const { queryTarget = 'user' } = parse(location.search)
  const state = useFetchList({
    action: fetchEnergyRecord,
    initialFilters: {
      created_dr: desktopTimeOptions[0]?.value,
      page: 1,
      limit: 10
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
        <Result
          res={{ data: list }}
          columnList={columnList}
          onFetchData={() => fetchData('refresh')}
        />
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

const FundDetails = () => {
  const { t } = useTranslation()
  return (
    <UserPageLayout>
      <UserHeader title={t('购买记录')} />
      <Layout>
        <StartFlex flexDirection="column" height="auto">
          <Table />
        </StartFlex>
      </Layout>
    </UserPageLayout>
  )
}
export default FundDetails
