import React from 'react'
import {
  CenterFlex,
  StartFlex,
  BetweenFlex,
  Text,
  Button,
  Flex
} from 'components/El'
import { ACTIVITY_NAME, CURRENCY_UNIT, FAIT_INFO } from 'enum'
import { copyTextToClipboard, formatTime } from 'utils'
import { fetchRechargeLog } from 'slices/recharge'
import { ListLoading } from 'components/Loading'
import {
  NoData,
  currencyDefaultList,
  desktopTimeOptions
} from 'components/Filter'
// import { navigate } from '@reach/router'
import CurrencyIcon from 'components/CurrencyIcon'
import useFetchList from 'hooks/useFetchList'
import { Select, DatePicker, Radio, Pagination } from 'antd'
import IconFont from 'components/IconFont2'
import moment from 'moment'
import { Toast } from 'antd-mobile'

const { RangePicker } = DatePicker
const { Option } = Select

// const statusMap = {
//   pending: '等待到账',
//   settled: '成功',
//   canceled: '取消'
// }
const showMap = {
  pending: '等待到账',
  settled: '成功',
  canceled: '取消',
  approved: '成功',
  reviewing: '等待到账',
  denied: '取消'
}
//提现明细状态
const statusList = [
  {
    name: '全部状态',
    label: '全部',
    value: null
  },
  {
    name: '充值等待到账',
    label: '充值等待到账',
    value: { status: 'pending', search_type: 'recharge' }
  },
  {
    name: '充值成功',
    label: '充值成功',
    value: { status: 'settled', search_type: 'recharge' }
  },
  {
    name: '充值取消',
    label: '充值取消',
    value: { status: 'canceled', search_type: 'recharge' }
  },
  {
    name: '活动等待到账',
    label: '活动等待到账',
    value: { status: 'pending', search_type: 'active' }
  },
  {
    name: '活动成功',
    label: '活动成功',
    value: { status: 'settled', search_type: 'active' }
  },
  {
    name: '活动取消',
    label: '活动取消',
    value: { status: 'canceled', search_type: 'active' }
  }
]
const statusColorsMap = {
  pending: '#ef9d23',
  settled: '#24b3a2',
  canceled: '#ff0000',
  approved: '#24b3a2',
  reviewing: '#ef9d23',
  denied: '#ff0000'
}

const columns = [
  {
    label: '注单编号',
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
    label: '发起方向',
    width: '10%',
    render: ({ item }) => {
      return (
        <Text color="#575e71" fontSize="12px">
          {ACTIVITY_NAME[item?.channel_name] ? '活动' : '充值'}
        </Text>
      )
    }
  },
  {
    label: '充值货币',
    width: '13%',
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
    label: '充值方式',
    width: '13%',
    render: ({ item }) => {
      return Boolean(item?.channel_name) ? (
        <CenterFlex width="auto">
          <CurrencyIcon type={item?.channel_name} width="14px" height="auto" />
          <Text fontSize="12px" color="#575e71" pl="5px" lineHeight="12px">
            {FAIT_INFO[item?.channel_name]?.alias ||
              ACTIVITY_NAME[item?.channel_name]}
          </Text>
        </CenterFlex>
      ) : null
    }
  },
  {
    label: '充值金额',
    width: '13%',
    render: ({ item }) => {
      return (
        <Text color="active" fontSize="12px">
          {item?.amount}
        </Text>
      )
    }
  },
  {
    label: '到账状态',
    width: '13%',
    render: ({ item }) => {
      return (
        <Text fontSize="12px" color={statusColorsMap[item?.status]}>
          {showMap[item?.status]}
        </Text>
      )
    }
  },
  {
    label: '到账金额',
    width: '13%',
    render: ({ item }) => {
      return (
        <Text color="active" fontSize="12px">
          {item?.amount_settled}
        </Text>
      )
    }
  },
  {
    label: '充值时间',
    width: '13%',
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
const Filter = ({
  filters,
  setFilterValue,
  resetFilters,
  fetchData,
  setFilters,
  ...props
}) => {
  return (
    <StartFlex flexDirection="column" height="auto">
      <BetweenFlex height="auto">
        <StartFlex width="auto">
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
            订单状态
          </Text>
          <Select
            value={
              !filters.status && !filters.search_type
                ? null
                : JSON.stringify({
                    status: filters.status,
                    search_type: filters.search_type
                  })
            }
            style={{ width: 120 }}
            onChange={v => {
              if (v === null) {
                const { status, search_type, ...rest } = filters
                setFilters({
                  ...rest,
                  page: 1
                })
              } else {
                const parsed = JSON.parse(v)
                setFilters({
                  ...filters,
                  page: 1,
                  status: parsed.status,
                  search_type: parsed.search_type
                })
              }
            }}
          >
            {statusList.map((s, i) => {
              return (
                <Option
                  value={s.value === null ? null : JSON.stringify(s.value)}
                  key={i}
                >
                  {s.label}
                </Option>
              )
            })}
          </Select>
        </StartFlex>
      </BetweenFlex>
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

const Result = ({ res }) => {
  const { data = [] } = res
  return (
    <>
      {data.map((s, i) => (
        <ResultItem key={i} item={s} index={i} />
      ))}
    </>
  )
}

const RechargeLog = () => {
  const state = useFetchList({
    action: fetchRechargeLog,
    initialFilters: {
      created_dr: desktopTimeOptions[0]?.value,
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
export default RechargeLog
