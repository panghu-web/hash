import { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchExchangeBalance, exFlow } from 'slices/hash'
import { Toast } from 'antd-mobile'
import { CURRENCY_C_FLOW_BALANCE, CURRENCY_UNIT } from 'enum'
// import { setShowModal } from 'slices/ui'
import useCheckBinding from 'hooks/useCheckBinding'

const useExchangeFlow = () => {
  const { exchangeBalance = {}, loading } = useSelector(state => state.hash)
  const { account_c = {}, security } = useSelector(state => state.user)
  const is_dangerous = security?.is_dangerous
  const { handleOpenBindingAddress } = useCheckBinding()
  const {
    c_to_t_ex_max,
    c_to_t_ex_min,
    c_to_t_rate,
    c_to_u_ex_max,
    c_to_u_ex_min,
    c_to_u_rate,
    t_to_c_ex_max,
    t_to_c_ex_min,
    t_to_c_rate,
    t_to_u_ex_max,
    t_to_u_ex_min,
    t_to_u_rate,
    u_to_c_ex_max,
    u_to_c_ex_min,
    u_to_c_rate,
    u_to_t_ex_max,
    u_to_t_ex_min,
    u_to_t_rate
    // c_to_u_c_flow, //佣金人民币对兑u
    // t_to_u_c_flow //佣金trx兑u
  } = exchangeBalance
  const exchangeBalanceMap = {
    '00': {
      limitStart: 1,
      limitEnd: parseInt(account_c?.[CURRENCY_C_FLOW_BALANCE['0']]) || 0,
      fromUnit: 'USDT',
      toUnit: 'USDT',
      rate: 1,
      value: '00'
    },
    '01': {
      limitStart: u_to_t_ex_min || 1,
      limitEnd:
        u_to_t_ex_max ||
        parseInt(account_c?.[CURRENCY_C_FLOW_BALANCE['0']]) ||
        0,
      fromUnit: 'USDT',
      toUnit: 'TRX',
      rate: u_to_t_rate,
      value: '01'
    },
    '03': {
      limitStart: u_to_c_ex_min || 1,
      limitEnd:
        u_to_c_ex_max ||
        parseInt(account_c?.[CURRENCY_C_FLOW_BALANCE['0']]) ||
        0,
      fromUnit: 'USDT',
      toUnit: 'CNY',
      rate: u_to_c_rate,
      value: '03'
    },
    '11': {
      limitStart: 1,
      limitEnd: parseInt(account_c?.[CURRENCY_C_FLOW_BALANCE['1']]) || 0,
      fromUnit: 'TRX',
      toUnit: 'TRX',
      rate: 1,
      value: '11'
    },
    '10': {
      limitStart: t_to_u_ex_min || 1,
      limitEnd:
        t_to_u_ex_max ||
        parseInt(account_c?.[CURRENCY_C_FLOW_BALANCE['1']]) ||
        0,
      fromUnit: 'TRX',
      toUnit: 'USDT',
      rate: t_to_u_rate,
      value: '10'
    },
    '13': {
      limitStart: t_to_c_ex_min || 1,
      limitEnd:
        t_to_c_ex_max ||
        parseInt(account_c?.[CURRENCY_C_FLOW_BALANCE['1']]) ||
        0,
      fromUnit: 'TRX',
      toUnit: 'CNY',
      rate: t_to_c_rate,
      value: '13'
    },
    '33': {
      limitStart: 1,
      limitEnd: parseInt(account_c?.[CURRENCY_C_FLOW_BALANCE['3']]) || 0,
      fromUnit: 'CNY',
      toUnit: 'CNY',
      rate: 1,
      value: '33'
    },
    '30': {
      limitStart: c_to_u_ex_min || 1,
      limitEnd:
        c_to_u_ex_max ||
        parseInt(account_c?.[CURRENCY_C_FLOW_BALANCE['3']]) ||
        0,
      fromUnit: 'CNY',
      toUnit: 'USDT',
      rate: c_to_u_rate,
      value: '30'
    },
    '31': {
      limitStart: c_to_t_ex_min || 1,
      limitEnd:
        c_to_t_ex_max ||
        parseInt(account_c?.[CURRENCY_C_FLOW_BALANCE['3']]) ||
        0,
      fromUnit: 'CNY',
      toUnit: 'TRX',
      rate: c_to_t_rate,
      value: '31'
    }
  }
  const dispatch = useDispatch()
  const [from, setFrom] = useState('3')
  const [to, setTo] = useState('0')
  const [input, setInput] = useState('')
  const info = exchangeBalanceMap[`${from}${to}`] || {}
  const get = input * info.rate
  const active = input >= info.limitStart && input <= info.limitEnd && !loading
  const options = Object.keys(CURRENCY_UNIT).map(s => ({
    unit: CURRENCY_UNIT[s],
    value: s
  }))
  const fromOptions = options.filter(s => s.value !== to)
  const toOptions = options.filter(s => s.value !== from)
  // 当前选中的佣金余额
  const currentBalance = account_c?.[CURRENCY_C_FLOW_BALANCE[from]] || 0
  useEffect(() => {
    dispatch(fetchExchangeBalance()).catch(console.warn)
  }, [dispatch])

  const handleSubmit = () => {
    if (loading) return
    if (is_dangerous) {
      handleOpenBindingAddress({ entrance: 'dangerous' })
    } else {
      dispatch(
        exFlow({
          currency: Number(from),
          to_currency: Number(to),
          amount: Number(input)
        })
      )
        .then(res => {
          Toast.success(res.message, 2)
        })
        .catch(error => {
          error && Toast.fail(error.message, 2)
        })
    }
  }

  return {
    info,
    input,
    setInput,
    from,
    setFrom,
    fromOptions,
    to,
    setTo,
    toOptions,
    get,
    active,
    handleSubmit,
    exchangeBalanceMap,
    loading,
    currentBalance
  }
}

export default useExchangeFlow
