// 能量租赁所需数据处理

import { useMemo } from 'react'
import { useSelector } from 'react-redux'
import { useEnergyRentalContext } from '../components/EnergyRental/contexts/EnergyRentalContext'
import { CURRENCY_UNIT } from 'enum'
import Decimal from 'decimal.js'
// ========== 常量定义 ==========
const MINUTES_PER_DAY = 1440
const MINUTES_PER_HOUR = 60

// ========== 工具函数 ==========
const safeDecimal = (value, fallback = 0) => {
  try {
    return new Decimal(value ?? fallback)
  } catch {
    return new Decimal(fallback)
  }
}

/**
 * 计算按能量数量购买的相关数据
 * @param {number} energyNums - 能量数量
 * @param {number} standardEnergyPerTransaction - 每笔标准能量数量，默认65000
 * @param {boolean} includeBandwidth - 是否包含带宽
 * @param {number} bandwidthPricePerTransaction - 单笔带宽价格，默认0.3TRX
 * @returns {object} 按能量数量购买的计算结果
 */
const calculateEnergyQuantityPurchase = (
  energyNums,
  standardEnergyPerTransaction = 65000,
  includeBandwidth = false,
  buy_type = 0,
  pens = 1
) => {
  // 预估可转账次数 = 购买能量数量 / 65000
  const estimatedTransactions = Math.floor(
    energyNums / standardEnergyPerTransaction
  )

  // 带宽费用已移到单价计算中，这里不再计算总带宽费用
  return {
    estimatedTransactions,
    bandwidthCost: 0, // 不再在总价中计算带宽费用
    totalEnergyNums: energyNums
  }
}
/**
 * TRON地址格式验证
 * @param {string} address - 地址字符串
 * @returns {boolean} 是否为有效的TRON地址
 */
const isValidTronAddress = address => {
  if (!address || typeof address !== 'string') return false
  const trimmedAddr = address.trim()
  return /^T[A-Za-z0-9]{33}$/.test(trimmedAddr)
}

/**
 * 截断价格到指定小数位数（不进行四舍五入）
 * @param {number} price - 价格
 * @param {number} decimals - 小数位数，默认3位
 * @returns {number} 截断后的价格
 */
const truncatePrice = (price, decimals = 3) => {
  if (typeof price !== 'number' || isNaN(price)) {
    return 0
  }

  const factor = Math.pow(10, decimals)
  return Math.floor(price * factor) / factor
}

/**
 * 格式化截断价格（去除尾数多余的0）
 * @param {number} price - 价格
 * @param {number} decimals - 小数位数，默认3位
 * @returns {string} 格式化后的价格字符串
 */
const formatTruncatedPrice = (price, decimals = 3) => {
  const truncatedPrice = truncatePrice(price, decimals)
  return removeTrailingZeros(truncatedPrice)
}

/**
 * 计算时间相关参数
 * @param {number} time - 时间（分钟）
 * @returns {object} 包含天数、小时数和计费天数的对象
 */
const calculateTimeParams = time => {
  const days = time < MINUTES_PER_DAY ? 1 : Math.ceil(time / MINUTES_PER_DAY)
  const hours = Math.ceil(time / MINUTES_PER_HOUR)
  // 计费天数：小于1天时按1天计，大于等于1天时按实际天数计
  // 1小时（60分钟）= 1天，2天（2880分钟）= 2天
  const billingDays = time < MINUTES_PER_DAY ? 1 : days
  return { days, hours, billingDays }
}

/**
 * 根据时间计算折扣比例
 * @param {number} time - 时间（分钟）
 * @param {number} days - 天数
 * @param {object} config - 配置对象
 * @returns {number} 折扣比例
 */
const getDiscountRate = (time, days, config) => {
  const {
    hour_price_pct,
    day_price_pct,
    day210_price_pct,
    day1130_price_pct
  } = config

  if (days === 1) {
    return time < MINUTES_PER_DAY ? hour_price_pct : day_price_pct || 0.517
  }

  if (days >= 2 && days <= 10) {
    return day210_price_pct
  }

  return day1130_price_pct // 11-30天
}

/**
 * 获取原价折扣率（官方标准折扣率）
 * @param {number} time - 时间（分钟）
 * @param {number} days - 天数
 * @param {object} config - 配置对象
 * @returns {number} 原价折扣比例
 */
const getOriginalDiscountRate = (time, days, config) => {
  // 原价使用官方标准折扣率，通常比优惠折扣率更高
  // 这里可以根据实际业务需求调整折扣率
  if (days === 1) {
    return time < MINUTES_PER_DAY ? 1.0 : 1.0 // 原价不打折或使用标准折扣
  }

  if (days >= 2 && days <= 10) {
    return 1.0 // 原价标准折扣
  }

  return 1.0 // 11-30天原价标准折扣
}

/**
 * 计算原价
 * @param {number} price - 基础价格
 * @param {number} pens - 笔数
 * @param {number} time - 时间（分钟）
 * @param {number} days - 天数
 * @param {object} config - 配置对象
 * @returns {number} 原价
 */
const calculateOriginalPrice = (price, pens, time, days, config) => {
  // 基础价格
  const basePrice = price * pens

  // 获取原价折扣率
  const originalDiscountRate = getOriginalDiscountRate(time, days, config)

  // 计算原价 = 基础价格 * 原价折扣率 + 带宽费用
  const discountedPrice = basePrice * originalDiscountRate
  return discountedPrice + (config.bandwidth_price || 0) * pens
}

/**
 * 计算折扣后的价格
 * @param {number} originalPrice - 原价
 * @param {number} discountRate - 折扣比例
 * @param {number} bandwidthPrice - 带宽价格
 * @param {number} pens - 笔数
 * @returns {number} 折扣后价格
 */
const calculateDiscountedPrice = (
  originalPrice,
  discountRate,
  bandwidthPrice,
  pens
) => {
  const discountedPrice = originalPrice * discountRate
  return discountedPrice + bandwidthPrice * pens
}

/**
 * 计算单笔TRX价格
 * @param {number} price - 基础价格
 * @param {number} pens - 笔数
 * @param {number} discountRate - 折扣比例
 * @param {number} bandwidthPrice - 带宽价格
 * @returns {number} 单笔TRX价格
 */
const calculateSingleTrxPrice = (
  price,
  pens,
  discountRate,
  bandwidthPrice,
  decimals = 6
) => {
  const dPrice = safeDecimal(price)
  const dPens = safeDecimal(pens)
  const dDiscount = safeDecimal(discountRate)
  const dBandwidth = safeDecimal(bandwidthPrice)

  const discountedTotal = dPrice.mul(dPens).mul(dDiscount)
  const discountedSingle = discountedTotal.div(dPens)
  const result = discountedSingle.plus(dBandwidth)

  return result.toDecimalPlaces(decimals, Decimal.ROUND_DOWN).toNumber()
}

/**
 * 应用币种汇率
 * @param {number} trxPrice - TRX价格
 * @param {string|number} currency - 币种
 * @param {object} rates - 汇率对象
 * @returns {number} 转换后的价格
 */
export const applyCurrencyRate = (trxPrice, currency, rates) => {
  const { t_to_u_o = 0, t_to_c_o = 0 } = rates
  const price = new Decimal(String(trxPrice))

  let result

  switch (String(currency)) {
    case '0': // USDT
      result = price.times(t_to_u_o)
      break
    case '1': // TRX
      result = price
      break
    case '3': // CNY
      result = price.times(t_to_c_o || 1) // 避免除以0
      break
    default:
      result = price
  }

  return result.toDecimalPlaces(2, Decimal.ROUND_DOWN).toNumber()
}

/**
 * 去除数字尾数多余的0
 * @param {number} num - 数字
 * @returns {string} 去除多余0后的字符串
 */
const removeTrailingZeros = num => {
  if (typeof num !== 'number' || isNaN(num)) {
    return '0'
  }
  return num.toString().replace(/\.?0+$/, '')
}

/**
 * 格式化价格显示（去除尾数多余的0）
 * @param {number} price - 价格
 * @param {string|number} currency - 币种
 * @param {number} decimals - 小数位数
 * @returns {string} 格式化后的价格字符串
 */
const formatPrice = (price = 0, currency, decimals = 2) => {
  const currencyUnit = CURRENCY_UNIT[String(currency)] || ''

  const result = new Decimal(String(price))
    .toDecimalPlaces(decimals, Decimal.ROUND_DOWN)
    .toNumber()

  return `${result} ${currencyUnit}`
}

/**
 * 解析地址信息
 * @param {string} address - 单个地址
 * @param {string} batchAddress - 批量地址
 * @returns {object} 地址信息对象
 */
const parseAddressInfo = (address, batchAddress) => {
  let toAddress = ''
  let addressNum = 1
  let validAddressNum = 1
  let opType = 0 // 0单个 1批量

  if (batchAddress) {
    // 批量地址处理
    const addresses = batchAddress.split('\n').filter(addr => addr.trim())
    const validAddresses = addresses.filter(addr => isValidTronAddress(addr))

    toAddress = addresses.join('\n')
    addressNum = addresses.length
    validAddressNum = validAddresses.length
    opType = 1
  } else if (address) {
    // 单个地址
    const isValid = isValidTronAddress(address)
    toAddress = address
    addressNum = 1
    validAddressNum = isValid ? 1 : 0
    opType = 0
  }

  return { toAddress, addressNum, validAddressNum, opType }
}

/**
 * 计算激活地址价格
 * @param {object} config - 配置对象
 * @param {number} validAddressNum - 有效地址数量
 * @param {string} currency - 币种
 * @param {object} exchangeRates - 汇率信息
 * @returns {object} 激活价格计算结果
 */
const calculateActivationPrice = (
  config,
  validAddressNum,
  currency,
  exchangeRates,
  addressInfo = {}
) => {
  const { activate_price = 0 } = config

  if (validAddressNum === 0) {
    return {
      totalPrice: 0,
      totalOriginalPrice: 0,
      formattedTotalPrice: formatPrice(0, currency),
      formattedOriginalPrice: formatPrice(0, currency, 2),
      unitPrice: 0
    }
  }

  // 激活地址价格计算：activate_price × 地址数量
  const totalTrxPrice = activate_price * validAddressNum

  // 应用币种汇率
  const totalPrice = applyCurrencyRate(totalTrxPrice, currency, exchangeRates)

  // 使用原价折扣率计算原价
  const originalTrxPrice = config.price * validAddressNum
  const totalOriginalPrice = applyCurrencyRate(
    originalTrxPrice,
    currency,
    exchangeRates
  )

  // 单价（应用汇率后）
  const unitPrice = applyCurrencyRate(activate_price, currency, exchangeRates)

  return {
    totalPrice,
    totalOriginalPrice,
    formattedTotalPrice: formatPrice(totalPrice, currency),
    formattedOriginalPrice: formatPrice(totalOriginalPrice, currency, 2),
    unitPrice: formatTruncatedPrice(unitPrice),
    // API参数
    apiParams: {
      buy_type: 0, // 激活地址默认为按笔数购买
      transaction_num: validAddressNum, // 激活地址的transaction_num为地址数量
      address_num: addressInfo.addressNum || validAddressNum,
      to_address: addressInfo.toAddress || '',
      unit_price: formatTruncatedPrice(unitPrice),
      amount: formatTruncatedPrice(totalPrice),
      duration: 60, // 激活地址默认60分钟
      currency: Number(currency),
      type: 3, // 激活地址的type为3
      op_type: addressInfo.opType || 0
    }
  }
}

/**
 * 计算智能购买监控价格
 * @param {object} config - 配置对象
 * @param {number} validAddressNum - 有效地址数量
 * @param {number} pens - 监控笔数
 * @param {string} currency - 币种
 * @param {object} exchangeRates - 汇率信息
 * @returns {object} 智能购买价格计算结果
 */
const calculateIntelligentPrice = (
  config,
  validAddressNum,
  pens,
  currency,
  exchangeRates,
  time = 60,
  include_bd = false
) => {
  const { monitor_price: price } = config

  if (validAddressNum === 0) {
    return {
      totalPrice: 0,
      totalOriginalPrice: 0,
      formattedTotalPrice: formatPrice(0, currency),
      formattedOriginalPrice: formatPrice(0, currency, 2),
      unitPrice: 0
    }
  }

  // 智能购买价格计算：单价 × 地址数量 × 监控笔数
  const totalTrxPrice = price * validAddressNum * pens

  // 应用币种汇率
  const totalPrice = applyCurrencyRate(totalTrxPrice, currency, exchangeRates)

  // 智能购买原价也需要应用汇率
  const totalOriginalPrice = applyCurrencyRate(price, currency, exchangeRates)

  // 🔴【修复】单价（应用汇率后）：使用与余额购买一致的单价计算,并应用汇率
  const unitPrice = applyCurrencyRate(price, currency, exchangeRates)

  return {
    totalPrice,
    totalOriginalPrice,
    formattedTotalPrice: formatPrice(totalPrice, currency),
    formattedOriginalPrice: formatPrice(totalOriginalPrice, currency, 2),
    unitPrice: formatTruncatedPrice(unitPrice)
  }
}

// ========== 主要 Hooks ==========

/**
 * 能量租赁数据处理主Hook
 * @param {object} overrideValues - 覆盖值
 * @returns {object} 能量租赁相关数据
 */
export const useEnergyRental = (overrideValues = {}) => {
  const contextValues = useEnergyRentalContext()
  const { config = {} } = useSelector(state => state.energy) || {}
  const { exchangeBalance = {} } = useSelector(state => state.hash) || {}
  const { t_to_u_o = 0, t_to_c_o = 0 } = exchangeBalance

  // 合并配置
  const mergedConfig = { ...config }
  const formValues = { ...contextValues, ...overrideValues }
  const {
    time = 60,
    pens = 1,
    currency = '3',
    buy_type = 0,
    energy = 0
  } = formValues

  // 计算时间相关参数
  const { days, hours, billingDays } = useMemo(
    () => calculateTimeParams(time),
    [time]
  )

  // 计算原价
  const originalPrice = useMemo(() => {
    return calculateOriginalPrice(
      mergedConfig.price,
      pens,
      time,
      days,
      mergedConfig
    )
  }, [pens, time, days, mergedConfig])

  // 计算折扣比例
  const discountRate = useMemo(() => {
    return getDiscountRate(time, days, mergedConfig)
  }, [time, days, mergedConfig])

  // 计算能量支付价格
  const energyPrice = useMemo(() => {
    return calculateDiscountedPrice(
      originalPrice,
      discountRate,
      mergedConfig.bandwidth_price,
      pens
    )
  }, [originalPrice, discountRate, mergedConfig.bandwidth_price, pens])

  // 计算单笔TRX价格
  const singleTrxPrice = useMemo(() => {
    return calculateSingleTrxPrice(
      mergedConfig.price,
      pens,
      discountRate,
      mergedConfig.bandwidth_price
    )
  }, [mergedConfig.price, pens, discountRate, mergedConfig.bandwidth_price])

  // 计算单笔购买价格（应用币种汇率）
  const singleUnitPrice = useMemo(() => {
    return applyCurrencyRate(singleTrxPrice, currency, {
      t_to_u_o,
      t_to_c_o
    })
  }, [singleTrxPrice, currency, t_to_u_o, t_to_c_o])

  // 格式化最终价格 优惠后
  const finalEnergyPrice = useMemo(() => {
    const finalPrice = applyCurrencyRate(energyPrice, currency, {
      t_to_u_o,
      t_to_c_o
    })
    return finalPrice
  }, [energyPrice, currency, t_to_u_o, t_to_c_o])

  // 格式化原价
  const finalOriginalPrice = useMemo(() => {
    const finalPrice = applyCurrencyRate(originalPrice, currency, {
      t_to_u_o,
      t_to_c_o
    })
    return finalPrice
  }, [originalPrice, currency, t_to_u_o, t_to_c_o])

  // 能量单价 (含带宽)
  const energyUnitPrice = useMemo(() => {
    return (singleTrxPrice * 1000000) / 65000
  }, [singleTrxPrice])
  return {
    // 计算结果
    hour_price_pct: mergedConfig.hour_price_pct,
    price: mergedConfig.price,
    bandwidth_price: mergedConfig.bandwidth_price,
    singleTrxPrice,
    singleUnitPrice,
    energyPrice,
    originalPrice,
    days,
    hours,
    billingDays,
    finalEnergyPrice,
    finalOriginalPrice,
    energyUnitPrice,
    // 表单数据
    formValues: { time, pens, currency, buy_type, energy, ...contextValues },
    // 配置数据
    config: mergedConfig
  }
}
/**
 * 返回 address 列表中的地址拼接字符串 + 数量信息
 * - 智能监控计算所有有值的地址，不管是否启用监控
 * - 因为用户需要为所有添加的地址付费
 */
const getValidAddresses = (addressList = []) => {
  const values = addressList
    .filter(item => item && !item.active)
    .filter(item => item.value)
    .map(item => item.value)

  return {
    toAddress: values.join('\n'),
    addressNum: values.length,
    validAddressNum: values.length
  }
}

/**
 * 统一的价格计算和地址处理
 * @param {object} formValues - 表单值
 * @param {object} options - 配置选项
 * @returns {object} 完整的能量租赁数据
 */
export const useEnergyRentalEnhanced = (formValues = {}, options = {}) => {
  const contextValues = useEnergyRentalContext()
  const { exchangeBalance = {} } = useSelector(state => state.hash) || {}
  const { t_to_u_o = 0, t_to_c_o = 0 } = exchangeBalance
  const { activity = [] } = useSelector(state => state.energy) || {}
  // 首笔能量1TRX 是否开启 当开启时，余额购买购买的一笔价格为1trx 只调整总价 不调整单价 并且要在换算汇率之前
  // 当活动开启时 传递参数   "job_id": item.job_id
  const hasOneTrx = activity.some(item => item.job_name === '首笔能量1TRX')
  const oneTrxJobId = activity.find(item => item.job_name === '首笔能量1TRX')
    ?.job_id
  // 获取页面类型
  const pageType = contextValues?.type || 'balance'

  // 获取基础价格数据
  const baseRentalData = useEnergyRental(formValues)
  const { config } = baseRentalData

  const {
    address = [],
    batch_address = '',
    pens = 1,
    currency = '3',
    time = 60,
    op_type = 0,
    include_bd = false,
    buy_type = 0, // 0 按次数购买  1 按数量购买
    energy = 0 // 能量数量
  } = formValues
  const addressInfo = useMemo(() => {
    if (pageType === 'intelligent') {
      const { toAddress, addressNum, validAddressNum } = getValidAddresses(
        address
      )

      return {
        toAddress,
        addressNum,
        validAddressNum,
        opType: op_type,
        include_bd
      }
    }

    return parseAddressInfo(address, batch_address)
  }, [pageType, address, batch_address, op_type, include_bd])

  // 动态计算总价和原价
  const dynamicPrices = useMemo(() => {
    // 如果是激活地址，使用激活价格计算
    if (pageType === 'activation') {
      return calculateActivationPrice(
        config,
        addressInfo.validAddressNum,
        currency,
        { t_to_u_o, t_to_c_o },
        addressInfo
      )
    }

    // 如果是智能购买，使用监控价格计算
    if (pageType === 'intelligent') {
      const result = calculateIntelligentPrice(
        config,
        addressInfo.validAddressNum,
        pens,
        currency,
        { t_to_u_o, t_to_c_o },
        time, // 传入时间参数
        include_bd // 传入是否包含带宽参数
      )

      // 添加API所需的参数
      return {
        ...result,
        apiParams: {
          buy_type: 0, // 智能购买默认为按笔数购买
          to_address: addressInfo.toAddress,
          address_num: addressInfo.addressNum,
          transaction_num: pens, // 智能购买的transaction_num为笔数
          unit_price: truncatePrice(Number(result.unitPrice)),
          amount: truncatePrice(result.totalPrice),
          duration: time,
          currency: Number(currency),
          type: 1, // 智能购买的type为1
          op_type: addressInfo.opType
        }
      }
    }

    // 🔴【余额购买价格计算】参考智能购买方式：先算TRX总价，再统一转换汇率
    if (addressInfo.validAddressNum === 0) {
      return {
        totalPrice: 0,
        totalOriginalPrice: 0,
        formattedTotalPrice: formatPrice(0, currency),
        formattedOriginalPrice: formatPrice(0, currency, 2),
        unitPrice: 0,
        energyQuantityData: null
      }
    }

    // 🔴【按能量数量购买处理】 带宽费用已移到单价计算中
    if (buy_type === 1 && energy > 0) {
      const energyQuantityData = calculateEnergyQuantityPurchase(
        energy,
        65000,
        include_bd,
        0.3,
        buy_type,
        pens
      )

      // 按能量数量购买：基于能量数量计算价格
      // 能量单价（包含带宽费用）
      const energyUnitPriceWithBd = calculateSingleTrxPrice(
        config.price,
        1,
        getDiscountRate(time, calculateTimeParams(time).days, config),
        include_bd ? 0.3 : 0 // 在单价中包含带宽价格
      )

      // 能量总价 = (能量数量 / 65000) * 能量单价（已包含带宽）
      const energyTotalPrice =
        (energy / 65000) * energyUnitPriceWithBd * addressInfo.validAddressNum

      // 总价 = 能量价格（已包含带宽）
      const totalTrxPrice = energyTotalPrice

      // 🔴【按能量数量购买不参与1TRX活动】按能量数量购买时不应用首笔1TRX活动优惠

      // 统一汇率转换
      const totalPrice = applyCurrencyRate(totalTrxPrice, currency, {
        t_to_u_o,
        t_to_c_o
      })

      // 计算原价
      const originalTrxPrice =
        (energy / 65000) * config.price * addressInfo.validAddressNum
      const totalOriginalPrice = applyCurrencyRate(originalTrxPrice, currency, {
        t_to_u_o,
        t_to_c_o
      })

      // 单价（应用汇率后，已包含带宽）
      const unitPrice = applyCurrencyRate(energyUnitPriceWithBd, currency, {
        t_to_u_o,
        t_to_c_o
      })

      return {
        totalPrice,
        totalOriginalPrice,
        formattedTotalPrice: formatPrice(totalPrice, currency),
        formattedOriginalPrice: formatPrice(totalOriginalPrice, currency, 2),
        unitPrice: formatTruncatedPrice(unitPrice),
        energyQuantityData,
        // API参数
        apiParams: {
          buy_type: 1,
          nums: energy,
          transaction_num: energyQuantityData.estimatedTransactions, // 按能量数量购买时使用预估转账次数
          address_num: addressInfo.addressNum, // 地址数量
          include_bd,
          to_address: addressInfo.toAddress,
          unit_price: formatTruncatedPrice(unitPrice),
          amount: formatTruncatedPrice(totalPrice),
          duration: time,
          currency: Number(currency),
          type: 0, // 余额购买
          op_type: addressInfo.opType
          // 按能量数量购买时不参与任何优惠活动，不传递job_id参数
        }
      }
    }

    // 🔴【按笔数购买处理】（原有逻辑）
    // 🔴【使用TRX基础价格计算】避免双重汇率转换
    // 当buy_type为0或energy为0时，使用按笔数购买逻辑
    // 计算单笔价格（包含带宽费用）
    const timeParams = calculateTimeParams(time)
    const singleEnergyPrice = calculateSingleTrxPrice(
      config.price,
      1, // 计算单笔价格
      getDiscountRate(time, timeParams.days, config),
      include_bd ? 0.3 : 0 // 在单价中包含带宽价格
    )

    // 🔴【余额购买TRX总价】先在TRX基础上计算，增加天数计算：金额 * 天数 * 笔数
    // 一小时为一天的计费天数
    let totalTrxPrice =
      singleEnergyPrice * addressInfo.validAddressNum * pens * timeParams.billingDays

    // 🔴【余额购买1TRX活动处理】首笔能量1TRX活动：第一笔1TRX + 后续笔数按正常价格
    if (hasOneTrx && addressInfo.validAddressNum === 1) {
      if (Number(pens) === 1) {
        // 只有一笔时，根据是否勾选带宽调整价格，然后乘以计费天数
        if (include_bd) {
          totalTrxPrice = (1 + 0.3) * timeParams.billingDays // (1TRX + 带宽费用0.3TRX) * 天数
        } else {
          totalTrxPrice = 1 * timeParams.billingDays // 1TRX * 天数
        }
      } else if (pens > 1) {
        // 多笔时：第一笔按1TRX活动价格 + 后续笔数按正常价格，都要乘以天数
        const firstPrice = include_bd ? 1.3 : 1 // 第一笔价格
        const remainingPrice = (pens - 1) * singleEnergyPrice
        totalTrxPrice = (firstPrice + remainingPrice) * timeParams.billingDays
      }
    }
    // 🔴【统一汇率转换】像智能购买一样，最后统一转换汇率
    const totalPrice = applyCurrencyRate(totalTrxPrice, currency, {
      t_to_u_o,
      t_to_c_o
    })

    // 计算原价总价（TRX），也需要乘以计费天数
    const originalTrxPrice =
      config.price * addressInfo.validAddressNum * pens * timeParams.billingDays
    const totalOriginalPrice = applyCurrencyRate(originalTrxPrice, currency, {
      t_to_u_o,
      t_to_c_o
    })

    // 单价（应用汇率后，已包含带宽费用）
    const unitPrice = applyCurrencyRate(singleEnergyPrice, currency, {
      t_to_u_o,
      t_to_c_o
    })

    return {
      totalPrice,
      totalOriginalPrice,
      formattedTotalPrice: formatPrice(totalPrice, currency),
      formattedOriginalPrice: formatPrice(totalOriginalPrice, currency, 2),
      // 价格信息（用于表单设置）
      unitPrice: formatTruncatedPrice(unitPrice),
      energyQuantityData: null,
      // API参数
      apiParams: {
        buy_type: 0, // 按笔数购买
        transaction_num: pens, // 按笔数购买时使用pens作为transaction_num
        address_num: addressInfo.addressNum, // 地址数量
        include_bd,
        to_address: addressInfo.toAddress,
        unit_price: formatTruncatedPrice(unitPrice),
        amount: formatTruncatedPrice(totalPrice),
        duration: time,
        currency: Number(currency),
        type: 0, // 余额购买
        op_type: addressInfo.opType,
        // 只有按笔数购买且满足活动条件时才传递job_id
        ...(hasOneTrx &&
          addressInfo.validAddressNum === 1 && { job_id: oneTrxJobId })
      }
    }
  }, [
    pageType,
    addressInfo,
    buy_type,
    energy,
    config,
    time,
    pens,
    include_bd,
    hasOneTrx,
    currency,
    t_to_u_o,
    t_to_c_o,
    oneTrxJobId
  ])
  // 转账购买价格计算
  const transferBuy = useMemo(() => {
    if (!config) {
      return {
        TRX: formatPrice(0, '1', 3),
        USDT: formatPrice(0, '0', 3),
        originalPrice: formatPrice(0, '1', 2),
        trxAmount: 0,
        usdtAmount: 0,
        originalTrxAmount: 0
      }
    }

    const { days } = calculateTimeParams(time)

    // 转账购买：基础价格固定，不随时间变化
    const baseTrxPrice = config.price * pens

    // 计算折扣比例（时间越长折扣越大）
    const discountRate = getDiscountRate(time, days, config)

    // 计算折扣后的TRX价格
    const discountedTrxPrice = baseTrxPrice * discountRate

    // 加上带宽费用
    let totalTrxPrice = discountedTrxPrice + config.bandwidth_price * pens

    // 计算USDT价格（TRX价格 * 汇率）
    const totalUsdtPrice = totalTrxPrice * t_to_u_o

    return {
      // TRX价格（折扣后）
      TRX: formatPrice(totalTrxPrice, '1', 3),
      // USDT价格
      USDT: formatPrice(totalUsdtPrice, '0', 3),
      // 原价（TRX，使用新的原价计算方式）
      originalPrice: formatPrice(
        calculateOriginalPrice(config.price, pens, time, days, config),
        '1',
        2
      ),
      // 数值格式（用于其他计算）
      trxAmount: totalTrxPrice,
      usdtAmount: totalUsdtPrice,
      originalTrxAmount: calculateOriginalPrice(
        config.price,
        pens,
        time,
        days,
        config
      ),
      // 🔴【转账购买1TRX活动】传递活动参数（转账购买不受buy_type影响）
      ...(hasOneTrx && { job_id: oneTrxJobId })
    }
  }, [config, time, pens, t_to_u_o, hasOneTrx, oneTrxJobId])
  // 计算节约金额（去除尾数多余的0）
  const discountU = useMemo(() => {
    const discount = transferBuy.originalTrxAmount - transferBuy.trxAmount
    return removeTrailingZeros(parseFloat(discount.toFixed(2)))
  }, [transferBuy.originalTrxAmount, transferBuy.trxAmount])

  // 为确认页面准备完整的数据结构
  const confirmPageData = useMemo(() => {
    return {
      // 表单数据
      formValues: {
        address,
        batch_address,
        pens,
        time,
        currency,
        buy_type,
        energy,
        include_bd
      },
      // 地址信息
      addressInfo,
      // 价格数据
      priceData: {
        finalPrice: dynamicPrices.formattedTotalPrice,
        originalPrice: dynamicPrices.formattedOriginalPrice,
        unitPrice: dynamicPrices.unitPrice,
        totalAmount: dynamicPrices.totalPrice
      },
      // API参数（新增）
      apiParams: dynamicPrices.apiParams,
      // 配置信息
      config,
      // 转账购买信息
      transferBuy,
      // 其他必要信息
      validAddressCount: addressInfo.validAddressNum,
      energyNums: config?.energy_nums || 65000
    }
  }, [
    address,
    batch_address,
    pens,
    time,
    currency,
    buy_type,
    energy,
    include_bd,
    addressInfo,
    dynamicPrices,
    config,
    transferBuy
  ])

  return {
    ...baseRentalData,
    addressInfo,
    discountU,
    dynamicPrices,
    transferBuy,
    validAddressCount: addressInfo.validAddressNum,
    // 格式化的最终价格
    calculatedFinalPrice: dynamicPrices.formattedTotalPrice,
    calculatedOriginalPrice: dynamicPrices.formattedOriginalPrice,
    // 确认页面数据
    confirmPageData
  }
}

/**
 * Balance页面动态计算价格专用hook - 兼容性保留
 * @param {object} formValues - 表单值
 * @returns {object} 动态价格计算结果
 */
export const useEnergyRentalDynamic = (formValues = {}) => {
  return useEnergyRentalEnhanced(formValues)
}
