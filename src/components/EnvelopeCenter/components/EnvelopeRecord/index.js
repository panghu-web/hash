import React, { useState, useMemo, useEffect } from 'react'
import styled from 'styled-components'
import { Flex, CenterFlex, StartFlex, BetweenFlex, Text } from 'components/El'
import { Header } from 'components/Header'
import { CURRENCY_UNIT } from 'enum'
import { formatDateTime, getLocalCache, removeLocalCache } from 'utils'
import { useTranslation } from 'react-i18next'
import { useLocation } from '@reach/router'
import { useDispatch } from 'react-redux'
import {
  fetchEnvelopeLogList,
  fetchEnvelopeLogDetail,
  cancelSendRed
} from 'slices/envelope'
import { ListLoading } from 'components/Loading'
import {
  NoData,
  CurrencyFilter,
  StatusFilter,
  TimeFilter,
  timeList,
  useFilter
} from 'components/Filter'
import CurrencyIcon from 'components/CurrencyIcon'
import DetailModal from './DetailModal'
import SimpleDetailModal from './SimpleDetailModal'
import MultipleDetailModal from './MultipleDetailModal'
import { Toast } from 'antd-mobile'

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
  settled,
  resetListRelated,
  status,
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
        resetListRelated()
        Toast.success('撤销成功', 1.5)
      })
      .catch(error => {
        error && Toast.fail(error?.message, 1.5)
      })
  }

  return (
    <BetweenFlex
      flexDirection="column"
      padding="10px"
      mb="10px"
      bg="#fff"
      borderRadius="8px"
      // height="54px"
      style={{ position: 'relative', boxShadow: '0 0 12px 0 #cfdff0' }}
    >
      <BetweenFlex>
        <CenterFlex flexDirection="column" width="36px">
          <CurrencyIcon type={currency} width="20px" height="auto" />
          <Text fontSize="12px" color="#aab7cf" mt="3px">
            {CURRENCY_UNIT[`${currency}`]}
          </Text>
        </CenterFlex>
        <BetweenFlex
          flexDirection="column"
          ml="5px"
          style={{ alignItems: 'flex-start', flex: 1 }}
        >
          <Text fontSize="14px" color="#6476a0">
            {t(title)}
          </Text>
          <Text mt="7px" fontSize="12px" color="#aab7cf">
            {formatDateTime(created)}
          </Text>
          {(log_type === 0 || log_type === 2) && nums > 1 && (
            <Flex height="auto" mt="5px">
              <Text fontSize="10px" color="#aab7cf">
                已领数量：{recv_nums}/{nums}
              </Text>
              <Text fontSize="10px" color="#aab7cf">
                &nbsp;&nbsp;&nbsp;&nbsp;被领取金额：{recv_amount}
              </Text>
            </Flex>
          )}
        </BetweenFlex>
        <BetweenFlex
          flexDirection="column"
          width="auto"
          style={{ alignItems: 'flex-end' }}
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
        >
          <Text fontSize="14px" color="active">
            {log_type === 0 ? '-' : '+'}
            {amountMemo}
          </Text>
          <Text mt="7px" fontSize="12px" color={'#ef9d23'}>
            {t('查看详情')}
          </Text>
          {status >= 4 && (
            <Text fontSize="12px" color={'#FF3636'}>
              {t('红包已被撤销')}
            </Text>
          )}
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
        </BetweenFlex>
      </BetweenFlex>
      {recv_nums > 0 && log_type === 0 && <Dotted />}
    </BetweenFlex>
  )
}

const WithdrawalFilter = ({ withdrawalType, setWithdrawalType, ...props }) => {
  //   const { t } = useTranslation()
  const [dropdownVisible, setDropdownVisible] = useState(false)
  const [currentType, setCurrentType] = useState('')
  return (
    <StartFlex
      flexDirection="column"
      bg="#fff"
      height="auto"
      padding="5px 0"
      maxWidth="500px"
      style={{ position: 'fixed', top: '44px', zIndex: 1 }}
    >
      <BetweenFlex height="auto" padding="0 10px">
        <CurrencyFilter
          {...props}
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
          top="72px"
        />
        <StatusFilter
          {...props}
          TYPE="log_type"
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
          statusList={logList}
          top="72px"
        />
        <TimeFilter
          {...props}
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
          top="72px"
        />
      </BetweenFlex>
    </StartFlex>
  )
}
const WithdrawalResult = ({
  res,
  withdrawalType,
  onClickRow,
  resetListRelated
}) => {
  const { data = [] } = res
  return (
    <>
      {data.map((s, i) => (
        <WithdrawalResultItem
          key={i}
          {...s}
          withdrawalType={withdrawalType}
          onClickRow={onClickRow}
          resetListRelated={resetListRelated}
        />
      ))}
    </>
  )
}
const EnvelopeRecord = () => {
  const { t } = useTranslation()
  const location = useLocation()
  const dispatch = useDispatch()
  const [visible, setVisible] = useState(false)
  const [visibleSimple, setVisibleSimple] = useState(false)
  const [visibleMultiple, setVisibleMultiple] = useState(false)
  const [rowNo, setRowNo] = useState('')
  const [title, setTitle] = useState('红包详情')
  const [redDetailData, setRedDetailData] = useState(null)
  const [withdrawalType, setWithdrawalType] = useState('balance')
  const state = useFilter({
    action: fetchEnvelopeLogList,
    initialFilters: {
      created_dr: timeList[0]?.value
    }
  })
  const { list, isFetching } = state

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

  return (
     <Layout>
      <Header title={t('我的红包记录')} />
      <StartFlex flexDirection="column" padding="10px" height="auto">
        <WithdrawalFilter
          {...state}
          withdrawalType={withdrawalType}
          setWithdrawalType={setWithdrawalType}
        />
        <div style={{ width: '100%', height: 82 }}></div>
        <WithdrawalResult
          res={{ data: list }}
          withdrawalType={withdrawalType}
          onClickRow={({ nums, log_type, order_no }) => {
            setRedDetailData(null)
            openDetail({ nums, log_type, order_no })
          }}
          resetListRelated={() => {
            state.resetListRelated()
            setTimeout(() => {
              state.fetchData('refresh')
            }, 1000)
          }}
        />
        {isFetching && (
          <CenterFlex height="100px" color="#aab7cf" fontSize="14px">
            {t('正在加载')}...
          </CenterFlex>
        )}
        {list.length === 0 && <NoData />}
        {isFetching && <ListLoading />}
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
     </Layout>
    
  )
}

const Layout = styled.div`
  box-sizing: border-box;
  position: relative;
  min-height: 100vh;
  overflow: hidden;
`

const Dotted = styled(StartFlex)`
  position: absolute;
  right: -4px;
  top: -4px;
  width: 12px;
  height: 12px;
  border-radius: 6px;
  background-color: #ff3636;
`
export default EnvelopeRecord
