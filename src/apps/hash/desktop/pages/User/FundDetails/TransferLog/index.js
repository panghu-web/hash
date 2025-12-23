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
// import { navigate } from '@reach/router'
import { CURRENCY_UNIT } from 'enum'
import { formatTime, copyTextToClipboard, formatAccount, maskAccount } from 'utils'
import { Toast } from 'antd-mobile'
import { fetchAccountTeamLogs } from 'slices/withdrawal'
import { ListLoading } from 'components/Loading'
import {
  NoData,
  currencyDefaultList,
  desktopTimeOptions
} from 'components/Filter'
import CurrencyIcon from 'components/CurrencyIcon'
import useFetchList from 'hooks/useFetchList'
import { Select, DatePicker, Radio, Pagination } from 'antd'
import IconFont from 'components/IconFont2'
import moment from 'moment'
import {
  DesktopQueryTargetTab,
  DesktopAccount
} from 'apps/hash/desktop/components/DesktopFilter'
import {
  STATUSENUMS,
  LOGTYPEENUMS3,
  SOURCEENUMS3
} from 'components/EnvelopeCenter/components/EnvelopeForm/EnumData'

const { RangePicker } = DatePicker
const { Option } = Select
const Ellipsis = styled(Text)`
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
`
//类型
const typeList = [
  {
    name: '全部类型',
    label: '全部',
    value: [
      'transfer.balance',
      'transfer.balance.b',
      'transfer.c.balance',
      'transfer.c.balance.b',
      'red_packet.recv',
      'red_packet.send',
      'red_packet.back'
    ]
  },
  { label: '余额转出', value: ['transfer.balance'] },
  { label: '余额转入', value: ['transfer.balance.b'] },
  { label: '佣金转出', value: ['transfer.c.balance'] },
  { label: '佣金转入', value: ['transfer.c.balance.b'] },
  { label: '红包已发送', value: 'red_packet.send' },
  { label: '红包已领取', value: 'red_packet.recv' },
  { label: '红包已退回', value: 'red_packet.back' }
]

//type
const TypeMaps = {
  'transfer.balance': '余额转出',
  'transfer.balance.b': '余额转入',
  'transfer.c.balance': '佣金转出',
  'transfer.c.balance.b': '佣金转入'
}

const ResultItem = ({ item, index, columns }) => {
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
const Filter = props => {
  const { filters, setFilterValue, resetFilters, fetchData } = props
  return (
    <StartFlex flexDirection="column" height="auto">
      <StartFlex height="auto">
        <DesktopQueryTargetTab
          value={filters.t_type}
          onChange={val => {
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
            状态
          </Text>
          <Select
            value={JSON.stringify(filters.type_in) || null}
            style={{ width: 130 }}
            onChange={v => {
              setFilterValue('type_in', JSON.parse(v))
            }}
          >
            {typeList
              .map(s => ({ ...s, value: JSON.stringify(s.value) }))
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

const Result = ({ res, columns }) => {
  const { data = [] } = res
  console.log('data', data)
  return (
    <>
      {data
        .filter(i => !(i?.extra?.display === false))
        .map((s, i) => (
          <ResultItem key={i} item={s} index={i} columns={columns} />
        ))}
    </>
  )
}

const TransferLog = () => {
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
          <CenterFlex flexDirection="column" height="auto">
            <Text color="#575e71" fontSize="12px">
              {maskAccount(item?.extra?.from_username) || SOURCEENUMS3[item.extra?.recv_source] || ''}
            </Text>
            <Text color="#575e71" fontSize="12px">
              {TypeMaps[item?.type] || LOGTYPEENUMS3[item?.type] || ''}
            </Text>
          </CenterFlex>
        )
      }
    },
    {
      label: '注单编号',
      width: '12%',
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
      label: '金额',
      width: '12%',
      render: ({ item }) => {
        return (
          <Text fontSize="12px" color={'active'}>
            {item.amount}
          </Text>
        )
      }
    },
    {
      label: '币种',
      width: '12%',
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
      width: '10%',
      render: ({ item }) => {
        return (
          <Text fontSize="12px" color={'#24b3a2'}>
            {STATUSENUMS[item.status] || '成功'}
          </Text>
        )
      }
    },
    {
      label: '时间',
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
      label: '流水',
      width: '8%',
      render: ({ item }) => {
        return (
          <Text fontSize="12px" color={'active'}>
            {item?.extra?.flow || 0}
          </Text>
        )
      }
    },
    {
      label: '链接',
      width: '14%',
      render: ({ item }) => {
        return (
          <Ellipsis maxWidth="90%" fontSize="12px" color={'active'}>
            {item.extra?.link || ''}
          </Ellipsis>
        )
      }
    }
  ]

  const columnList = useMemo(() => {
    if (filters.t_type === 'user') {
      return columns.filter(i => !['账号'].includes(i.label))
    }
    return columns
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
        <Result res={{ data: list }} columns={columnList} />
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
export default TransferLog
