import React, { useMemo } from 'react'
import styled from 'styled-components'
import {
  CenterFlex,
  StartFlex,
  BetweenFlex,
  Text,
  Button,
  Flex
} from 'components/El'
import { CURRENCY_UNIT2 } from 'enum'
import { copyTextToClipboard, formatTime, formatExcItem, formatAccount, filterByOrderNoAndType } from 'utils'
import { fetchExchangeTeamLogs } from 'slices/withdrawal'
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
import { useLocation } from '@reach/router'
import { parse } from 'query-string'
import {
  DesktopQueryTargetTab,
  DesktopAccount
} from 'apps/hash/desktop/components/DesktopFilter'

const { RangePicker } = DatePicker
const { Option } = Select

const Ellipsis = styled(Text)`
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
`

const statusMap = {
  '0': '待兑换',
  '1': '兑换成功',
  '2': '兑换失败',
  '3': '拒绝兑换',
  '4': '退回本金',
  '5': '自动兑换中',
  '6': '退回失败'
}
const statusColorMap = {
  '0': '#ef9d23',
  '1': '#24b3a2',
  '2': '#ff3636',
  '3': '#ff3636',
  '4': 'active',
  '5': '#ef9d23',
  '6': '#ff3636'
}

const typeMap = {
  'u_to_c': 'USDT >> CNY',
  'u_to_t': 'USDT >> TRX',
  'c_to_u': 'CNY >> USDT',
  'c_to_t': 'CNY >> TRX',
  't_to_u': 'TRX >> USDT',
  't_to_c': 'TRX >> CNY',
  'c_to_u_c_flow': 'CNY >> USDT',
  't_to_u_c_flow': 'TRX >> USDT',
  'u_to_cg.b': 'U>>C(固):增加', // 存入
  'u_to_cg': 'U>>C(固):扣减', // 存入
  'c_to_ug.b': 'C>>U(固):增加', // 存入
  'c_to_ug': 'C>>U(固):扣减', // 存入
  'cg_to_u.b': 'C(固)>>U:增加', // 取出
  'cg_to_u': 'C(固)>>U:扣减', // 取出
  'ug_to_c.b': 'U(固)>>C:增加', // 取出
  'ug_to_c': 'U(固)>>C:扣减' // 兑换
}
const typeMaps = {
  'u_to_c': 'USDT >> CNY',
  'u_to_t': 'USDT >> TRX',
  'c_to_u': 'CNY >> USDT',
  'c_to_t': 'CNY >> TRX',
  't_to_u': 'TRX >> USDT',
  't_to_c': 'TRX >> CNY',
  'u_to_c.b': 'CNY >> USDT',
  'c_to_u.b': 'USDT >> CNY',
  'c_to_u_c_flow': 'CNY >> USDT',
  't_to_u_c_flow': 'TRX >> USDT',
  'u_to_cg.b': 'USDT >> CNY',
  'u_to_cg': 'USDT >> CNY',
  'c_to_ug.b': 'CNY >> USDT',
  'c_to_ug': 'CNY >> USDT',
  'cg_to_u.b': 'CNY >> USDT',
  'cg_to_u': 'CNY >> USDT',
  'ug_to_c.b': 'USDT >> CNY',
  'ug_to_c': 'USDT >> CNY'
}

const typesMap = {
  'u_to_c': '余额兑换',
  'u_to_t': '余额兑换',
  'c_to_u': '余额兑换',
  'c_to_t': '余额兑换',
  't_to_u': '余额兑换',
  't_to_c': '余额兑换',
  'c_to_u.b': '余额兑换',
  'u_to_c.b': '余额兑换',
  'c_to_u_c_flow': '佣金兑换',
  't_to_u_c_flow': '佣金兑换',
  'cg_to_u': '取出固率',
  'cg_to_u.b': '取出固率',
  'ug_to_c': '取出固率',
  'ug_to_c.b': '取出固率',
  'u_to_cg': '存入固率',
  'u_to_cg.b': '存入固率',
  'c_to_ug': '存入固率',
  'c_to_ug.b': '存入固率',
}
const typeArr = Object.keys(typeMap)
//类型
const typeList = [
  {
    name: '全部方式',
    label: '全部方式',
    value: null
  },
  ...typeArr.map(k => ({
    label: typeMap[k],
    value: k
  }))
]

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
    label: '注单编号',
    width: '9%',
    render: ({ item }) => {
      return (
        <CenterFlex
          onClick={() => {
            copyTextToClipboard(item?.order_no)
            Toast.success('复制成功', 1)
          }}
          style={{
            cursor: 'pointer'
          }}
        >
          <Ellipsis maxWidth="70%" color="#575e71" fontSize="12px" mr="6px">
            {item?.order_no}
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
    label: '兑换类型',
    width: '9%',
    render: ({ item }) => {
      return (
        <Text color="#575e71" fontSize="12px">
          {item.log_type === 'transfer' ? '转账兑换' : typesMap[item?.type]}
        </Text>
      )
    }
  },
  {
    label: '兑换方式',
    width: '16%',
    render: ({ item }) => {
      const type = typeMaps[item.type]
      const arr = type?.split?.(' >> ')
      return (
        <CenterFlex>
          <CurrencyIcon type={arr?.[0]} />
          <StartFlex color="#575e71" fontSize="12px" width="40px" ml="4px">
            {arr?.[0]}
          </StartFlex>
          <Text color="active" fontSize="12px" mr="4px">
            {'>>'}
          </Text>
          <CurrencyIcon type={arr?.[1]} />
          <StartFlex color="#575e71" fontSize="12px" width="40px" ml="4px">
            {arr?.[1]}
          </StartFlex>
        </CenterFlex>
      )
    }
  },
  {
    label: '汇率',
    width: '16%',
    render: ({ item }) => {
      const { from_currency, exchange_rate, to_currency } = formatExcItem(
        item,
        item.log_type === 'transfer' ? 'transfer' : 'balance'
      )
      return (
        <Text fontSize="12px" color="active">
          1 {CURRENCY_UNIT2[from_currency]} ≈ {exchange_rate}
          {CURRENCY_UNIT2[to_currency]}
        </Text>
      )
      
    }
  },
  {
    label: '兑换额度',
    width: '10%',
    render: ({ item }) => {
      return (
        <CenterFlex>
          <CurrencyIcon type={item?.currency} />
          <StartFlex color="#575e71" fontSize="12px" width="auto" ml="4px">
            {item?.amount}
          </StartFlex>
        </CenterFlex>
      )
    }
  },
  {
    label: '状态',
    width: '8%',
    render: ({ item }) => {
      const { status } = formatExcItem(item, 'balance')
      return (
        <Text fontSize="12px" color={statusColorMap[status]}>
          {statusMap[status]}
        </Text>
      )
    }
  },
  {
    label: '到账额度',
    width: '10%',
    render: ({ item }) => {
      const { to_currency, to_amount } = formatExcItem(item, 'balance')
      return (
        <CenterFlex width="auto">
          <CurrencyIcon type={to_currency} width="14px" height="auto" />
          <Text fontSize="12px" color={'active'} ml="5px">
            {to_amount}
          </Text>
        </CenterFlex>
      )
    }
  },
  {
    label: '时间',
    width: '12%',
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

const ResultItem = ({ item, columnList, index }) => {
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
  return (
    <StartFlex flexDirection="column" height="auto">
      <StartFlex height="auto">
        <DesktopQueryTargetTab
          value={filters.t_type}
          onChange={(val) => {
           setFilterValue('t_type', val)
          }}
        />
        <StartFlex width="auto" margin="0 10px">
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
            兑换方式
          </Text>
          <Select
            value={filters.type || null}
            style={{ width: 160 }}
            onChange={v => {
              if (v) {
                setFilterValue('type_in', null)
                setFilterValue('type', v)
              } else {
                setFilterValue('type', null)
                setFilterValue('type_in', typeArr)
              }
            }}
          >
            {typeList.map((s, i) => {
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

const Balance = () => {
  const location = useLocation()
  const { type } = parse(location.search)
  const state = useFetchList({
    action: fetchExchangeTeamLogs,
    initialFilters: {
      created_dr: desktopTimeOptions[0]?.value,
      page: 1,
      limit: 10,
      t_type: 'user',
      ...(type ? { type } : {})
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
  const dataList = useMemo(() => {
      return filterByOrderNoAndType(list)
    }, [list])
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
        <Result res={{ data: dataList }} columnList={columnList}/>
        {dataList.length === 0 && !loading && <NoData />}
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
export default Balance
