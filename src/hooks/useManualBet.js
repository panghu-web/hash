/**
 * useManualBet - 手动下注 Hook
 *
 * 功能说明：
 * 1. 管理下注表单状态（金额、下注内容、货币类型等）
 * 2. 处理快捷金额选择和输入框金额变化
 * 3. 余额校验和限额校验
 * 4. 提交下注请求并处理响应
 * 5. 统计当期投注额累计
 * 6. 支持融合游戏（如6秒/9秒/15秒/30秒哈希）的子游戏切换逻辑
 *
 * 参数说明：
 * @param {Function} setUpdateCount - 更新计数器（用于刷新投注记录）
 * @param {Object} currentPeriod - 当前期数信息
 * @param {Object} initParams - 初始参数（bet_content, currency, bet_amount）
 * @param {number} game_id - 游戏ID（非融合游戏时使用）
 * @param {number} limit - 投注限额
 * @param {Array} betList - 下注选项列表
 * @param {Object} pageState - 页面状态（融合游戏时包含 children 子游戏数组）
 * @param {Object} betContentToChildType - bet_content 到 childType 的映射
 *
 * 返回值：
 * - reset: 重置表单
 * - handleQuickSelect: 快捷金额选择
 * - handleInputChange: 输入框变化处理
 * - handleSubmit: 提交下注
 * - setParams/params: 参数状态
 * - isDisable: 提交按钮是否可用
 * - loading: 加载状态
 * - inputValue: 输入框值
 * - betTotal: 当期投注累计
 * - game_id: 当前游戏ID（融合游戏会动态切换）
 * - filteredBetList: 过滤后的下注列表（融合游戏）
 * - shouldShowTab: 是否显示切换Tab（融合游戏）
 * - fixedTrendTypeIndex: 固定的走势图类型索引（融合游戏）
 */

import React, { useState, useCallback, useEffect, useRef, useMemo } from 'react'
import { Toast } from 'antd-mobile'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { manualBatchBet, manualBet } from 'slices/web'
import { profile } from 'slices/user'
import useSoundEffects from 'hooks/useSoundEffects'
import { CURRENCY_BALANCE, CURRENCY_All_UNIT } from 'enum'
import { CenterFlex, Text } from 'components/El'

const initState = Object.values(CURRENCY_All_UNIT).reduce(
  (pre, cur) => ({ ...pre, [cur]: 0 }),
  {}
)

/**
 * 融合游戏逻辑 Hook
 * 处理有 children 子游戏的哈希游戏（如6秒/9秒/15秒/30秒哈希）
 */
const useFusionGameLogic = (
  pageState,
  betList,
  betContentToChildType,
  propGameId
) => {
  const children = pageState?.children
  const hasFusionGame =
    children && Array.isArray(children) && children.length > 0

  // 获取开启的子游戏类型列表
  const enabledChildTypes = useMemo(() => {
    if (!hasFusionGame) {
      return [...new Set(Object.values(betContentToChildType))]
    }
    return [...new Set(children.map(c => c.childType).filter(Boolean))]
  }, [hasFusionGame, children, betContentToChildType])

  // 检查某个 childType 是否开启
  const isChildTypeEnabled = useCallback(
    childType => {
      return enabledChildTypes.includes(childType)
    },
    [enabledChildTypes]
  )

  // 检查子游戏是否开启（根据 betContent）
  const isChildEnabled = useCallback(
    betValue => {
      const childType = betContentToChildType[betValue]
      if (!childType) return true
      return isChildTypeEnabled(childType)
    },
    [betContentToChildType, isChildTypeEnabled]
  )

  // 过滤后的下注列表
  const filteredBetList = useMemo(() => {
    if (Object.keys(betContentToChildType).length === 0) return betList
    return betList.filter(item => isChildEnabled(item.value))
  }, [betList, isChildEnabled, betContentToChildType])

  // 是否只有一个子游戏类型开启
  const hasSingleChild = useMemo(() => {
    return enabledChildTypes.length === 1
  }, [enabledChildTypes])

  // 是否应该显示切换 Tab
  const shouldShowTab = useMemo(() => {
    return enabledChildTypes.length > 1
  }, [enabledChildTypes])

  // 获取唯一开启的 childType
  const singleEnabledChildType = useMemo(() => {
    if (hasSingleChild) {
      return enabledChildTypes[0]
    }
    return null
  }, [hasSingleChild, enabledChildTypes])

  // 获取 childType 对应的索引
  const getChildTypeIndex = useCallback(childType => {
    const typeOrder = ['ds', 'dx']
    return typeOrder.indexOf(childType)
  }, [])

  // 获取固定的 trendTypeIndex
  const fixedTrendTypeIndex = useMemo(() => {
    if (hasSingleChild && singleEnabledChildType) {
      return getChildTypeIndex(singleEnabledChildType)
    }
    return null
  }, [hasSingleChild, singleEnabledChildType, getChildTypeIndex])

  // 获取第一个开启的下注内容
  const getFirstEnabledBetContent = useCallback(() => {
    if (filteredBetList.length > 0) {
      return filteredBetList[0].value
    }
    return betList[0]?.value
  }, [filteredBetList, betList])

  // 根据 bet_content 获取对应的 game_id
  const parentGameId = pageState?.game_id || propGameId
  const getGameIdByBetContent = useCallback(
    betContent => {
      if (!hasFusionGame) {
        return parentGameId
      }
      const childType = betContentToChildType[betContent]
      if (!childType) return parentGameId
      const child = children.find(c => c.childType === childType)
      return child?.game_id || parentGameId
    },
    [hasFusionGame, children, parentGameId, betContentToChildType]
  )

  return {
    hasFusionGame,
    enabledChildTypes,
    filteredBetList,
    shouldShowTab,
    fixedTrendTypeIndex,
    getFirstEnabledBetContent,
    getGameIdByBetContent
  }
}

const useManualBet = ({
  setUpdateCount,
  currentPeriod,
  initParams,
  game_id: propGameId,
  limit,
  betList = [],
  // 融合游戏相关参数
  pageState,
  betContentToChildType = {}
}) => {
  // ============ 融合游戏逻辑 ============
  const {
    hasFusionGame,
    enabledChildTypes,
    filteredBetList,
    shouldShowTab,
    fixedTrendTypeIndex,
    getFirstEnabledBetContent,
    getGameIdByBetContent
  } = useFusionGameLogic(pageState, betList, betContentToChildType, propGameId)

  // 当前选中的 bet_content 状态（用于融合游戏动态切换 game_id）
  const [currentBetContent, setCurrentBetContent] = useState(
    hasFusionGame ? getFirstEnabledBetContent() : initParams?.bet_content
  )

  // 动态计算 game_id
  const game_id = useMemo(() => {
    if (hasFusionGame) {
      return getGameIdByBetContent(currentBetContent)
    }
    return propGameId
  }, [hasFusionGame, getGameIdByBetContent, currentBetContent, propGameId])

  // ============ 原有逻辑 ============
  const { playSound } = useSoundEffects()
  const { t } = useTranslation()
  const { currency } = useSelector(state => state.wallet)
  const { account = {} } = useSelector(state => state.user)
  const balance = account[CURRENCY_BALANCE[currency]] || 0
  const [inputValue, setInputValue] = useState('')
  // 初始化 params 时确保包含 game_id
  const [params, setParams] = useState(() => ({
    ...initParams,
    game_id: game_id || propGameId
  }))
  const [loading, setLoading] = useState(false)
  const isDisable = (() => {
    if (!game_id || loading) return false
    if (!params) return false

    // 判断当前下注是数组还是单注对象
    const bets = Array.isArray(params.bets)
      ? params.bets
      : params.bet_content
      ? [params]
      : []

    // 只要有任意一笔下注金额，就启用按钮
    return bets.some(b => b.bet_amount && b.bet_amount > 0)
  })()

  const [betTotal, setBetTotal] = useState(
    betList.map(s => ({ label: s.value, ...initState }))
  )
  useEffect(() => {
    // 币种切换时重置 bet_content 为第一个可用选项，并重置金额
    const firstBetContent = hasFusionGame
      ? getFirstEnabledBetContent()
      : initParams?.bet_content

    // 计算对应的 game_id
    const correspondingGameId = hasFusionGame
      ? getGameIdByBetContent(firstBetContent)
      : propGameId

    setParams(prev => ({
      ...prev,
      bet_content: firstBetContent,
      currency: Number(currency),
      bet_amount: 0,
      game_id: correspondingGameId
    }))
    setInputValue('')
    // 同步更新 currentBetContent（用于融合游戏）
    if (hasFusionGame) {
      setCurrentBetContent(firstBetContent)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currency])
  // 记录上一次的 game_id，用于判断是否是真正的游戏切换
  const prevGameIdRef = useRef(game_id)
  useEffect(() => {
    // 融合游戏内部切换 bet_content 时不重置金额
    // 只有真正切换游戏时才重置
    if (hasFusionGame && prevGameIdRef.current !== game_id) {
      // 融合游戏内切换（单/双 <-> 大/小），保留金额
      setParams(p => ({ ...p, game_id }))
      setBetTotal(betList.map(s => ({ label: s.value, ...initState })))
    } else if (!hasFusionGame && prevGameIdRef.current !== game_id) {
      // 非融合游戏切换，重置金额
      setParams({ ...params, game_id, bet_amount: 0 })
      setInputValue('')
      setBetTotal(betList.map(s => ({ label: s.value, ...initState })))
    }
    prevGameIdRef.current = game_id
  }, [betList, game_id, hasFusionGame, params])
  const reset = () => {
    setParams({
      ...initParams,
      game_id: game_id || propGameId
    })
    setInputValue('')
  }
  const checkAmount = bet_amount => {
    if (bet_amount > balance) {
      Toast.fail('余额不足请充值', 1.5)
      return parseInt(balance)
    }
    if (bet_amount >= limit) return limit
    return bet_amount
  }
  const handleQuickSelect = s => {
    // 只有融合游戏才累加金额，其他游戏替换
    setParams(prev => {
      const currentAmount = prev?.bet_amount || 0

      // 如果已达限额，拒绝继续添加
      if (currentAmount >= limit) {
        Toast.fail('当前已达投注上限', 1.5)
        return prev
      }

      const bet_amount = hasFusionGame ? Number(s) + currentAmount : Number(s)

      // 检查是否超过余额
      if (bet_amount > balance) {
        Toast.fail('余额不足请充值', 1.5)
        return prev
      }

      // 智能补齐到限额（如果超过限额，则设置为限额值）
      const finalAmount = Math.min(bet_amount, limit)

      setInputValue(finalAmount)
      return { ...prev, bet_amount: finalAmount }
    })
  }
  const handleInputChange = e => {
    let v = Number(e.target.value.replace('.', '').replace(/[^\d]/gi, ''))
    let value = v >= limit ? limit : v || ''
    if (value > balance) {
      Toast.fail('余额不足请充值', 1.5)
      value = parseInt(balance)
    }
    e.target.value = value
    // const quickTotal = params.bet_amount - Number(inputValue)
    // const bet_amount = quickTotal + value
    const bet_amount = value
    setInputValue(value || '')
    setParams({ ...params, bet_amount: checkAmount(bet_amount) })
  }
  const dispatch = useDispatch()

  const handleSubmit = useCallback(() => {
    if (loading || !params) return

    setLoading(true)

    // 判断单注还是批量
    const isBatch = Array.isArray(params.bets) && params.bets.length > 0
    const actionFn = isBatch ? manualBatchBet : manualBet

    // 如果是单注，但 params 里面没有 bets 字段，那就直接传对象
    const payload = isBatch ? { bets: params.bets } : params

    dispatch(actionFn(payload))
      .then(res => {
        // 成功逻辑
        playSound('bet')
        dispatch(profile()).catch(console.warn)

        if (!hasFusionGame) {
          Toast.success(
            <CenterFlex flexDirection="column" width="auto" height="auto">
              <Text fontSize="14px" color="#fff">
                {t('投注成功')}
              </Text>
              <Text fontSize="14px" color="#cd863d">
                {t('投注区块')}：{res.block_num}
              </Text>
            </CenterFlex>,
            2
          )
        }

        // 更新投注总额
        setBetTotal(o =>
          o.map(item => {
            if (isBatch) {
              const bet = params.bets.find(b => b.bet_content === item.label)
              if (bet) {
                return {
                  ...item,
                  [`${CURRENCY_All_UNIT[bet.currency]}`]:
                    item[CURRENCY_All_UNIT[bet.currency]] + bet.bet_amount
                }
              }
            } else {
              if (params.bet_content === item.label) {
                return {
                  ...item,
                  [`${CURRENCY_All_UNIT[params.currency]}`]:
                    item[CURRENCY_All_UNIT[params.currency]] + params.bet_amount
                }
              }
            }
            return item
          })
        )

        setUpdateCount && setUpdateCount(r => r + 1)
      })
      .catch(error => {
        error && Toast.fail(error.message || JSON.stringify(error), 1.5)
      })
      .finally(() => setLoading(false))
  }, [loading, params, playSound, dispatch, hasFusionGame, setUpdateCount, t])

  useEffect(() => {
    if (Number(currentPeriod?.game_id) === Number(game_id)) {
      setBetTotal(betList.map(s => ({ label: s.value, ...initState })))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPeriod, game_id])
  // 包装 setParams 以同步更新 currentBetContent
  const wrappedSetParams = useCallback(
    newParams => {
      if (
        hasFusionGame &&
        newParams.bet_content &&
        newParams.bet_content !== currentBetContent
      ) {
        setCurrentBetContent(newParams.bet_content)
      }
      setParams(newParams)
    },
    [hasFusionGame, currentBetContent, setParams]
  )

  return {
    reset,
    handleQuickSelect,
    handleInputChange,
    handleSubmit,
    setParams: wrappedSetParams,
    params,
    isDisable,
    loading,
    inputValue,
    setInputValue,
    betTotal,
    setBetTotal,
    game_id,
    // 融合游戏相关
    filteredBetList,
    shouldShowTab,
    fixedTrendTypeIndex,
    hasFusionGame,
    enabledChildTypes
  }
}
export default useManualBet
