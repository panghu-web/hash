import { useCallback, useMemo } from 'react'
import { useSelector } from 'react-redux'
import { applyCurrencyRate } from './useEnergyRental'
import { CURRENCY_UNIT } from 'enum'
export const useBandwidthRental = (values = {}) => {
  const { bandwidthQuantity, time, currency } = values
  const { config } = useSelector(state => state.energy)
  const { hour_price_bd, day_price_bd, transfer_bd_address } = config
  const { exchangeBalance = {} } = useSelector(state => state.hash) || {}
  //   当前带宽单价 1小时带宽价格 1天带宽价格
  const currentBandwidthPrice = useCallback(() => {
    return time === 60 ? hour_price_bd : day_price_bd
  }, [time, hour_price_bd, day_price_bd])

  // 优先计算 TRX支付金额 如果时间大于1440 则按天计算 * 多少天
  const trxPrice = useCallback(() => {
    return (
      (Number(currentBandwidthPrice()) *
        Number(bandwidthQuantity) *
        (time === 60 ? 1 : time / 1440)) /
      1000000
    )
  }, [currentBandwidthPrice, bandwidthQuantity, time])

  //   支付金额 包含 单位 包含三种币种的价格
  const amount = useCallback(() => {
    return [
      {
        unit: 'USDT',
        price: applyCurrencyRate(trxPrice(), '0', exchangeBalance)
      },
      {
        unit: 'TRX',
        price: applyCurrencyRate(trxPrice(), '1', exchangeBalance)
      },
      {
        unit: 'CNY',
        price: applyCurrencyRate(trxPrice(), '3', exchangeBalance)
      }
    ]
  }, [exchangeBalance, trxPrice])

  //   当前币种的最终带宽价格和原价
  const currentAmount = useCallback(() => {
    return {
      ...amount().find(item => item.unit === CURRENCY_UNIT[currency])
    }
  }, [amount, currency])

  // 根据 当前填入的带宽值 生成时间选项
  // 单地址当天购买带宽小于等于9.9万时，可以选择所有时长；当天购买达到大于等于9.9万时，购买时长只能选择3天以上；
  const timeOptions = useMemo(() => {
    if (bandwidthQuantity <= 99000) {
      return [
        { label: '1小时', value: 60 },
        ...Array.from({ length: 30 }, (_, i) => {
          const days = i + 1
          return {
            label: `${days}天`,
            value: days * 1440 // 1天 = 1440分钟
          }
        })
      ]
    } else {
      return [
        // 从3天开始 到30天
        ...Array.from({ length: 28 }, (_, i) => {
          const days = i + 3
          return {
            label: `${days}天`,
            value: days * 1440 // 1天 = 1440分钟
          }
        })
      ]
    }
  }, [bandwidthQuantity])

  // 带宽预估可转账次数=购买数量/350 整数
  const estimatedTransactions = useCallback(() => {
    return Math.floor(bandwidthQuantity / 350)
  }, [bandwidthQuantity])
  console.log('currentAmount', amount(), currentAmount())
  return {
    currentBandwidthPrice,
    amount,
    currentAmount,
    transfer_bd_address,
    estimatedTransactions,
    timeOptions
  }
}
