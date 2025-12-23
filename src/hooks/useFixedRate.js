import { useDispatch, useSelector } from 'react-redux'
import { setCurrency, setWalletType } from 'slices/wallet'
import { CURRENCY_UNIT_FIXED } from 'enum'
import { useEffect, useMemo } from 'react'

// 用于处理后台关闭固率钱包时前端需要做的操作
export const useFixedRate = () => {
  const dispatch = useDispatch()
  const { exchangeBalance = {} } = useSelector(state => state.hash)
  const { currency } = useSelector(state => state.wallet)
  const { c_ug_ex_enable, u_cg_ex_enable } = exchangeBalance || {}

  // 当关闭固率钱包时 切换为对应的余额钱包
  useEffect(() => {
    if (!c_ug_ex_enable) {
      if (currency === '5') {
        dispatch(setCurrency('3'))
      }
    } else if (!u_cg_ex_enable) {
      if (currency === '4') {
        dispatch(setCurrency('0'))
      }
    }
    if (!c_ug_ex_enable && !u_cg_ex_enable) {
      dispatch(setWalletType('balance'))
    }
  }, [c_ug_ex_enable, currency, dispatch, u_cg_ex_enable])

  // 处理 CURRENCY_UNIT 数据
  const filteredCurrencyUnit = useMemo(() => {
    const currencyUnit = { ...CURRENCY_UNIT_FIXED }

    // 如果USDT固率钱包关闭，删除对应选项
    if (!u_cg_ex_enable) {
      delete currencyUnit[4]
    }

    // 如果CNY固率钱包关闭，删除对应选项
    if (!c_ug_ex_enable) {
      delete currencyUnit[5]
    }

    return currencyUnit
  }, [c_ug_ex_enable, u_cg_ex_enable])

  return {
    filteredCurrencyUnit
  }
}
