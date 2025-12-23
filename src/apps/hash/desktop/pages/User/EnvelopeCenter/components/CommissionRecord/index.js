import React from 'react'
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
import { formatTime, copyTextToClipboard, formatDateTime, formatName, maskAccount } from 'utils'
import { Toast } from 'antd-mobile'
import { fetchAccountLogs } from 'slices/withdrawal'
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
import { useTranslation } from 'react-i18next'

const { RangePicker } = DatePicker
const { Option } = Select

//类型
const typeList = [
  {
    name: '全部类型',
    label: '全部',
    value: [
      'transfer.balance',
      'transfer.balance.b',
      'transfer.c.balance',
      'transfer.c.balance.b'
    ]
  },
  { label: '余额转出', value: 'transfer.balance' },
  { label: '余额转入', value: 'transfer.balance.b' },
  { label: '佣金转出', value: 'transfer.c.balance' },
  { label: '佣金转入', value: 'transfer.c.balance.b' }
]

const DTypeMaps = {
  'transfer.balance': '给',
  'transfer.c.balance': '给',

  'transfer.balance.b': '来自',
  'transfer.c.balance.b': '来自'
}
//type
const TypeMaps = {
  'transfer.balance': '余额转出',
  'transfer.balance.b': '余额转入',
  'transfer.c.balance': '佣金转出',
  'transfer.c.balance.b': '佣金转入'
}
const uField = {
  'transfer.balance': 'to_username',
  'transfer.c.balance': 'to_username',
  'transfer.balance.b': 'from_username',
  'transfer.c.balance.b': 'from_username'
}
const ResultItem = ({ item }) => {
  const { t } = useTranslation()
  const { amount, created, currency, type, extra = {}, id } = item
  const { flow } = extra
  return (
    <BetweenFlex
      padding="10px"
      mb="10px"
      bg="#fff"
      borderRadius="8px"
      height="auto"
      style={{ boxShadow: '0 0 12px 0 #cfdff0' }}
      // onClick={e => {
      //   navigate('/user/transfer_details', { state: { item } })
      // }}
    >
      <CenterFlex flexDirection="column" width="36px">
        <CurrencyIcon type={currency} width="20px" height="auto" />
        <Text fontSize="12px" color="#aab7cf" mt="4px">
          {CURRENCY_UNIT[`${currency}`]}
        </Text>
      </CenterFlex>
      <BetweenFlex
        flexDirection="column"
        ml="5px"
        style={{ alignItems: 'flex-start', flex: 1 }}
      >
        <Text fontSize="14px" color="#6476a0">
          {t(TypeMaps[type])}-{DTypeMaps[type]}
          {formatName(item?.extra?.[uField[type]])}
        </Text>
        <StartFlex width="auto">
          <StartFlex
            width="auto"
            onClick={() => {
              copyTextToClipboard(item?.id)
              Toast.success('复制成功', 1.5)
            }}
          >
            <Text fontSize="12px" color={'#aab7cf'}>
              {t('订单编号')}:{id || 0}
            </Text>
            <Img
              src={require('assets/agent/copy.png')}
              width="12px"
              height="auto"
              ml="10px"
            />
          </StartFlex>
        </StartFlex>
        <Text fontSize="12px" color="#aab7cf">
          {t('流水倍数')}:{flow || 0}
        </Text>
        <Text fontSize="12px" color="#aab7cf" mt="6px">
          {formatDateTime(created)}
        </Text>
      </BetweenFlex>
      <BetweenFlex
        flexDirection="column"
        width="auto"
        style={{ alignItems: 'flex-end' }}
      >
        <Text fontSize="12px" color="active" fontWeight="600">
          {amount}
        </Text>
        <Text fontSize="12px" color="#24b3a2" mt="6px">
          {t(`成功`)}
        </Text>
      </BetweenFlex>
      <CenterFlex width="auto" ml="10px">
        {/* <Icon
          className={'icon-fanhui'}
          color="#dce5f5"
          style={{ fontSize: '12px', transform: 'rotate(180deg)' }}
        /> */}
      </CenterFlex>
    </BetweenFlex>
  )
}
const Filter = ({
  filters,
  setFilterValue,
  resetFilters,
  fetchData,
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

const Result = ({ res, columns }) => {
  const { data = [] } = res
  return (
    <>
      {data.map((s, i) => (
        <ResultItem key={i} item={s} index={i} columns={columns} />
      ))}
    </>
  )
}

const EnvelopeLog = () => {
  const state = useFetchList({
    action: fetchAccountLogs,
    initialFilters: {
      created_dr: desktopTimeOptions[0]?.value,
      page: 1,
      limit: 10,
      type_in: typeList[0]?.value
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
      label: '注单编号',
      width: '12.5%',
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
      width: '12.5%',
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
      label: filters?.type_in?.includes('transfer.balance')
        ? '收款账号'
        : '转账来自',
      width: '12.5%',
      render: ({ item }) => {
        return (
          <CenterFlex>
            <Text color="#575e71" fontSize="12px">
              {maskAccount(item?.type === 'transfer.balance' ? item?.extra?.to_username : item?.extra?.from_username)}
            </Text>
          </CenterFlex>
        )
      }
    },
    {
      label: '转账货币',
      width: '12.5%',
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
      label: '转账金额',
      width: '12.5%',
      render: ({ item }) => {
        return (
          <Text fontSize="12px" color={'active'}>
            {item.amount}
          </Text>
        )
      }
    },
    {
      label: '流水倍数',
      width: '12.5%',
      render: ({ item }) => {
        return (
          <Text fontSize="12px" color={'active'}>
            {item?.extra?.flow || 0}
          </Text>
        )
      }
    },
    {
      label: '状态',
      width: '10%',
      render: ({ item }) => {
        return (
          <Text fontSize="12px" color={'#24b3a2'}>
            成功
          </Text>
        )
      }
    },
    {
      label: '时间',
      width: '15%',
      render: ({ item }) => {
        return (
          <Text color="#575e71" fontSize="12px">
            {formatTime(item?.created, 'YYYY-MM-DD HH:mm:ss')}
          </Text>
        )
      }
    }
  ]

  return (
    <StartFlex flexDirection="column" padding="10px" height="auto">
      <Filter {...state} />
      <Flex
        flexDirection="column"
        // border="1px solid #e7ebf9"
        minHeight="442px"
        mb="10px"
        mt="10px"
        borderRadius="8px"
        style={{
          background:
            'repeating-linear-gradient(0deg,#fff 0, #fff 40px, #f6f9fe 40px, #f6f9fe 80px)'
        }}
      >
        {/* <BetweenFlex height="40px">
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
        </BetweenFlex> */}
        <Result res={{ data: list }} columns={columns} />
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
export default EnvelopeLog
