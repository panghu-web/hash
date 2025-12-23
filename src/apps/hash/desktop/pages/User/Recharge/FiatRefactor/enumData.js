export const payTypes = [
  { label: '100-1000', value: 0 },
  { label: '300-1000', value: 1 }
]

export const payments = [
  { label: '波币', value: 'bopay', unitText: 'BOB', unitIcon: 'bopay' },
  { label: 'GOPAY', value: 'gopay', unitText: 'GOP', unitIcon: 'gopay' },
  { label: 'OKPAY', value: 'okpay', unitText: 'OKG', unitIcon: 'okpay' },
  { label: 'TOPAY', value: 'topay', unitText: 'TOG', unitIcon: 'topay' },
  { label: 'K-Plus', value: 'kkpay', unitText: 'KKB', unitIcon: 'kkpay' },
  { label: '支付宝', value: 'alipay', unitText: 'CNY', unitIcon: '3' },
  {
    label: '支付宝人工',
    value: 'rgalipay',
    unitText: 'CNY',
    unitIcon: '3'
  },
  { label: '微信支付', value: 'wxpay', unitText: 'CNY', unitIcon: '3' },
  { label: 'QQ钱包', value: 'qqpay', unitText: 'CNY', unitIcon: '3' },
  { label: '数字人民币', value: 'dceppay', unitText: 'CNY', unitIcon: '3' }
]

export const CURRENCY_UNIT = {
  '0': 'USDT',
  '1': 'TRX',
  '3': 'CNY'
}
