/* eslint-disable no-unused-vars */
import { useState, useRef, useEffect, useMemo, useCallback } from 'react'
import { useSelector } from 'react-redux'
import { useChipFlight } from './commonHook/useChipFlight'
import { CURRENCY_All_UNIT, CURRENCY_BALANCE } from 'enum'
import { Toast } from 'antd-mobile'

const BET_LIST_STYLE = {
  单: { bg: '#24b3a2', color: '#24b3a2' },
  双: { bg: '#ff3636', color: '#ff3636' },
  大: { bg: '#24b3a2', color: '#24b3a2' },
  小: { bg: '#ff3636', color: '#ff3636' }
}

/**
 * 筹码动画逻辑 Hook
 * 处理所有筹码飞行相关的逻辑：用户下注飞入、随机增长飞入、开奖飞回、提交飞出
 *
 * @param {Object} params
 * @param {Object} params.betAreaRefs - 下注区域 refs
 * @param {Function} params.triggerFlight - 触发飞行动画函数
 * @param {Function} params.calculateChipStack - 计算筹码堆叠函数
 * @param {Array} params.amountList - 金额列表
 * @param {Object} params.chipAnimation - 筹码动画状态
 * @param {string} params.currentBetContent - 当前选中的下注内容
 * @returns {Object} - { stackedChips, setStackedChips, stackedChipsRef, handleIncrementChips }
 */
const useChipAnimations = ({
  betAreaRefs,
  triggerFlight,
  calculateChipStack,
  amountList,
  chipAnimation,
  currentBetContent
}) => {
  // 堆叠的筹码（按投注内容分组）
  const [stackedChips, setStackedChips] = useState({})

  // 筹码飞回的 ref，避免依赖 stackedChips 导致循环
  const stackedChipsRef = useRef({})

  // 同步 stackedChips 到 ref
  useEffect(() => {
    stackedChipsRef.current = stackedChips
  }, [stackedChips])

  // 上次处理的动画时间戳，防止重复触发
  const lastAnimationTimestamp = useRef(0)
  const lastFlyToBetButtonTimestamp = useRef(0)

  // 随机增长时触发筹码飞入
  const handleIncrementChips = useCallback(
    newData => {
      // 如果是开奖后的飞回信号
      if (newData.shouldFlyBack) {
        // 使用 ref 而不是 state，避免依赖循环
        const currentStackedChips = stackedChipsRef.current

        // 遍历所有下注区域，让筹码飞回左右两边
        Object.keys(betAreaRefs.current).forEach(betContent => {
          const fromRef = betAreaRefs.current[betContent]
          const chips = currentStackedChips[betContent]

          if (!fromRef || !chips || chips.length === 0) return

          const fromRect = fromRef.getBoundingClientRect()
          // 获取父容器位置以计算相对坐标
          const containerRect = fromRef.offsetParent?.getBoundingClientRect() || {
            left: 0,
            top: 0
          }

          const relativeStartX =
            fromRect.left - containerRect.left + fromRect.width / 2 - 16
          const relativeStartY =
            fromRect.top - containerRect.top + fromRect.height / 2 - 16
          const relativeTargetY = fromRect.top - containerRect.top

          // 随机选择左边或右边作为目标位置
          const toLeft = Math.random() > 0.5
          const targetX = toLeft ? -50 : window.innerWidth
          const targetY = relativeTargetY + Math.random() * fromRect.height

          // 创建飞行筹码数据（飞回时使用固定坐标，因为是飞出屏幕）
          const flyingChipsData = chips.map((chip, index) => ({
            id: `chip-back-${betContent}-${Date.now()}-${index}`,
            chipImage: chip.image,
            chipValue: chip.value,
            chipColor: chip.color,
            startX: relativeStartX,
            startY: relativeStartY,
            targetX, // 飞出屏幕，使用固定坐标
            targetY,
            delay: index * 30
          }))

          // 触发飞行动画
          triggerFlight(flyingChipsData)
        })

        // 清空堆叠的筹码（开奖后重置）
        setStackedChips({})
        return
      }

      // 正常的随机增长逻辑：筹码飞入（不影响 stackedChips，直接飞入后消失）
      Object.keys(newData).forEach(betContent => {
        const { amount } = newData[betContent]
        const targetRef = betAreaRefs.current[betContent]

        if (!targetRef || amount <= 0) return

        const targetRect = targetRef.getBoundingClientRect()
        // 获取父容器位置以计算相对坐标
        const containerRect = targetRef.offsetParent?.getBoundingClientRect() || {
          left: 0,
          top: 0
        }

        // 计算需要飞入的筹码
        const chips = calculateChipStack(amount, amountList) || []
        if (chips.length === 0) return

        // 随机选择左边或右边作为起始位置（相对于父容器）
        const fromLeft = Math.random() > 0.5
        const relativeTargetY = targetRect.top - containerRect.top
        const startX = fromLeft ? -50 : window.innerWidth
        const startY = relativeTargetY + Math.random() * targetRect.height

        // 创建飞行筹码数据（随机显示 1-3 个筹码）
        const numChips = Math.min(
          chips.length,
          Math.floor(Math.random() * 3) + 1
        )
        const flyingChipsData = chips.slice(0, numChips).map((chip, index) => ({
          id: `chip-auto-${betContent}-${Date.now()}-${index}`,
          chipImage: chip.image,
          chipValue: chip.value,
          chipColor: chip.color,
          startX,
          startY,
          betContent, // 传入 betContent，useChipFlight 自动从 betAreaRefs 获取目标位置
          randomInTarget: true, // 在下注区域内随机分布
          delay: index * 50
        }))

        // 触发飞行动画（不操作 stackedChips，让筹码飞入后自然消失）
        triggerFlight(flyingChipsData)
      })
    },
    [betAreaRefs, calculateChipStack, amountList, triggerFlight]
  )

  // 监听筹码动画触发 - 用户下注时筹码飞入
  useEffect(() => {
    if (chipAnimation && chipAnimation.trigger && chipAnimation.timestamp) {
      // 防止重复触发：检查时间戳是否已处理
      if (chipAnimation.timestamp <= lastAnimationTimestamp.current) {
        return
      }
      lastAnimationTimestamp.current = chipAnimation.timestamp

      const {
        betContent: animBetContent,
        amount,
        startPosition
      } = chipAnimation
      const targetRef = betAreaRefs.current[animBetContent]

      if (targetRef && startPosition) {
        // 计算需要飞入的筹码（这里的 amount 是增量金额）
        const chips = calculateChipStack(amount, amountList) || []

        // 将 startPosition 从视口坐标转换为 BetGrid (FlyingChipsContainer 的父容器) 相对坐标
        // targetRef 是下注区域，它的 offsetParent 就是 BetGrid
        const betGridRect = targetRef.offsetParent?.getBoundingClientRect() || {
          left: 0,
          top: 0
        }
        const relativeStartX = startPosition.x - betGridRect.left
        const relativeStartY = startPosition.y - betGridRect.top

        // 创建飞行筹码数据
        const newFlyingChips = chips.map((chip, index) => ({
          id: `chip-in-${Date.now()}-${index}`,
          chipImage: chip.image,
          chipValue: chip.value, // 筹码金额
          chipColor: chip.color, // 筹码颜色
          startX: relativeStartX,
          startY: relativeStartY,
          betContent: animBetContent, // 传入 betContent，useChipFlight 自动从 betAreaRefs 获取目标位置
          randomInTarget: true, // 在下注区域内随机分布
          delay: index * 50 // 错开飞入时间
        }))

        // 使用新的 triggerFlight 触发动画
        triggerFlight(newFlyingChips)

        // 立即添加到堆叠（不等待动画），确保筹码显示正确
        setStackedChips(prev => ({
          ...prev,
          [animBetContent]: [...(prev[animBetContent] || []), ...chips]
        }))
      }
    }
  }, [
    chipAnimation,
    amountList,
    calculateChipStack,
    triggerFlight,
    betAreaRefs
  ])

  // 监听下注成功信号，筹码飞向下注按钮
  useEffect(() => {
    if (
      chipAnimation &&
      chipAnimation.flyToBetButton &&
      chipAnimation.targetPosition &&
      chipAnimation.timestamp
    ) {
      // 防止重复触发：检查时间戳是否已处理
      if (chipAnimation.timestamp <= lastFlyToBetButtonTimestamp.current) {
        return
      }
      lastFlyToBetButtonTimestamp.current = chipAnimation.timestamp

      const { targetPosition } = chipAnimation
      const flyingChipsData = []

      // 使用 ref 获取当前筹码，避免依赖 stackedChips state
      const currentStackedChips = stackedChipsRef.current

      // 只收集当前选中下注区域的筹码（currentBetContent）
      if (
        currentBetContent &&
        currentStackedChips[currentBetContent]?.length > 0
      ) {
        const fromRef = betAreaRefs.current[currentBetContent]
        if (fromRef) {
          const rect = fromRef.getBoundingClientRect()
          const startX = rect.left + rect.width / 2 - 16
          const startY = rect.top + rect.height / 2 - 16

          // 为每个筹码创建飞行动画数据（飞向下注按钮，使用固定坐标）
          currentStackedChips[currentBetContent].forEach((chip, index) => {
            flyingChipsData.push({
              id: `chip-out-${Date.now()}-${index}-${Math.random()}`,
              chipImage: chip.image,
              chipValue: chip.value,
              chipColor: chip.color,
              startX,
              startY,
              targetX: targetPosition.x - 16, // 下注按钮位置，使用固定坐标
              targetY: targetPosition.y - 16,
              delay: index * 30
            })
          })
        }
      }

      if (flyingChipsData.length > 0) {
        // 使用新的 triggerFlight 触发动画
        triggerFlight(flyingChipsData)
      }
    }
  }, [chipAnimation, currentBetContent, triggerFlight, betAreaRefs])

  return {
    stackedChips,
    setStackedChips,
    stackedChipsRef,
    handleIncrementChips
  }
}

//
/**
 * 需求
 * 传入 {
 *        a:[["大","大"],["小"],["小","小","小"]],
 *        b:[["单","单","单"],["双"],["单","双","单"]],
 *        c:[["庄","庄","庄","庄","庄"],["庄","庄","庄","庄"],["闲"]]
 * }
 * 根据 每个对象的 第一条来计算
 * 返回{
 *  大:2,
 * 单:3,
 * 庄:5
 * }
 */
function getLastRowCounts(trendObj) {
  const counts = {}

  if (!trendObj || typeof trendObj !== 'object') return counts

  for (const key in trendObj) {
    const arr = trendObj[key]
    if (!Array.isArray(arr) || arr.length === 0) continue

    // 取最后一个数组
    const lastRow = arr[arr.length - 1]
    if (!Array.isArray(lastRow) || lastRow.length === 0) continue

    // 最后一个值
    const lastVal = lastRow[lastRow.length - 1]
    if (lastVal == null) continue

    // 统计尾部连续相同值的数量（跨数组）
    let totalCount = 0

    // 从最后一行开始往上找
    for (let i = arr.length - 1; i >= 0; i--) {
      const row = arr[i]
      if (!Array.isArray(row)) break

      // 从该行末尾往前数
      for (let j = row.length - 1; j >= 0; j--) {
        if (row[j] === lastVal) totalCount++
        else break
      }

      // 一旦该行不以 lastVal 结尾，就不再继续往前了
      if (row[row.length - 1] !== lastVal) break
    }

    // 写入最终统计
    counts[lastVal] = (counts[lastVal] || 0) + totalCount
  }

  return counts
}

/**
 * Hook: 统一管理模拟投注区域状态
 * @param {Array} data - 走势图数据
 */

/**
 * Hook: 管理模拟投注区域状态
 * @param {Array} data - 走势图数据，如果想每次重新生成模拟数据可以手动调用 resetMockData
 */

// 币种汇率配置(相对于CNY)
const CURRENCY_RATES = {
  0: 1,
  1: 1.7,
  3: 2.5
}
const CONTINUOS_MULTIPLIER = {
  1: 1.4,
  2: 1.6,
  3: 1.7,
  4: 1,
  5: 2.2,
  6: 2.6,
  7: 3.0,
  8: 3.4,
  9: 3.9,
  10: 4.5
}

const getMultiplier = c => {
  if (c <= 0) return 1
  if (c >= 10) return CONTINUOS_MULTIPLIER[10]
  return CONTINUOS_MULTIPLIER[c] || 1
}
export const useBetAreaStatus = ({
  data = [],
  onIncrement,
  interval = 2500
}) => {
  const { currency } = useSelector(state => state.wallet)
  const result = useMemo(() => getLastRowCounts(data), [data])
  // 用户投注虚拟数据 - 改为对象，支持多个下注区域同时保留数据
  const [userBetDataMap, setUserBetDataMap] = useState({})

  // 使用 ref 保存 onIncrement，避免依赖循环
  const onIncrementRef = useRef(onIncrement)
  useEffect(() => {
    onIncrementRef.current = onIncrement
  }, [onIncrement])

  // 保存上一次的币种，用于汇率换算
  const prevCurrencyRef = useRef(currency)

  // 基础随机增长数据（人数、金额从0开始）
  const [dynamicBetData, setDynamicBetData] = useState({
    单: { users: 0, amount: 0, continuos: result['单'] || 0 },
    双: { users: 0, amount: 0, continuos: result['双'] || 0 },
    大: { users: 0, amount: 0, continuos: result['大'] || 0 },
    小: { users: 0, amount: 0, continuos: result['小'] || 0 }
  })

  // 监听币种切换，进行汇率换算
  useEffect(() => {
    const prevCurrency = prevCurrencyRef.current
    if (prevCurrency !== currency) {
      const prevRate = CURRENCY_RATES[prevCurrency] || 1
      const currentRate = CURRENCY_RATES[currency] || 1
      const conversionFactor = currentRate / prevRate

      // 换算 dynamicBetData 的金额和人数
      setDynamicBetData(prev => {
        const newData = {}
        Object.keys(prev).forEach(key => {
          newData[key] = {
            ...prev[key],
            users: Math.round(prev[key].users * conversionFactor),
            amount: Math.round(prev[key].amount * conversionFactor)
          }
        })
        return newData
      })

      // 换算 userBetDataMap 的金额和人数
      setUserBetDataMap(prev => {
        const newData = {}
        Object.keys(prev).forEach(key => {
          newData[key] = {
            ...prev[key],
            users: Math.round(prev[key].users * conversionFactor),
            amount: Math.round(prev[key].amount * conversionFactor)
          }
        })
        return newData
      })

      // 更新 ref
      prevCurrencyRef.current = currency
    }
  }, [currency])

  // 内部方法：增长随机数据（趋势型）
  const incrementRandomBet = useCallback(() => {
    setDynamicBetData(prev => {
      const newData = {}

      Object.keys(prev).forEach(key => {
        const item = prev[key]
        const c = item.continuos

        const multiplier = getMultiplier(c)

        // ===== 人数增长 =====
        const baseUser = Math.floor(Math.random() * 12) + 18
        const userInc = Math.floor(baseUser * multiplier)

        // ===== 金额增长 =====
        const baseAmount = Math.floor(Math.random() * 3000) + 2500
        const amountInc = Math.floor(baseAmount * multiplier)

        newData[key] = {
          users: item.users + userInc,
          amount: item.amount + amountInc,
          continuos: c
        }
      })

      onIncrementRef.current && onIncrementRef.current(newData)
      return newData
    })
  }, [])

  // 自动定时增长
  useEffect(() => {
    let frameId
    let lastTime = performance.now()
    let accumulated = 0
    const tick = now => {
      const delta = now - lastTime
      lastTime = now
      accumulated += delta

      if (accumulated >= interval) {
        incrementRandomBet() // 增长逻辑
        accumulated = 0
      }

      frameId = requestAnimationFrame(tick)
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [incrementRandomBet, interval])

  // 合并动态基础数据 + 用户投注（支持多个下注区域）
  const betData = useMemo(() => {
    const finalData = {}
    Object.keys(dynamicBetData).forEach(key => {
      const userBet = userBetDataMap[key] || { users: 0, amount: 0 }
      finalData[key] = {
        users: dynamicBetData[key].users + userBet.users,
        amount: dynamicBetData[key].amount + userBet.amount,
        continuos: dynamicBetData[key].continuos
      }
    })
    return finalData
  }, [dynamicBetData, userBetDataMap])

  // 增加用户投注数据
  const addUserBet = useCallback(bet => {
    setUserBetDataMap(prev => {
      const { bet_content, bet_amount } = bet
      const currentData = prev[bet_content] || { users: 0, amount: 0 }

      return {
        ...prev,
        [bet_content]: {
          users:
            currentData.users === 0 ? currentData.users + 1 : currentData.users,
          amount: currentData.amount + (bet_amount || 0)
        }
      }
    })
  }, [])

  // 重置用户投注数据
  const resetUserBetData = useCallback(() => {
    setUserBetDataMap({})
  }, [])

  // 重置虚拟投注 & 动态数据（开奖后调用）
  const resetVirtualBetData = useCallback(() => {
    setDynamicBetData({
      单: { users: 0, amount: 0, continuos: result['单'] || 0 },
      双: { users: 0, amount: 0, continuos: result['双'] || 0 },
      大: { users: 0, amount: 0, continuos: result['大'] || 0 },
      小: { users: 0, amount: 0, continuos: result['小'] || 0 }
    })

    // 触发筹码飞回回调（如果存在），使用 ref 避免依赖
    if (onIncrementRef.current) {
      onIncrementRef.current({ shouldFlyBack: true })
    }
  }, [result])

  // 新区块后重置 - 使用ref避免依赖循环
  const prevDataRef = useRef(data)
  useEffect(() => {
    // 只有当data真正变化时才重置（支持数组和对象两种格式）
    if (prevDataRef.current !== data && data) {
      // 检查是否有有效数据：数组时检查length，对象时检查keys
      const hasValidData = Array.isArray(data)
        ? data.length > 0
        : Object.keys(data).length > 0

      if (hasValidData) {
        resetVirtualBetData()
        prevDataRef.current = data
      }
    }
  }, [data, resetVirtualBetData])
  return {
    betData,
    addUserBet,
    resetVirtualBetData,
    resetUserBetData
  }
}

export const useFusionGame = ({
  pageState = {},
  manualBetState,
  selectedChildTypes,
  chipAnimation,
  setChipAnimation,
  amountList,
  calculateChipStack = () => {},
  lotteryBlockData
}) => {
  const { currency } = useSelector(state => state.wallet)
  const { account = {} } = useSelector(state => state.user)
  const { hideBetAreaSettings = {} } = useSelector(state => state.panel)

  const { children } = pageState
  const { trendData = [] } = lotteryBlockData || {}
  const balance = account[CURRENCY_BALANCE[currency]] || 0
  const { params = {}, setParams, setInputValue, inputValue } = manualBetState || {}
  const { bets = [] } = params
  // 下注总额
  const bet_all = bets.reduce((total, b) => {
    return total + (b.bet_amount || 0)
  }, 0)
  const betAreaRefs = useRef({})

  // 当前下注池列表
  const defaultBetList = useMemo(() => {
    const result = []
    children.forEach(child => {
      const { playList = [] } = child
      playList.forEach(name => {
        // 保留原始字段 + option
        result.push({
          ...child,
          name,
          ...BET_LIST_STYLE[name]
        })
      })
    })

    return result || []
  }, [children])
  // 需要隐藏的游戏列表
  const hiddenGroups = useMemo(() => {
    return hideBetAreaSettings?.[pageState.type] || []
  }, [hideBetAreaSettings, pageState.type])

  const betList = useMemo(() => {
    return defaultBetList.filter(item => !hiddenGroups.includes(item.childType))
  }, [defaultBetList, hiddenGroups])

  // 当前选中下注区域
  const [selectedBetArea, setSelectedBetArea] = useState(betList[0])
  // 最后选中的筹码金额
  const [lastSelectedChip, setLastSelectedChip] = useState(null)
  // 变动游戏列表时 当前选中不在已有的菜单里面 则恢复到 [0] 若已有 则不变
  useEffect(() => {
    if (!betList.length) return

    // 当前没有选中，直接设为第一个
    if (!selectedBetArea) {
      setSelectedBetArea(betList[0])
      return
    }

    // 当前选中已不在新的列表中，才重置
    if (!betList.includes(selectedBetArea)) {
      setSelectedBetArea(betList[0])
    }
  }, [betList, selectedBetArea])

  // 监听下注区域切换，将输入框金额带到新区域
  const prevSelectedBetAreaRef = useRef(selectedBetArea)
  useEffect(() => {
    // 如果是首次加载或区域未变化，不处理
    if (!prevSelectedBetAreaRef.current || !selectedBetArea?.name) {
      prevSelectedBetAreaRef.current = selectedBetArea
      return
    }

    // 检查是否真的切换了区域
    const prevName = prevSelectedBetAreaRef.current?.name
    const currentName = selectedBetArea?.name

    if (prevName === currentName) {
      return
    }

    // 切换了区域，获取当前输入框的金额
    const currentInputAmount = inputValue || 0

    if (currentInputAmount > 0) {
      // 如果有输入金额，带到新区域
      const { name: currentBetContent, game_id } = selectedBetArea

      setParams({
        bets: [
          {
            bet_content: currentBetContent,
            bet_amount: currentInputAmount,
            game_id,
            currency
          }
        ]
      })
    } else {
      // 没有输入金额，清空所有投注
      setParams({ bets: [] })
    }

    // 更新 ref
    prevSelectedBetAreaRef.current = selectedBetArea
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedBetArea?.name]) // 只监听 name 变化

  const {
    chipPool,
    chipDOMRefs,
    triggerFlight,
    clearFlights,
    poolStats
  } = useChipFlight(400, 100, betAreaRefs)

  const {
    stackedChips,
    setStackedChips,
    handleIncrementChips
  } = useChipAnimations({
    betAreaRefs,
    triggerFlight,
    calculateChipStack,
    amountList,
    chipAnimation,
    currentBetContent: selectedBetArea?.name
  })

  const {
    betData,
    addUserBet,
    resetUserBetData,
    resetVirtualBetData
  } = useBetAreaStatus({
    data: trendData,
    onIncrement: handleIncrementChips,
    currency // 传递币种参数
  })

  // 清空所有筹码（下注成功后调用）
  const clearAllChips = useCallback(() => {
    // setStackedChips({})
    clearFlights() // 清除所有飞行动画
  }, [clearFlights])

  // 币种切换后 只重置筹码和下注参数，虚拟数据会自动换算
  useEffect(() => {
    setStackedChips({})
    setParams({})
    setLastSelectedChip(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currency])

  // 游戏切换后 重置所有数据
  useEffect(() => {
    resetVirtualBetData()
    resetUserBetData()
    setStackedChips({})
    setParams({})
    clearFlights() // 清除所有飞行中的筹码
    setLastSelectedChip(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageState?.game_id])

  // 获取投注限额
  const limit = useMemo(() => {
    const currencyUnit = CURRENCY_All_UNIT[currency]
    return pageState?.[`limit${currencyUnit}`]
  }, [pageState, currency])

  // 注意：切换下注区域时不更新输入框，保持用户输入的金额
  /**
   * 快捷金额选择方法（支持多投注区域）
   * @param {number} amount - 选择的金额
   * @param {number} chipIndex - 筹码索引
   * @param {Object} chipRect - 筹码位置信息
   */
  /**
   * 快捷金额选择方法（切换筹码下注，不叠加）
   */
  const handleQuickSelectWithAnimation = useCallback(
    ({
      amount,
      chipRef,
      onError = err => {
        Toast.fail(err)
      }
    }) => {
      if (!selectedBetArea?.name) {
        onError('当前未选择玩法')
        return
      }

      // 记录最后点击的筹码
      setLastSelectedChip(amount)

      const { name: currentBetContent, game_id } = selectedBetArea

      setParams(prev => {
        // 当前已有的 bets
        const bets =
          prev?.bets && Array.isArray(prev.bets) ? [...prev.bets] : []

        // 只计算当前选中区域的投注额
        const currentBetIndex = bets.findIndex(
          b => b.bet_content === currentBetContent && b.game_id === game_id
        )
        const currentBetAmount =
          currentBetIndex > -1 ? bets[currentBetIndex].bet_amount : 0

        // 计算剩余可下注金额（不超过 balance 或 limit）
        const remaining = Math.min(balance, limit) - currentBetAmount
        if (remaining <= 0) {
          onError('已达投注上限或余额不足')
          return prev // 返回原值，不修改 state
        }

        // 实际增加金额 = 用户点击金额 与 剩余可下注额度 的最小值
        const addAmount = Math.min(amount, remaining)

        let currentBet = null

        if (currentBetIndex > -1) {
          // 已存在 → 叠加金额
          bets[currentBetIndex] = {
            ...bets[currentBetIndex],
            bet_amount: bets[currentBetIndex].bet_amount + addAmount
          }
          currentBet = bets[currentBetIndex]

          // 更新输入框显示
          setInputValue(currentBet.bet_amount)
          return { bets }
        } else {
          // 新增（同时清除其他区域的投注，确保只有当前区域有投注）
          const newBet = {
            bet_content: currentBetContent,
            bet_amount: addAmount,
            game_id,
            currency
          }
          currentBet = newBet

          // 更新输入框显示
          setInputValue(newBet.bet_amount)

          // 只保留当前选中区域的投注
          return { bets: [newBet] }
        }
      })
    },
    [balance, currency, limit, selectedBetArea, setParams, setInputValue]
  )

  /**
   * 梭哈（All-in）方法
   * @param {Function} onError - 错误回调（可选）
   * @returns {boolean} - 是否成功
   */
  /**
   * 梭哈（All-in）方法
   * @param {Function} onError - 错误回调（可选）
   * @returns {boolean} - 是否成功
   */
  const handleAllin = useCallback(
    ({ onError = err => Toast.fail(err) } = {}) => {
      if (!selectedBetArea?.name) {
        onError('当前未选择玩法')
        return false
      }

      const { bets = [] } = params || {}
      const totalAmount = bets.reduce((sum, b) => sum + (b.bet_amount || 0), 0)

      // 可用投注金额 = 剩余余额或玩法限额
      const remainingAmount = Math.min(
        balance - totalAmount,
        limit - totalAmount
      )
      if (remainingAmount <= 0) {
        onError('当前没有可用投注金额')
        return false
      }

      const { name: currentBetContent, game_id } = selectedBetArea

      setParams(prev => {
        const bets =
          prev?.bets && Array.isArray(prev.bets) ? [...prev.bets] : []

        const index = bets.findIndex(
          b => b.bet_content === currentBetContent && b.game_id === game_id
        )

        if (index > -1) {
          // 已存在 → 叠加剩余金额
          bets[index] = {
            ...bets[index],
            bet_amount: bets[index].bet_amount + remainingAmount
          }
        } else {
          // 新增
          bets.push({
            bet_content: currentBetContent,
            bet_amount: remainingAmount,
            game_id,
            currency
          })
        }

        // 更新用户投注数据，只累加当前投注
        addUserBet({
          bet_content: currentBetContent,
          bet_amount: remainingAmount,
          game_id
        })

        // 更新输入框显示总额
        const newTotal = bets.reduce((sum, b) => sum + (b.bet_amount || 0), 0)
        setInputValue(newTotal)

        return { ...prev, bets }
      })

      return true
    },
    [
      addUserBet,
      balance,
      currency,
      limit,
      params,
      selectedBetArea,
      setInputValue,
      setParams
    ]
  )

  // 是否已经allin
  const totalBetAmount = useMemo(() => {
    const betsArr = Array.isArray(params?.bets)
      ? params.bets
      : params?.bet_content
      ? [params]
      : []
    return betsArr.reduce((sum, b) => sum + (b.bet_amount || 0), 0)
  }, [params])

  const isAllIn = useMemo(() => totalBetAmount >= Math.min(balance, limit), [
    totalBetAmount,
    balance,
    limit
  ])

  /**
   * 处理输入框金额变化（支持多下注区域）
   * 修改当前选中下注区域的金额
   */
  const handleInputChange = useCallback(
    e => {
      if (!selectedBetArea?.name) {
        Toast.fail('当前未选择玩法')
        return
      }

      let v = Number(e.target.value.replace('.', '').replace(/[^\d]/gi, ''))
      let value = v >= limit ? limit : v || ''

      // 检查余额
      if (value > balance) {
        Toast.fail('余额不足请充值', 1.5)
        value = parseInt(balance)
      }

      e.target.value = value
      setInputValue(value || '')

      // 清除最后选中的筹码（因为是手动输入）
      setLastSelectedChip(null)

      const { name: currentBetContent, game_id } = selectedBetArea

      setParams(prev => {
        const bets =
          prev?.bets && Array.isArray(prev.bets) ? [...prev.bets] : []

        // 查找当前下注区域
        const index = bets.findIndex(
          b => b.bet_content === currentBetContent && b.game_id === game_id
        )

        if (value === '' || value === 0) {
          // 如果输入为空或0，删除该下注
          if (index > -1) {
            bets.splice(index, 1)
          }
        } else {
          // 更新或新增下注
          if (index > -1) {
            bets[index] = {
              ...bets[index],
              bet_amount: value
            }
          } else {
            bets.push({
              bet_content: currentBetContent,
              bet_amount: value,
              game_id,
              currency
            })
          }
        }

        return { bets }
      })
    },
    [balance, currency, limit, selectedBetArea, setInputValue, setParams]
  )

  /**
   * 处理下注提交（带筹码飞行动画）
   * @param {Object} betButtonRef - 下注按钮的 ref
   * @param {Function} onSuccess - 下注成功回调
   * @param {Function} onError - 下注失败回调
   */
  const handleSubmitWithAnimation = useCallback(
    ({ betButtonRef, onSuccess, onError }) => {
      if (!betButtonRef || !betButtonRef.current) {
        console.warn('缺少 betButtonRef')
        return
      }

      const rect = betButtonRef.current.getBoundingClientRect()
      const startPosition = {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2
      }

      // 只为当前选中的下注区域触发筹码飞行动画
      if (selectedBetArea?.name) {
        const currentBet = bets.find(
          b =>
            b.bet_content === selectedBetArea.name &&
            b.game_id === selectedBetArea.game_id
        )

        if (currentBet) {
          setChipAnimation({
            trigger: true,
            betContent: currentBet.bet_content,
            amount: currentBet.bet_amount,
            startPosition,
            timestamp: Date.now()
          })

          // 只增加当前选中区域的虚拟数据
          addUserBet(currentBet)
        }
      }

      if (onSuccess) {
        onSuccess()
      }
    },
    [bets, setChipAnimation, addUserBet, selectedBetArea]
  )

  return {
    setStackedChips,
    betAreaRefs,
    chipPool, // 筹码池
    chipDOMRefs, //  DOM refs
    stackedChips,
    betList,
    params,
    setParams,
    betData,
    addUserBet,
    clearAllChips, // 清空所有筹码
    poolStats, // 调试用：对象池统计信息
    handleQuickSelectWithAnimation, // 快捷金额选择（带动画）
    handleAllin, // 梭哈方法
    handleSubmitWithAnimation, // 下注提交（带筹码飞行动画）
    handleInputChange, // 处理输入框金额变化（多下注区域）
    selectedBetArea,
    setSelectedBetArea,
    defaultBetList,
    resetUserBetData,
    isAllIn,
    bet_all,
    lastSelectedChip, // 最后选中的筹码
    setLastSelectedChip
  }
}
