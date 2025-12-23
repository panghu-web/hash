import { useCallback, useEffect, useMemo, useState } from 'react'
import { Decimal } from 'decimal.js'
import { betLottery } from 'slices/lottery'
import { useDispatch, useSelector } from 'react-redux'
import { Toast } from 'antd-mobile'
import useSoundEffects from 'hooks/useSoundEffects'
import { setLocalCache, getLocalCache } from 'utils'
import { setShowModal } from 'slices/ui'
import { fetchWebBets } from 'slices/hash'

//采购篮状态管理setUpdateBetSlip
const STORE_KEY = 'HashLotteryShopCart'
const useShopCart = ({ publicState }) => {
  const { data, setUpdateBetSlip = null, setPageTab } = publicState || {}
  const game_id = data?.id
  const group_rule = data?.group_rule
  const _STORE_KEY = `${group_rule}_${STORE_KEY}`
  const { playSound } = useSoundEffects()
  const [shopCartData, setShopCartData] = useState(
    getLocalCache(_STORE_KEY) || []
  )
  useEffect(() => {
    setShopCartData(getLocalCache(_STORE_KEY) || [])
  }, [_STORE_KEY])
  //添加
  const addItem = item => {
    const _shopCartData = [item, ...shopCartData]
    setShopCartData(_shopCartData)
    setLocalCache(_STORE_KEY, _shopCartData)
  }
  //删除
  const deleteItem = index => {
    const _shopCartData = shopCartData.filter((s, i) => i !== index)
    setShopCartData(_shopCartData)
    setLocalCache(_STORE_KEY, _shopCartData)
  }
  //清空
  const clear = useCallback(() => {
    setShopCartData([])
    setLocalCache(_STORE_KEY, [])
  }, [_STORE_KEY])
  //移除单挑
  const removeSolo = () => {
    const _shopCartData = shopCartData.filter((s, i) => !s.solo)
    setShopCartData(_shopCartData)
    setLocalCache(_STORE_KEY, _shopCartData)
  }
  const [multiple, setMultiple] = useState(1)
  //总投注金额
  const betAmountTotal = useMemo(
    () =>
      shopCartData
        .reduce(
          (pre, cur) => pre.plus(new Decimal(cur.bet_amount)),
          new Decimal(0)
        )
        .times(Number(multiple))
        .toNumber(),
    [multiple, shopCartData]
  )
  //总投注注数
  const betsNumsTotal = useMemo(
    () => shopCartData.reduce((pre, cur) => pre + Number(cur.bets_nums), 0),
    [shopCartData]
  )
  const { currency } = useSelector(state => state.wallet)
  const { isBetLotteryLoading } = useSelector(state => state.lottery)
  const dispatch = useDispatch()
  //投注参数
  const params = useMemo(
    () => ({
      bet_contents: shopCartData.map(({ full_name, ...rest }) => rest),
      game_id,
      currency: Number(currency),
      bet_multiple: [{ bet_amount: betAmountTotal, multiple }]
    }),
    [betAmountTotal, currency, game_id, multiple, shopCartData]
  )
  //提交
  const handleSubmit = useCallback(
    (_params, successCb, failCb) => {
      if (isBetLotteryLoading) return
      const real_params = _params || params
      dispatch(betLottery(real_params))
        .then(res => {
          playSound('bet')
          let bet_amount = real_params?.bet_contents[0]?.bet_amount || 0
          let currency = real_params?.currency
          // Toast.success('下注成功', 1)
          dispatch(
            setShowModal({
              type: 'PlaceABet',
              extra: {
                ...res,
                item: '下注成功',
                duration: 3000,
                bet_amount,
                currency
              }
            })
          )
          setUpdateBetSlip && setUpdateBetSlip(r => r + 1)
          clear()
          setPageTab && setPageTab('bet')
          successCb && successCb()
          bet_amount = null
          currency = null
          dispatch(
            fetchWebBets({
              filters: {
                game_name_in: [data.game_name],
                ...(data.game_name ? { game_name: data.game_name } : {})
              }
            })
          ).catch(error => {
            error && Toast.fail(error.message || '错误', 2)
          })
        })
        .catch(error => {
          error && Toast.fail(error.message, 2)
          failCb && failCb()
        })
    },
    [
      isBetLotteryLoading,
      params,
      dispatch,
      playSound,
      setUpdateBetSlip,
      clear,
      setPageTab,
      data.game_name
    ]
  )
  const hasSolo = useMemo(() => shopCartData.some(s => s.solo), [shopCartData])
  const [ChaseNumberCodeIndex, setChaseNumberCodeIndex] = useState(-1)
  const handleSetChaseNumberCodeList = useCallback((codeList, index) => {
    setLocalCache('ChaseNumberCode', codeList)
    setChaseNumberCodeIndex(index)
  }, [])

  const handleMixBet = (item = undefined, successCb = null, failCb = null) => {
    if (!item) {
      handleSubmit()
      return
    }
    const _shopCartData = [item, ...shopCartData]
    const _betAmountTotal = _shopCartData
      .reduce(
        (pre, cur) => pre.plus(new Decimal(cur.bet_amount)),
        new Decimal(0)
      )
      .times(Number(multiple))
      .toNumber()
    handleSubmit(
      {
        bet_contents: _shopCartData.map(({ full_name, ...rest }) => rest),
        game_id,
        currency: Number(currency),
        bet_multiple: [{ bet_amount: _betAmountTotal, multiple }]
      },
      successCb,
      failCb
    )
  }

  return {
    betAmountTotal,
    betsNumsTotal,
    shopCartData,
    addItem,
    deleteItem,
    clear,
    removeSolo,
    multiple,
    setMultiple,
    loading: isBetLotteryLoading,
    handleSubmit,
    handleMixBet,
    hasSolo,
    isChase: false,
    handleSetChaseNumberCodeList,
    ChaseNumberCodeIndex
  }
}

export default useShopCart
