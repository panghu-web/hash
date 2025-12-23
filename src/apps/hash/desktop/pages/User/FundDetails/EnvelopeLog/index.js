import React from 'react'
import {
  CenterFlex,
  StartFlex,
  BetweenFlex,
  Text,
  Button,
  Flex
} from 'components/El'
import { CURRENCY_UNIT } from 'enum'
import { copyTextToClipboard, formatTime, numberFiexd } from 'utils'
import { fetchEnvelopeAccountLogList } from 'slices/envelope'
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
import {
  LOGTYPEENUMS3,
  SOURCEENUMS2,
  STATUSENUMS,
  SOURCEENUMS
} from 'components/EnvelopeCenter/components/EnvelopeForm/EnumData'

const { RangePicker } = DatePicker
const { Option } = Select

//类型
const statusList = [
  {
    label: '全部状态',
    value: ['red_packet.recv', 'red_packet.send', 'red_packet.back']
  },
  { label: '已发送', value: ['red_packet.send'] },
  { label: '已领取', value: ['red_packet.recv'] },
  { label: '已退回', value: ['red_packet.back'] }
]

const columns = [
  {
    label: '注单编号',
    width: '10%',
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
          {LOGTYPEENUMS3[item.type]}
        </Text>
      )
    }
  },
  {
    label: '红包货币',
    width: '10%',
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
    label: '方式',
    width: '12%',
    render: ({ item }) => (
      <Text fontSize="12px" color="#575e71">
        {SOURCEENUMS2[item.extra?.recv_source]}
      </Text>
    )
  },
  {
    label: '金额',
    width: '10%',
    render: ({ item }) => {
      return (
        <Text fontSize="12px" color={item.amount < 0 ? '#ff3636' : '#24b3a2'}>
          {item.amount > 0 ? '+' : ''}
          {numberFiexd(item.amount)}
        </Text>
      )
    }
  },
  {
    label: '分享链接',
    width: '16%',
    render: ({ item }) => {
      return (
        <Text
          fontSize="12px"
          color={'active'}
          style={{ wordBreak: 'break-all' }}
        >
          {item.extra?.link}
        </Text>
      )
    }
  },
  {
    label: '领取状态',
    width: '10%',
    render: ({ item }) => {
      return (
        <Text fontSize="12px" color={'#575e71'}>
          {STATUSENUMS[item.status]}
        </Text>
      )
    }
  },
  {
    label: '红包类型',
    width: '10%',
    render: ({ item }) => {
      return (
        <Text fontSize="12px" color={'active'}>
          {SOURCEENUMS[item.extra?.recv_source]}
        </Text>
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
            style={{ width: 120 }}
            onChange={v => {
              setFilterValue('type_in', JSON.parse(v))
            }}
          >
            {statusList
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

const EnvelopeLog = () => {
  const state = useFetchList({
    action: fetchEnvelopeAccountLogList,
    initialFilters: {
      created_dr: desktopTimeOptions[0]?.value,
      page: 1,
      limit: 10,
      type_in: statusList[0]?.value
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
export default EnvelopeLog
