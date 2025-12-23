import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { useLocation } from '@reach/router'
import { copyTextToClipboard, formatDateTime, toFixedDown } from 'utils'
import { Toast } from 'antd-mobile'
import { Header } from 'components/Header'
import { CenterFlex, BetweenFlex, StartFlex, Text, Img } from 'components/El'
import { CURRENCY_UNIT, CURRENCY_UNIT2 } from 'enum'
import CurrencyIcon from 'components/CurrencyIcon'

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
const typesMap = {
  'u_to_c': '余额兑换',
  'u_to_t': '余额兑换',
  'c_to_u': '余额兑换',
  'c_to_t': '余额兑换',
  't_to_u': '余额兑换',
  't_to_c': '余额兑换',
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
const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 44px 10px 60px;
  overflow: hidden;
  background: rgba(243, 247, 255, 1);
`

export const Item = ({ item }) => {
  const { t } = useTranslation()
  const {
    initiate_direction,
    redemption_type,
    from_currency,
    to_currency,
    exchange_rate,
    from_amount,
    to_amount,
    status,
    redemption_time,
    bill_no,
    order_no
  } = item

  return (
    <StartFlex
      bg="#fff"
      mt="10px"
      padding="0 10px"
      borderRadius="8px"
      flexDirection="column"
      style={{
        boxShadow: '0 0 12px 0 #cfdff0'
      }}
    >
      {/* 发起方向 */}
      <BetweenFlex height="36px" borderBottom="1px solid #f6f9fe">
        <Text fontSize="12px" color="#909fbb">
          {t('发起方向')}
        </Text>
        <StartFlex width="auto">
          <Text fontSize="12px" color="#24b3a2">
            {t(initiate_direction)}
          </Text>
        </StartFlex>
      </BetweenFlex>
      {/* 兑换类型 */}
      <BetweenFlex height="36px" borderBottom="1px solid #f6f9fe">
        <Text fontSize="12px" color="#909fbb">
          {t('兑换类型')}
        </Text>
        <StartFlex width="auto">
          <Text fontSize="12px" color="#575e71">
            {t(redemption_type)}
          </Text>
        </StartFlex>
      </BetweenFlex>
      {/* 兑换方式 */}
      <BetweenFlex height="36px" borderBottom="1px solid #f6f9fe">
        <Text fontSize="12px" color="#909fbb">
          {t('兑换方式')}
        </Text>
        <CenterFlex width="auto">
          <CurrencyIcon type={from_currency} width="14px" height="auto" />
          <Text fontSize="12px" color="#575e71" ml="5px" lineHeight="12px">
            {CURRENCY_UNIT[from_currency]}
          </Text>
          <Text
            fontSize="12px"
            color="#324558"
            ml="5px"
            mr="5px"
            lineHeight="12px"
          >
            {'>>'}
          </Text>
          <CurrencyIcon type={to_currency} width="14px" height="auto" />
          <Text fontSize="12px" color="#575e71" ml="5px" lineHeight="12px">
            {CURRENCY_UNIT[to_currency]}
          </Text>
        </CenterFlex>
      </BetweenFlex>

      {/* 充值额度 */}
      <BetweenFlex height="36px" borderBottom="1px solid #f6f9fe">
        <Text fontSize="12px" color="#909fbb">
          {t('汇率')}
        </Text>
        <StartFlex width="auto">
          <Text fontSize="12px" color="active" ml="5px">
            1 {CURRENCY_UNIT2[from_currency]} ≈ {exchange_rate}
            {CURRENCY_UNIT2[to_currency]}
          </Text>
        </StartFlex>
      </BetweenFlex>
      {/* 兑换额度 */}
      <BetweenFlex height="36px" borderBottom="1px solid #f6f9fe">
        <Text fontSize="12px" color="#909fbb">
          {t('兑换额度')}
        </Text>
        <CenterFlex width="auto">
          <CurrencyIcon type={from_currency} width="14px" height="auto" />
          <Text fontSize="12px" color={'active'} ml="5px">
            {from_amount}
          </Text>
        </CenterFlex>
      </BetweenFlex>
      {/* 状态 */}
      <BetweenFlex height="36px" borderBottom="1px solid #f6f9fe">
        <Text fontSize="12px" color="#909fbb">
          {t('状态')}
        </Text>
        <StartFlex width="auto">
          <Text fontSize="12px" color={statusColorMap[status]}>
            {t(statusMap[status])}
          </Text>
        </StartFlex>
      </BetweenFlex>
      {/* 到账额度 */}
      <BetweenFlex height="36px" borderBottom="1px solid #f6f9fe">
        <Text fontSize="12px" color="#909fbb">
          {t('到账额度')}
        </Text>
        <CenterFlex width="auto">
          <CurrencyIcon type={to_currency} width="14px" height="auto" />
          <Text fontSize="12px" color={'active'} ml="5px">
            {to_amount}
          </Text>
        </CenterFlex>
      </BetweenFlex>
      {/* 充值时间 */}
      <BetweenFlex height="36px" borderBottom="1px solid #f6f9fe">
        <Text fontSize="12px" color="#909fbb">
          {t('充值时间')}
        </Text>
        <StartFlex width="auto">
          <Text fontSize="12px" color="#575e71">
            {formatDateTime(redemption_time)}
          </Text>
        </StartFlex>
      </BetweenFlex>
      {/* 订单编号 */}
      <BetweenFlex height="36px">
        <Text fontSize="12px" color="#909fbb">
          {t('订单编号')}
        </Text>
        <StartFlex width="auto">
          <StartFlex
            width="auto"
            onClick={() => {
              copyTextToClipboard(bill_no)
              Toast.success('复制成功', 1.5)
            }}
          >
            <Text fontSize="12px" color={'active'}>
              {order_no || bill_no}
            </Text>
            <Img
              src={require('assets/agent/copy.png')}
              width="12px"
              height="auto"
              ml="10px"
            />
          </StartFlex>
        </StartFlex>
      </BetweenFlex>
    </StartFlex>
  )
}

const abbreviationMap = {
  u: 0,
  t: 1,
  c: 3
}

export default () => {
  const { t } = useTranslation()
  const location = useLocation()
  const { item = {}, type = '' } = location?.state
  const fmtItem =
    type === 'balance'
      ? {
          ...item,
          initiate_direction: '兑换',
          redemption_type: typesMap[item?.type],
          from_currency: item?.currency,
          to_currency: abbreviationMap[item?.type?.split('_to_')?.[1]],
          exchange_rate: toFixedDown(item?.extra?.ex_rate),
          from_amount: Math.abs(item?.amount),
          to_amount: Math.abs(item?.extra?.ex_amount),
          status: 1,
          redemption_time: item?.created,
          bill_no: item?.id
        }
      : {
          ...item,
          initiate_direction: '兑换',
          redemption_type: '转账兑换',
          from_currency: item?.currency,
          to_currency: item?.settled_currency,
          exchange_rate: toFixedDown(item?.rate),
          from_amount: Math.abs(item?.amount),
          to_amount: Math.abs(item?.settled_amount),
          status: item.status,
          redemption_time: item?.created,
          bill_no: item?.bill_no?.replace(/^(.{6}).+(.{6})$/, '$1......$2')
        }

  return (
    <Layout>
      <Header
        title={t('兑换详情')}
        bgc={'white'}
        textColor={'#333'}
        serverColor={'#4080FF'}
      />
      <Item item={fmtItem} />
    </Layout>
  )
}
