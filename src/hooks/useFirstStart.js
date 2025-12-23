import { CURRENCY_BALANCE, CURRENCY_C_FLOW_BALANCE, CURRENCY_UNIT } from 'enum'
import { useEffect, useRef, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setCurrency } from '../slices/wallet'

export const useFirstStart = () => {
  const dispatch = useDispatch()
  const { account, account_c } = useSelector(state => state.user)
  const { currency } = useSelector(state => state.wallet)
  const hasInitialized = useRef(false)

  // 使用 useMemo 缓存 data，只有当依赖项真正变化时才重新计算
  const data = useMemo(() => {
    return Object.keys(CURRENCY_UNIT).map(s => ({
      unit: CURRENCY_UNIT[s],
      balance: account ? account[CURRENCY_BALANCE[s]] || 0 : 0,
      commissionBalance: account_c
        ? account_c[CURRENCY_C_FLOW_BALANCE[s]] || 0
        : 0,
      currency: Number(s),
      active: Number(s) === Number(currency)
    }))
  }, [account, account_c, currency])

  useEffect(() => {
    // 只在第一次进入且有账户数据时执行
    if (!hasInitialized.current && account && data.length > 0) {
      // 当 用户第一次进入时 默认选中 余额最多的币种
      const maxBalanceCurrency = data.reduce((max, item) => {
        return item.balance > max.balance ? item : max
      }, data[0])

      dispatch(setCurrency(maxBalanceCurrency.currency))
      hasInitialized.current = true
    }
  }, [])
}
