import React, { useState } from 'react'
import {
  CenterFlex,
  StartFlex,
  BetweenFlex,
  Text,
  ColumnFlex,
  Button
} from 'components/El'
import { formatDateTime } from 'utils'
import { useTranslation } from 'react-i18next'
import { ListLoading } from 'components/Loading'
import { Header } from 'components/Header'
import {
  NoData,
  CurrencyFilter,
  StatusFilter,
  TimeFilter,
  timeList,
  useFilter
} from 'components/Filter'
import { navigate } from '@reach/router'
import styled from 'styled-components'
import { fetchEnergyRecord } from 'slices/energy'
import CurrencyIcon from 'components/CurrencyIcon'
const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 130px 0 80px 0;
  overflow: hidden;
  background: #f7f9ff;
`
const showMap = {
  0: '已支付',
  2: '质押中',
  7: '已退款',
  8: '已结算'
}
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
const Input = styled.input`
  width: 100%;
  height: 32px;
  line-height: 32px;
  font-size: 14px;
  padding: 0 15px;
  background: #f2f7ff;
  box-sizing: border-box;
  border-radius: 4px;
  margin-top: 6px;
  color: rgba(0, 0, 0, 0.65);
  ::placeholder {
    color: #aab7cf;
    font-size: 12px;
  }
`
const ResultItem = ({ item }) => {
  const {
    currency,
    created,
    amount,
    status,
    order_no,
    to_address,
    duration,
    type,
    address_num,
    transaction_num
  } = item
  const { t } = useTranslation()
  const [isExpanded, setIsExpanded] = useState(false)

  // 判断是否为批量地址
  const isBatchAddress = address_num > 1

  // 格式化订单号，显示前后部分
  const formatOrderId = orderId => {
    if (!orderId) return ''
    return orderId.length > 20
      ? `${orderId.substring(0, 10)}...${orderId.substring(orderId.length - 8)}`
      : orderId
  }

  // 格式化时间显示
  const formatTime = minutes => {
    if (!minutes) return ''
    if (minutes < 60) return `${minutes}分钟`
    if (minutes < 1440) return `${Math.floor(minutes / 60)}小时`
    return `${Math.floor(minutes / 1440)}天`
  }

  // 解析批量地址
  const parseAddresses = addressStr => {
    if (!addressStr) return []
    return addressStr.split('\n').filter(addr => addr.trim())
  }

  // 获取地址列表
  const addressList = isBatchAddress ? parseAddresses(to_address) : [to_address]

  return (
    <ColumnFlex
      padding="15px"
      mb="10px"
      bg="#fff"
      borderRadius="8px"
      style={{ boxShadow: '0 0 12px 0 #cfdff0' }}
    >
      {/* 订单号行 */}
      <BetweenFlex mb="10px">
        <Text fontSize="12px" color="#575e71">
          订单号:
        </Text>
        <BetweenFlex width="auto">
          <Text fontSize="12px" mr="10px">
            {formatOrderId(order_no)}
          </Text>
          <CenterFlex
            width="auto"
            height="auto"
            fontSize="12px"
            color={statusColorsMap[status].color}
            bg={statusColorsMap[status].bg}
            padding="2px 8px"
            borderRadius="10px"
          >
            {t(showMap[status])}
          </CenterFlex>
        </BetweenFlex>
      </BetweenFlex>

      {/* 接收地址行 */}
      <ColumnFlex mb="10px">
        <BetweenFlex>
          <Text fontSize="12px" color="#575e71">
            {isBatchAddress ? `接收地址(${address_num}个):` : '接收地址:'}
          </Text>
          {isBatchAddress && (
            <Button
              height="auto"
              width="auto"
              bg="transparent"
              color="active"
              padding="2px 5px"
              fontSize="12px"
              onClick={e => {
                e.stopPropagation()
                setIsExpanded(!isExpanded)
              }}
            >
              {isExpanded ? '收起' : '展开'}
            </Button>
          )}
        </BetweenFlex>

        {/* 地址列表显示 */}
        {isBatchAddress ? (
          <ColumnFlex style={{ gap: '2px', marginTop: '5px' }}>
            {(isExpanded ? addressList : addressList.slice(0, 1)).map(
              (addr, index) => (
                <StartFlex key={index}>
                  <Text fontSize="12px" color="#AAB7CF">
                    {index + 1}. {addr}
                  </Text>
                </StartFlex>
              )
            )}
            {!isExpanded && addressList.length > 1 && (
              <Text
                fontSize="12px"
                color="#909FBB"
                style={{ marginTop: '2px' }}
              >
                ...还有{addressList.length - 1}个地址
              </Text>
            )}
          </ColumnFlex>
        ) : (
          <StartFlex>
            <Text
              fontSize="12px"
              color="#AAB7CF"
              style={{ marginTop: '5px', textAlign: 'right' }}
            >
              {to_address}
            </Text>
          </StartFlex>
        )}
      </ColumnFlex>

      {/* 时间行 */}
      <BetweenFlex mb="10px">
        <Text fontSize="12px" color="#575e71">
          时间:
        </Text>
        <Text fontSize="12px" color="#575e71">
          {formatDateTime(created)}
        </Text>
      </BetweenFlex>

      {/* 笔数行 */}
      <BetweenFlex
        mb="10px"
        style={{
          letterSpacing: '0.5px'
        }}
      >
        <Text fontSize="12px" color="#575e71">
          笔数:
        </Text>
        <Text fontSize="12px" color="#575e71">
          <Text color="active">{transaction_num * address_num || 1}</Text>笔 (
          <Text color="active">
            {(transaction_num * address_num || 1) * 65000}
          </Text>
          能量)
        </Text>
      </BetweenFlex>

      {/* 时长行 */}
      <BetweenFlex mb="15px">
        <Text fontSize="12px" color="#575e71">
          时长:
        </Text>
        <Text fontSize="12px" color="#575e71">
          {formatTime(duration)}
        </Text>
      </BetweenFlex>

      {/* 费用和按钮行 */}
      <BetweenFlex>
        <StartFlex
          style={{
            gap: '5px'
          }}
        >
          <Text fontSize="14px" fontWeight="600">
            费用:
          </Text>
          <CurrencyIcon type={currency} size={14} />
          <Text fontSize="14px" color="active">
            {amount}
          </Text>
        </StartFlex>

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
              // 这里可以添加"再来一单"的逻辑
              navigate('/user/energy_rental', {
                state: {
                  repeatOrder: {
                    type: 0,
                    toaddress: to_address,
                    batch_address: isBatchAddress ? to_address : '',
                    address: isBatchAddress ? '' : to_address,
                    pens: transaction_num || 1,
                    time: duration || 60,
                    currency: currency,
                    address_num: address_num || 1
                  }
                }
              })
            }}
          >
            {t('再来一单')}
          </Button>
        )}
      </BetweenFlex>
    </ColumnFlex>
  )
}
const Filter = props => {
  const [dropdownVisible, setDropdownVisible] = useState(false)
  const { filters, setFilterValue } = props
  const [currentType, setCurrentType] = useState('')
  const [toaddress, setAddress] = useState(filters.toaddress)
  const { t } = useTranslation()
  return (
    <ColumnFlex
      padding="5px"
      style={{
        gap: '5px'
      }}
    >
      <BetweenFlex
        height="auto"
        padding="0 10px"
        maxWidth="500px"
        bg="#fff"
        style={{
          gap: '10px'
        }}
      >
        <CurrencyFilter
          {...props}
          top="85px"
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
        />
        <StatusFilter
          {...props}
          top="85px"
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
          isObject={true}
          statusList={statusList}
        />
        <StatusFilter
          {...props}
          top="85px"
          TYPE="type"
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
          isObject={true}
          statusList={typeList}
        />
        <TimeFilter
          {...props}
          top="85px"
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
        />
      </BetweenFlex>
      <StartFlex
        padding="0 10px"
        style={{
          flex: 1,
          gap: '10px'
        }}
      >
        <Input
          value={toaddress}
          onChange={e => {
            setAddress(e.target.value)
          }}
          placeholder="输入地址"
        />
        <Button
          width="auto"
          color="active"
          onClick={() => {
            setFilterValue('toaddress', toaddress)
          }}
        >
          {t('确定')}
        </Button>
      </StartFlex>
    </ColumnFlex>
  )
}
const Result = ({ res }) => {
  const { data = [] } = res
  return (
    <>
      {data.map((s, i) => (
        <ResultItem key={i} item={s} />
      ))}
    </>
  )
}
const RechargeLog = () => {
  const { t } = useTranslation()
  const state = useFilter({
    action: fetchEnergyRecord,
    initialFilters: {
      created_dr: timeList[0]?.value
    }
  })
  const { list, isFetching } = state
  return (
    <Layout>
      <ColumnFlex
        bg="#fff"
        height="auto"
        style={{
          position: 'fixed',
          top: '45px'
        }}
      >
        <Header title={t('快速租赁')} right={<></>} />
        <Filter {...state} />
      </ColumnFlex>

      <StartFlex flexDirection="column" padding="10px" height="auto">
        <Result res={{ data: list }} />
        {isFetching && (
          <CenterFlex height="100px" color="#aab7cf" fontSize="14px">
            {t('正在加载')}...
          </CenterFlex>
        )}
        {list.length === 0 && <NoData />}
        {isFetching && <ListLoading />}
      </StartFlex>
    </Layout>
  )
}
export default RechargeLog
