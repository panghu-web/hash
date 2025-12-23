import React, { useState, useMemo, useEffect } from 'react'
import styled from 'styled-components'
import {
  Flex,
  CenterFlex,
  StartFlex,
  BetweenFlex,
  Text,
  Button
} from 'components/El'
import { CURRENCY_UNIT } from 'enum'
import { formatDateTime, getLocalCache, removeLocalCache } from 'utils'
import { useTranslation } from 'react-i18next'
import { useLocation } from '@reach/router'
import { useDispatch, useSelector } from 'react-redux'
import {
  fetchEnvelopeLogList,
  fetchEnvelopeLogDetail,
  cancelSendRed
} from 'slices/envelope'
import { ListLoading } from 'components/Loading'
import {
  NoData,
  desktopTimeOptions,
  currencyDefaultList
} from 'components/Filter'
import useFetchList from 'hooks/useFetchList'
import CurrencyIcon from 'components/CurrencyIcon'
import DetailModal from './DetailModal'
import SimpleDetailModal from './SimpleDetailModal'
import MultipleDetailModal from './MultipleDetailModal'
import { Select, DatePicker, Radio, Pagination } from 'antd'
import IconFont from 'components/IconFont2'
import moment from 'moment'
import { Toast } from 'antd-mobile'

const { RangePicker } = DatePicker
const { Option } = Select

const envelopeMap = {
  0: '发送的红包',
  1: '收到的红包',
  2: '退回的红包'
}
// 红包类型
const logList = [
  { name: '全部红包', label: '全部', value: null },
  ...Object.keys(envelopeMap).map(k => ({
    label: envelopeMap[k],
    value: k
  }))
]

const WithdrawalResultItem = ({
  mode,
  nums,
  recv_nums,
  log_type,
  recv_source,
  recv_amount,
  currency,
  created,
  amount,
  back_amount,
  order_no,
  extra,
  onClickRow,
  status,
  index,
  settled,
  fetchData,
  ...props
}) => {
  const { t } = useTranslation()
  const title = useMemo(() => {
    if (log_type === 1) {
      // 收红包
      const str1 = mode === 0 ? '拼手气红包' : '固定金额红包'
      const str2 =
        recv_source === 1
          ? '-来自-群'
          : extra && extra.red_packet_user_id
          ? `-来自-${extra.red_packet_user_id}`
          : ''
      return str1 + str2
    } else if (log_type === 2) {
      // 退回
      return nums > 1
        ? `${status === 5 ? '手动撤销' : '系统退回'}-来自-多个发送`
        : `${status === 5 ? '手动撤销' : '系统退回'}-来自-单个发送`
    } else {
      if (mode === 0) {
        return nums > 1 ? '拼手气红包-多个发送' : '拼手气红包-单个发送'
      } else {
        return nums > 1 ? '固定金额红包-多个发送' : '固定金额红包-单个发送'
      }
    }
  }, [log_type, mode, recv_source, extra, nums, status])

  const amountMemo = useMemo(() => {
    if (log_type === 2) {
      return back_amount
    } else {
      if (mode === 0) {
        // 拼手气红包
        return amount
      } else {
        // 固定金额红包
        return amount * nums
      }
    }
  }, [amount, back_amount, log_type, mode, nums])

  const dispatch = useDispatch()

  const handleCancelSendRed = id => {
    dispatch(cancelSendRed(id))
      .then(res => {
        fetchData()
        Toast.success('撤销成功', 1.5)
      })
      .catch(error => {
        error && Toast.fail(error?.message, 1.5)
      })
  }

  return (
    <BetweenFlex
      flexDirection="column"
      padding="0 10px"
      borderRadius="8px"
      height="62px"
      onClick={() =>
        onClickRow({
          mode,
          nums,
          recv_nums,
          log_type,
          recv_source,
          order_no
        })
      }
      style={{
        position: 'relative',
        cursor: 'pointer'
      }}
    >
      <BetweenFlex>
        {recv_nums > 0 && log_type === 0 && <Dotted />}
        <CenterFlex flexDirection="column" width="36px">
          <CurrencyIcon type={currency} width="20px" height="auto" />
          <Text fontSize="12px" color="#aab7cf" mt="3px">
            {CURRENCY_UNIT[`${currency}`]}
          </Text>
        </CenterFlex>
        <CenterFlex
          flexDirection="column"
          ml="5px"
          style={{ alignItems: 'flex-start', flex: 1 }}
        >
          <Text fontSize="12px" color="#6476a0">
            {t(title)}
            {recv_nums < nums && status < 3 && !settled && log_type === 0 && (
              <Text
                fontSize="12px"
                color={'active'}
                ml="8px"
                onClick={e => {
                  e.stopPropagation()
                  handleCancelSendRed(props.id)
                }}
              >
                {t('撤销')}
              </Text>
            )}
          </Text>
          <Text fontSize="10px" color="#aab7cf">
            {formatDateTime(created)}
          </Text>
          {(log_type === 0 || log_type === 2) && nums > 1 && (
            <Flex height="auto">
              <Text fontSize="10px" color="#aab7cf">
                已领数量：{recv_nums}/{nums}
              </Text>
              <Text fontSize="10px" color="#aab7cf">
                &nbsp;&nbsp;&nbsp;&nbsp;被领取金额：{recv_amount}
              </Text>
            </Flex>
          )}
        </CenterFlex>
        <CenterFlex
          flexDirection="column"
          width="auto"
          style={{ alignItems: 'flex-end' }}
        >
          <Text fontSize="12px" color="active">
            {log_type === 0 ? '-' : '+'}
            {amountMemo}
          </Text>
          <Text fontSize="12px" color={'#ef9d23'}>
            {t('查看详情')}
          </Text>
          {status >= 4 && (
            <Text fontSize="12px" color={'#FF3636'}>
              {t('红包已被撤销')}
            </Text>
          )}
        </CenterFlex>
        <IconFont
          ml="10px"
          className="icon-right"
          color={'#909fbb'}
          style={{ fontSize: '12px' }}
        />
      </BetweenFlex>
    </BetweenFlex>
  )
}

const WithdrawalFilter = ({
  filters,
  setFilterValue,
  resetFilters,
  fetchData,
  ...props
}) => {
  const { packetData } = useSelector(state => state.envelope)
  return (
    <StartFlex flexDirection="column" height="auto">
      <BetweenFlex height="auto">
        <StartFlex width="auto">
          <Text color="#575e71" fontSize="13px" width="60px">
            红包类型
          </Text>
          <Select
            value={filters.log_type || null}
            style={{ width: 120 }}
            onChange={v => {
              setFilterValue('log_type', v)
            }}
          >
            {logList.map((s, i) => {
              return (
                <Option value={s.value} key={i}>
                  {s.label}
                </Option>
              )
            })}
          </Select>
          <Text color="#575e71" fontSize="13px" ml="15px" mr="15px">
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
        </StartFlex>
        <Text color="#909fbb" fontSize="12px">
          累计已发
          <Text color="#4080ff" fontSize="12px">
            &nbsp;{Math.abs(packetData.red_packet_send_amount) || 0}
          </Text>
        </Text>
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
const WithdrawalResult = ({ res, onClickRow, fetchData }) => {
  const { data = [] } = res
  return (
    <>
      {data.map((s, i) => (
        <WithdrawalResultItem
          key={i}
          {...s}
          onClickRow={onClickRow}
          index={i}
          fetchData={fetchData}
        />
      ))}
    </>
  )
}
const EnvelopeRecord = () => {
  const location = useLocation()
  const dispatch = useDispatch()
  const [visible, setVisible] = useState(false)
  const [visibleSimple, setVisibleSimple] = useState(false)
  const [visibleMultiple, setVisibleMultiple] = useState(false)
  const [rowNo, setRowNo] = useState('')
  const [title, setTitle] = useState('红包详情')
  const [redDetailData, setRedDetailData] = useState(null)
  const state = useFetchList({
    action: fetchEnvelopeLogList,
    initialFilters: {
      created_dr: desktopTimeOptions[0]?.value,
      page: 1,
      limit: 10
    }
  })
  const { list, loading, total, filters, setFilterValue, fetchData } = state

  const handleDetail = async () => {
    const cacheData = getLocalCache('redPacketPush')
    if (cacheData?.order_no) {
      try {
        const res = await dispatch(fetchEnvelopeLogDetail(cacheData.order_no))
        if (res?.code === '0' && res?.data?.detail) {
          const { nums, log_type, order_no } = res.data.detail
          setRedDetailData({ ...res.data.detail, cascade: res.data.cascade })
          openDetail({ nums, log_type, order_no })
        }
        removeLocalCache('redPacketPush')
      } catch (error) {
        removeLocalCache('redPacketPush')
      }
    }
  }
  // 打开红包详情
  const openDetail = ({ nums, log_type, order_no }) => {
    setRowNo(order_no)
    if (nums > 1) {
      if (log_type === 2) {
        setTitle('红包退回详情')
        setVisible(true)
      } else if (log_type === 0) {
        setTitle('红包领取详情')
        setVisibleMultiple(true)
      } else {
        setTitle('红包详情')
        setVisibleMultiple(true)
      }
    } else {
      if (log_type === 0) {
        setTitle('红包详情')
      } else {
        setTitle('红包领取详情')
      }
      setVisibleSimple(true)
    }
  }

  useEffect(() => {
    handleDetail()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location])

  function onShowSizeChange(current, pageSize) {
    setFilterValue('limit', pageSize)
  }
  function onChange(page, pageSize) {
    setFilterValue('page', page)
  }
  return (
    <StartFlex
      flexDirection="column"
      padding="10px"
      height="auto"
      style={{ position: 'relative' }}
    >
      <WithdrawalFilter {...state} />
      <Flex
        flexDirection="column"
        border="1px solid #e7ebf9"
        minHeight="620px"
        mb="10px"
        mt="10px"
        borderRadius="8px"
        style={{
          background:
            'repeating-linear-gradient(0deg,#f6f9fe 0, #f6f9fe 62px, #fff 62px, #fff 124px)'
        }}
      >
        <WithdrawalResult
          res={{ data: list }}
          withdrawalType={'balance'}
          onClickRow={({ nums, log_type, order_no }) => {
            setRedDetailData(null)
            openDetail({ nums, log_type, order_no })
          }}
          fetchData={fetchData}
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
      {visible && (
        <DetailModal
          visible={visible}
          title={title}
          rowNo={rowNo}
          redDetailData={redDetailData}
          onSimple={item => {
            setRowNo(item.order_no)
            setVisibleSimple(true)
          }}
          onClose={() => setVisible(false)}
        />
      )}

      {visibleSimple && (
        <SimpleDetailModal
          visible={visibleSimple}
          title={title}
          rowNo={rowNo}
          redDetailData={redDetailData}
          onClose={() => setVisibleSimple(false)}
        />
      )}
      {visibleMultiple && (
        <MultipleDetailModal
          visible={visibleMultiple}
          title={title}
          rowNo={rowNo}
          redDetailData={redDetailData}
          onSimple={item => {
            setRowNo(item.order_no)
            setRedDetailData(item)
            setTitle('红包领取详情明细')
            setVisibleSimple(true)
          }}
          onClose={() => setVisibleMultiple(false)}
        />
      )}
    </StartFlex>
  )
}

const Dotted = styled(StartFlex)`
  width: 12px;
  height: 12px;
  border-radius: 6px;
  margin-right: 5px;
  background-color: #ff3636;
`
export default EnvelopeRecord
