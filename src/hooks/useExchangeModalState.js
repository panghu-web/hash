import { useEffect, useCallback, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { navigate } from '@reach/router'
import { setCurrency } from 'slices/wallet'
import {
  fetchExchangeBalance,
  exBalance,
  fetchExchangeRate,
  fetchExchangeFixed
} from 'slices/hash'
import { Toast } from 'antd-mobile'
import { CURRENCY_UNIT } from 'enum'
import useEnterGame from 'hooks/useEnterGame'
// import { setVisible } from 'slices/ui'

const tabData = [
  { label: '使用余额钱包', value: 0, currencyList: [1, 3] },
  { label: '使用固率钱包', value: 4, currencyList: [5] }
]
const useExchangeModalState = ({ game }) => {
  const amount_min = game.amount_min
  const { currency } = useSelector(state => state.wallet)
  const [tab, setTab] = useState(
    [1, 3].includes(Number(currency))
      ? 0
      : [5].includes(Number(currency))
      ? 4
      : Number(currency)
  )
  const { exchangeBalance = {}, loading } = useSelector(state => state.hash)
  const {
    c_to_u_rate,
    t_to_u_rate,
    c_to_ug_rate,
    c_ug_ex_enable
  } = exchangeBalance

  const { isAuthenticated, account } = useSelector(state => state.user)
  const { balance, balance_trx, balance_cny, balance_fixed } = account || {}
  const [cToURedeemed, setCToURedeemed] = useState(false)
  const [tToURedeemed, setTToURedeemed] = useState(false)
  const dispatch = useDispatch()
  const jumpRecharge = () => {
    dispatch(setCurrency(0))
    navigate('/user/recharge')
  }
  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchExchangeBalance()).catch(error => {
        Toast.fail(error?.message || JSON.stringify(error), 2)
      })
      dispatch(fetchExchangeRate()).catch(error => {
        Toast.fail(error?.message || JSON.stringify(error), 2)
      })
    }
  }, [dispatch, isAuthenticated])
  const [inputC_To_U, setInputC_To_U] = useState('')
  const [inputT_To_U, setInputT_To_U] = useState('')
  const [inputC_To_UG, setInputC_To_UG] = useState('')
  //换USDT
  const c_to_u_input_balance = useMemo(
    () => Number((inputC_To_U * c_to_u_rate).toFixed(2)) || 0,
    [c_to_u_rate, inputC_To_U]
  )
  const t_to_u_input_balance = useMemo(
    () => Number((inputT_To_U * t_to_u_rate).toFixed(2)) || 0,
    [t_to_u_rate, inputT_To_U]
  )
  const c_to_u_balance = useMemo(
    () => Number((balance_cny * c_to_u_rate).toFixed(2)) || 0,
    [c_to_u_rate, balance_cny]
  )
  const t_to_u_balance = useMemo(
    () => Number((balance_trx * t_to_u_rate).toFixed(2)) || 0,
    [t_to_u_rate, balance_trx]
  )
  const c_and_t_exc_total = useMemo(
    () =>
      Number((Number(c_to_u_balance) + Number(t_to_u_balance)).toFixed(2)) || 0,
    [c_to_u_balance, t_to_u_balance]
  )
  const exc_total = useMemo(
    () => Number((Number(c_and_t_exc_total) + Number(balance)).toFixed(2)) || 0,
    [c_and_t_exc_total, balance]
  )
  //换固率钱包USDT
  const c_to_ug_input_balance = useMemo(
    () => Number((inputC_To_UG * c_to_ug_rate).toFixed(2)) || 0,
    [c_to_ug_rate, inputC_To_UG]
  )
  const c_to_ug_balance = useMemo(
    () => Number((balance_cny * c_to_ug_rate).toFixed(2)) || 0,
    [c_to_ug_rate, balance_cny]
  )
  const exc_fixed_total = useMemo(
    () =>
      Number((Number(c_to_ug_balance) + Number(balance_fixed)).toFixed(2)) || 0,
    [c_to_ug_balance, balance_fixed]
  )

  const is_exc_can_play_game = useMemo(() => exc_total >= amount_min, [
    exc_total,
    amount_min
  ])
  // TRX或者CNY全部转入到USDT
  const handleExcBalance = useCallback(
    currency => {
      if (loading) return
      const e_balance_map = {
        1: balance_trx,
        3: balance_cny
      }
      const e_balance = parseInt(e_balance_map[currency])
      if (e_balance < 1) {
        Toast.fail(`最少兑换 1 ${CURRENCY_UNIT[currency]}!`, 2)
        return
      }
      dispatch(
        exBalance({
          currency: Number(currency),
          to_currency: 0,
          amount: e_balance
        })
      )
        .then(res => {
          if (currency === 1) {
            setTToURedeemed(true)
          } else if (currency === 3) {
            setCToURedeemed(true)
          }
          Toast.success('兑换成功', 1)
        })
        .catch(error => {
          error && Toast.fail(error.message, 2)
        })
    },
    [dispatch, balance_trx, balance_cny, loading]
  )
  // CNY全部转入到固率USDT
  const handleExcBalanceFixed = useCallback(() => {
    const currency = 3
    if (loading) return
    const e_balance_map = {
      3: balance_cny
    }
    const e_balance = parseInt(e_balance_map[currency])
    if (e_balance < 1) {
      Toast.fail(`最少兑换 1 ${CURRENCY_UNIT[currency]}!`, 2)
      return
    }
    dispatch(
      fetchExchangeFixed({
        currency: Number(currency),
        to_currency: 4,
        amount: e_balance
      })
    )
      .then(res => {
        Toast.success('兑换成功', 2)
      })
      .catch(error => {
        error && Toast.fail(error.message, 2)
      })
  }, [dispatch, balance_cny, loading])
  //自由输入 T => U
  const handleInputT_TO_U_ExcBalance = useCallback(() => {
    if (loading) return
    if (!inputT_To_U) {
      Toast.fail('请输入需要兑换的TRX数量', 2)
      return
    }
    dispatch(
      exBalance({
        currency: 1,
        to_currency: 0,
        amount: inputT_To_U
      })
    )
      .then(res => {
        Toast.success('兑换成功', 2)
        setInputT_To_U('')
      })
      .catch(error => {
        error && Toast.fail(error.message, 2)
      })
  }, [dispatch, inputT_To_U, loading])
  //自由输入 C => U
  const handleInputC_TO_U_ExcBalance = useCallback(() => {
    if (loading) return
    if (!inputC_To_U) {
      Toast.fail('请输入需要兑换的CNY余额', 2)
      return
    }
    dispatch(
      exBalance({
        currency: 3,
        to_currency: 0,
        amount: inputC_To_U
      })
    )
      .then(res => {
        Toast.success('兑换成功', 2)
        setInputC_To_U('')
      })
      .catch(error => {
        error && Toast.fail(error.message, 2)
      })
  }, [dispatch, inputC_To_U, loading])
  //自由输入 C => UG
  const handleInputC_TO_UG_ExcBalance = useCallback(() => {
    if (loading) return
    if (!inputC_To_UG) {
      Toast.fail('请输入需要兑换的CNY余额', 2)
      return
    }
    dispatch(
      fetchExchangeFixed({
        currency: 3,
        to_currency: 4,
        amount: inputC_To_UG
      })
    )
      .then(res => {
        Toast.success('兑换成功', 2)
        setInputC_To_UG('')
      })
      .catch(error => {
        error && Toast.fail(error.message, 2)
      })
  }, [dispatch, inputC_To_UG, loading])
  //一键转入TRX和CNY到USDT或者 一键转入CNY固率USDT
  const handleExcBalanceAll = useCallback(() => {
    if (loading) return
    if (tab === 0) {
      const actions = [
        {
          currency: 1,
          to_currency: 0,
          amount: parseInt(balance_trx)
        },
        {
          currency: 3,
          to_currency: 0,
          amount: parseInt(balance_cny)
        }
      ].filter(s => s.amount >= 1)
      Promise.all(actions.map(s => dispatch(exBalance(s))))
        .then(res => {
          setTToURedeemed(true)
          setCToURedeemed(true)
          Toast.success('兑换成功', 1)
        })
        .catch(error => {
          Toast.fail(error?.message || JSON.stringify(error), 2)
        })
      return
    }
    if (tab === 4) {
      handleExcBalanceFixed()
    }
  }, [loading, balance_trx, balance_cny, dispatch, handleExcBalanceFixed, tab])
  const { enterGame } = useEnterGame()
  //兑换完毕自动启动
  // useEffect(() => {
  //   if ((cToURedeemed || tToURedeemed) && is_exc_can_play_game) {
  //     enterGame(game, () => {
  //       dispatch(setVisible(false))
  //     })
  //   }
  // }, [
  //   is_exc_can_play_game,
  //   cToURedeemed,
  //   tToURedeemed,
  //   enterGame,
  //   game,
  //   dispatch
  // ])
  //直接游戏
  const handleStartGame = useCallback(
    cb => {
      dispatch(setCurrency(tab))
      setTimeout(() => {
        enterGame(game, () => {
          cb && cb()
        })
      }, 50)
    },
    [enterGame, game, tab, dispatch]
  )
  return {
    loading,
    tabData,
    tab,
    setTab,
    //充值
    jumpRecharge,
    //汇率
    c_to_u_rate,
    t_to_u_rate,
    c_to_ug_rate,
    //已兑换
    cToURedeemed,
    tToURedeemed,
    //CNY或者TRX全部转入USDT
    handleExcBalance,
    //CNY全部转入USDT后的总数
    c_to_u_balance,
    //TRX全部转入USDT后的总数
    t_to_u_balance,
    //一键转入TRX和CNY到USDT
    handleExcBalanceAll,
    //TRX和USDT全部转入USDT总金额 不包含原本USDT
    c_and_t_exc_total,
    // TRX和USDT全部转入USDT总金额 + 原本USDT余额
    exc_total,
    //全部转入后是否大于最低启动游戏金额
    is_exc_can_play_game,
    //CNY自由输入转USDT
    inputC_To_U,
    setInputC_To_U,
    c_to_u_input_balance,
    handleInputC_TO_U_ExcBalance,
    //TRX自由输入转USDT
    inputT_To_U,
    setInputT_To_U,
    t_to_u_input_balance,
    handleInputT_TO_U_ExcBalance,

    //CNY转固定汇率USDT开关
    c_ug_ex_enable,
    //CNY全部转固定汇率USDT
    c_to_ug_balance,
    //CNY全部转固定汇率USDT余额+ 原本固定汇率USDT余额
    exc_fixed_total,
    //CNY转固定汇率USDT
    inputC_To_UG,
    setInputC_To_UG,
    c_to_ug_input_balance,
    handleInputC_TO_UG_ExcBalance,
    // CNY全部转入到固率USDT
    handleExcBalanceFixed,
    //直接游戏
    handleStartGame
  }
}
export default useExchangeModalState
