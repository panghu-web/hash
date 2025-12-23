import React from 'react'
import { useSelector } from 'react-redux'
import { Img } from 'components/El'
import Icon from './IconFont2'

const IMAGES = {
  0: require('assets/currency/USDT.png'),
  1: require('assets/currency/TRX.png'),
  3: require('assets/currency/CNY.png'),

  USDT: require('assets/currency/USDT.png'),
  TRX: require('assets/currency/TRX.png'),
  CNY: require('assets/currency/CNY.png'),
  TRC20: require('assets/currency/TRX.png'),
  bopay: require('assets/recharge/bopay.png'),
  gopay: require('assets/recharge/gopay.png'),
  topay: require('assets/recharge/topay.png'),
  okpay: require('assets/recharge/okpay.png'),
  kkpay: require('assets/recharge/kkpay.png'),
  bank: require('assets/recharge/bankpay.png'),
  bankpay: require('assets/recharge/bankpay.png'),
  alipay: require('assets/recharge/alipay.png'),
  rgalipay: require('assets/recharge/alipay.png'),
  wxpay: require('assets/recharge/wxpay.png'),
  qqpay: require('assets/recharge/qqpay.png'),
  dceppay: require('assets/recharge/dceppay.png'),
  gfpay: require('assets/logo/v6.png'),
  aliqrpay: require('assets/recharge/alipay.png'),
  unionpay: require('assets/recharge/unionpay.png')
}
const ICONS = {
  4: {
    name: 'icon-U-gu',
    color: '#24b3a2'
  },
  5: {
    name: 'icon-C-gu',
    color: '#ff3636'
  },
  USDT_FIXED: {
    name: 'icon-U-gu',
    color: '#24b3a2'
  },
  CNY_FIXED: {
    name: 'icon-C-gu',
    color: '#ff3636'
  }
}
export default ({ width = '16px', height = 'auto', type = null, ...props }) => {
  const { currency } = useSelector(state => state.wallet)
  const cType = type !== undefined && type !== null ? type : currency
  return IMAGES[cType] ? (
    <Img width={width} height={height} src={IMAGES[cType]} {...props} />
  ) : (
    <Icon
      className={ICONS[cType]?.name}
      style={{ fontSize: width, color: ICONS[cType]?.color }}
      {...props}
    />
  )
}
