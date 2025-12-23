import { useCallback, useEffect, useMemo, useState } from 'react'
import { Decimal } from 'decimal.js'
import { useDispatch, useSelector } from 'react-redux'
import { Toast } from 'antd-mobile'
import { CURRENCY_BALANCE, CURRENCY_All_UNIT } from 'enum'
import { betLottery } from 'slices/lottery'
import useSoundEffects from 'hooks/useSoundEffects'
import {
  uniqueWithOrder,
  uniqueWithOrderEleven,
  isLeopard,
  optionalTotal,
  toFixedDown,
  getLocalCache,
  setLocalCache
} from 'utils'

//金额和倍数
const amountUnitList = [
  { label: '2元', value: '2' },
  { label: '2角', value: '0.2' },
  { label: '2分', value: '0.02' },
  { label: '2厘', value: '0.002' },
  { label: '1元', value: '1' },
  { label: '1角', value: '0.1' },
  { label: '1分', value: '0.01' },
  { label: '1厘', value: '0.001' }
]
// 默认金额
const defaultAmount = [
  {
    label: '5',
    value: 5
  },
  {
    label: '10',
    value: 10
  },
  {
    label: '20',
    value: 20
  },
  {
    label: '50',
    value: 50
  }
]
const quickAmountList = [
  { label: '1/4', value: 0.25 },
  { label: '1/3', value: 0.33 },
  { label: '1/2', value: 0.5 },
  { label: '梭哈', value: 1 }
]

export const useQuickAmount = () => {
  // 当前是否打开快捷金额 展开功能
  const [isOpenQuickAmount, setIsOpenQuickAmount] = useState(false)
  // 当前是否打开编辑快捷金额
  const [isOpenEditQuickAmount, setIsOpenEditQuickAmount] = useState(false)
  // 当前是否打开近期投注
  const [isOpenBetLogs, setIsOpenBetLogs] = useState(false)
  // 当前快捷金额列表 用于显示快捷金额（真实数据）
  const [quickAmount, setQuickAmount] = useState(
    getLocalCache('QUICK_AMOUNT') || defaultAmount
  )
  // 快捷金额临时列表 用于编辑快捷金额 保存后替换真实列表
  const [tempQuickAmount, setTempQuickAmount] = useState([])
  // 当前输入的快捷金额
  const [inputQuickAmount, setInputQuickAmount] = useState('')
  // 开始编辑时，初始化临时数据
  const startEditQuickAmount = () => {
    setTempQuickAmount([...quickAmount]) // 复制当前数据到临时数据
    setIsOpenEditQuickAmount(true)
  }

  // 获取当前编辑中的数据（编辑时用临时数据，否则用真实数据）
  const getCurrentEditingAmount = () => {
    return isOpenEditQuickAmount ? tempQuickAmount : quickAmount
  }

  //   恢复默认列表（编辑模式下修改临时数据）
  const resetQuickAmount = () => {
    if (isOpenEditQuickAmount) {
      setTempQuickAmount([...defaultAmount])
    } else {
      setQuickAmount([...defaultAmount])
    }
  }

  //   删除当前快捷金额项（编辑模式下修改临时数据）
  const deleteQuickAmount = index => {
    if (isOpenEditQuickAmount) {
      setTempQuickAmount(tempQuickAmount.filter((s, i) => i !== index))
    } else {
      setQuickAmount(quickAmount.filter((s, i) => i !== index))
    }
  }

  //   添加当前快捷金额项（编辑模式下修改临时数据）
  const addQuickAmount = () => {
    if (!inputQuickAmount || inputQuickAmount.trim() === '') {
      Toast.fail('请输入快捷金额', 2)
      return
    }

    const currentData = getCurrentEditingAmount()
    if (currentData.length >= 8) {
      Toast.fail('最多只能添加8个快捷金额', 2)
      return
    }

    const value = parseFloat(inputQuickAmount)
    if (isNaN(value) || value <= 0) {
      Toast.fail('请输入有效的数字', 2)
      return
    }

    // 验证最小值、最大值和整数
    if (value < 1) {
      Toast.fail('快捷金额不能小于1', 2)
      return
    }
    if (value > 10000) {
      Toast.fail('快捷金额不能大于10000', 2)
      return
    }
    if (!Number.isInteger(value)) {
      Toast.fail('快捷金额必须是整数', 2)
      return
    }

    // 检查是否已存在相同值
    if (currentData.some(item => item.value === value)) {
      Toast.fail('该快捷金额已存在', 2)
      return
    }

    const newItem = {
      label: value.toString(),
      value: value
    }

    if (isOpenEditQuickAmount) {
      setTempQuickAmount([...currentData, newItem])
    } else {
      setQuickAmount([...currentData, newItem])
    }
    setInputQuickAmount('') // 清空输入框
    Toast.success('添加成功', 1)
  }

  //   保存当前快捷金额到本地存储
  const saveQuickAmount = () => {
    setQuickAmount([...tempQuickAmount]) // 将临时数据应用到真实数据
    setLocalCache('QUICK_AMOUNT', tempQuickAmount) // 保存到本地存储
    setTempQuickAmount([]) // 清空临时数据
    setInputQuickAmount('') // 清空输入框
    setIsOpenEditQuickAmount(false) // 关闭编辑模式
  }

  // 取消编辑，恢复到之前保存的状态
  const cancelEditQuickAmount = () => {
    setTempQuickAmount([]) // 清空临时数据
    setInputQuickAmount('') // 清空输入框
    setIsOpenEditQuickAmount(false) // 关闭编辑模式
  }
  return {
    quickAmount,
    tempQuickAmount,
    getCurrentEditingAmount,
    setQuickAmount,
    resetQuickAmount,
    deleteQuickAmount,
    addQuickAmount,
    isOpenQuickAmount,
    setIsOpenQuickAmount,
    saveQuickAmount,
    cancelEditQuickAmount,
    startEditQuickAmount,
    isOpenEditQuickAmount,
    setIsOpenEditQuickAmount,
    isOpenBetLogs,
    setIsOpenBetLogs,
    inputQuickAmount,
    setInputQuickAmount,
    setTempQuickAmount,
    amountUnitList,
    quickAmountList
  }
}

const calculateSingleBetBonus = ({
  amountUnit,
  multiple,
  allow_extra_pump,
  extra_pump_rate,
  odds,
  pump_rate
}) => {
  const formula = odd => {
    if (!allow_extra_pump) {
      return new Decimal(1)
        .minus(new Decimal(pump_rate))
        .times(new Decimal(odd))
        .times(new Decimal(amountUnit))
        .times(new Decimal(multiple))
        .toNumber()
    }
    return new Decimal(1)
      .minus(new Decimal(pump_rate))
      .minus(new Decimal(extra_pump_rate))
      .times(new Decimal(odd))
      .times(new Decimal(amountUnit))
      .times(new Decimal(multiple))
      .toNumber()
  }
  const oddsArr = odds?.split?.('|') || [0]
  const minSingleBetBonus = formula(Math.min(...oddsArr))
  const maxSingleBetBonus = formula(Math.max(...oddsArr))
  return {
    maxSingleBetBonus,
    minSingleBetBonus,
    format:
      oddsArr.length === 1
        ? toFixedDown(maxSingleBetBonus, 5, false)
        : [
            toFixedDown(minSingleBetBonus, 5, false),
            toFixedDown(maxSingleBetBonus, 5, false)
          ].join('-')
  }
}
const positionSortMap = { 万: 0, 千: 1, 百: 2, 十: 3, 个: 4 }
const useBetOperateState = ({
  publicState,
  betOptions,
  initBetList,
  setBetList,
  betPosition,
  setBetPosition,
  optionalDefaultValue,
  hasTractorHead,
  tractorHeadCount,
  tractorHead,
  setTractorHead,
  setBetDetailsList
}) => {
  const { playSound } = useSoundEffects()
  const [resetCounter, setResetCounter] = useState(0)
  const handleInitState = useCallback(() => {
    playSound('click')
    setBetList(initBetList)
    //setBetPosition(optionalDefaultValue)
    setTractorHead([])
    setBetDetailsList([])
    setResetCounter(r => r + 1)
  }, [initBetList, playSound, setBetList, setTractorHead, setBetDetailsList])
  const handleSectionAll = (sectionIndex, associatedRadioIndex = null) => {
    playSound('click')
    const newBetSection = betOptions?.[sectionIndex]?.list
    setBetList(origin =>
      origin.map((s, i) =>
        i === sectionIndex
          ? newBetSection
          : i === associatedRadioIndex
          ? s.filter(_ => !newBetSection?.includes(_))
          : s
      )
    )
  }
  const handleSectionClear = sectionIndex => {
    playSound('click')
    setBetList(origin => origin.map((s, i) => (i === sectionIndex ? [] : s)))
  }
  const handleSectionPair = (sectionIndex, associatedRadioIndex = null) => {
    playSound('click')
    const newBetSection = betOptions?.[sectionIndex]?.list?.filter(
      s => Number(s) % 2 === 0
    )
    setBetList(origin =>
      origin.map((s, i) =>
        i === sectionIndex
          ? newBetSection
          : i === associatedRadioIndex
          ? s.filter(_ => !newBetSection?.includes(_))
          : s
      )
    )
  }
  const handleSectionOdd = (sectionIndex, associatedRadioIndex = null) => {
    playSound('click')
    const newBetSection = betOptions?.[sectionIndex]?.list?.filter(
      s => Number(s) % 2 === 1
    )
    setBetList(origin =>
      origin.map((s, i) =>
        i === sectionIndex
          ? newBetSection
          : i === associatedRadioIndex
          ? s.filter(_ => !newBetSection?.includes(_))
          : s
      )
    )
  }
  const handleSectionBig = (sectionIndex, associatedRadioIndex = null) => {
    playSound('click')
    const arr = betOptions?.[sectionIndex]?.list || []
    const divide = Math.floor(arr.length / 2)
    const newBetSection = arr.filter((s, i) => i >= divide)

    setBetList(origin =>
      origin.map((s, i) =>
        i === sectionIndex
          ? newBetSection
          : i === associatedRadioIndex
          ? s.filter(_ => !newBetSection?.includes(_))
          : s
      )
    )
  }
  const handleSectionTiny = (sectionIndex, associatedRadioIndex = null) => {
    playSound('click')
    const arr = betOptions?.[sectionIndex]?.list || []
    const divide = Math.floor(arr.length / 2)
    const newBetSection = arr.filter((s, i) => i < divide)
    setBetList(origin =>
      origin.map((s, i) =>
        i === sectionIndex
          ? newBetSection
          : i === associatedRadioIndex
          ? s.filter(_ => !newBetSection?.includes(_))
          : s
      )
    )
  }
  const handleSelect = (sectionIndex, value, associatedRadioIndex = null) => {
    playSound('click')
    setBetList(origin => {
      const arr = [...origin[sectionIndex]]
      //开启拖头胆 第一个号码设置为拖头胆
      if (
        hasTractorHead &&
        arr.length < tractorHeadCount &&
        tractorHead.length < tractorHeadCount
      ) {
        setTractorHead(o => [...o, value])
      }

      let newBetSection = arr.includes(value)
        ? arr.filter(s => s !== value)
        : [...arr, value].sort((a, b) => a - b)

      //移除拖头胆的话 清空所有选项
      if (
        hasTractorHead &&
        tractorHead.length &&
        tractorHead.includes(value) &&
        arr.length &&
        arr.includes(value)
      ) {
        setTractorHead([])
        return origin.map((s, i) => []) //origin.map((s, i) => i === sectionIndex? [] : s)
      }

      return origin.map((s, i) =>
        i === sectionIndex
          ? newBetSection
          : i === associatedRadioIndex
          ? s.filter(_ => _ !== value)
          : s
      )
    })
  }
  const handleSingleSelect = (sectionIndex, value) => {
    playSound('click')
    setBetList(origin => {
      const newBetSection = [value]
      return origin.map((s, i) => (i === sectionIndex ? newBetSection : s))
    })
  }
  //单式玩法类型的输入框校验
  const formatInputBet = ({
    value,
    singleBetLength,
    isRepeatNumber,
    isOrder,
    isAAB,
    isABC,
    numRule
  }) => {
    if (!value) return []

    // Helper function to validate a single bet
    const isValidBet = bet => {
      const trimmed = bet.trim()
      if (!trimmed) return false

      // Validate length
      if (singleBetLength && trimmed.length !== singleBetLength) return false

      if (!numRule.test(trimmed)) return false

      // Count unique characters
      const uniqueChars = new Set(trimmed).size

      // Validation rules
      if (!isRepeatNumber && uniqueChars === 1) return false // No repeated numbers
      if (isAAB && uniqueChars !== 2) return false // AAB: Exactly 2 unique characters
      if (isABC && uniqueChars !== 3) return false // ABC: Exactly 3 unique characters

      return true
    }

    // Process and filter bets
    const bets = value?.split(' ').filter(isValidBet)

    // Remove duplicates and handle leopard condition
    const uniqueBets = Array.from(new Set(bets))
    let allAreLeopard = true
    for (let i = 0; i < uniqueBets.length; i++) {
      if (!isLeopard(uniqueBets[i])) {
        allAreLeopard = false
        break
      }
    }
    if (allAreLeopard) {
      return []
    }

    // Apply ordering logic if needed
    return isOrder ? uniqueWithOrder(uniqueBets) : uniqueBets
  }
  const handleInputChange = params => {
    const {
      value,
      singleBetLength,
      isRepeatNumber,
      isOrder,
      isAAB,
      isABC,
      sectionIndex,
      numRule
    } = params

    const newBetSection = formatInputBet({
      value,
      singleBetLength,
      isRepeatNumber,
      isOrder,
      isAAB,
      isABC,
      numRule
    })
    setBetList(origin =>
      origin.map((s, i) => (i === sectionIndex ? newBetSection : s))
    )
  }
  //双位号码单式玩法类型的输入框校验
  const formatElevenInputBet = ({
    value,
    singleBetLength,
    isRepeatNumber,
    isOrder,
    numRule
  }) => {
    if (!value) return []
    const isValidBet = bet => {
      const trimmed = bet.replace(/\s+/g, '')
      if (!trimmed) return false
      if (trimmed.length > 0 && trimmed.length % 2 !== 0) return false
      let chunkArr = trimmed.match(/.{1,2}/g) || []
      if (!chunkArr?.every(num => numRule.test(num))) return false
      if (singleBetLength && chunkArr.length !== singleBetLength) return false
      if (
        singleBetLength > 1 &&
        !isRepeatNumber &&
        new Set(chunkArr).size < singleBetLength
      )
        return false
      return true
    }
    const bets = value
      ?.split(',')
      .filter(isValidBet)
      .map(s => s?.replace(/\s+/g, ''))
    // .map(s =>
    //   (s?.replace(/\s+/g, '')?.match(/.{1,2}/g) || [])?.sort()?.join('')
    // )

    const uniqueBets = Array.from(new Set(bets))

    // let allAreLeopard = true
    // for (let i = 0; i < uniqueBets.length; i++) {
    //   if (!isLeopard(uniqueBets[i])) {
    //     allAreLeopard = false
    //     break
    //   }
    // }
    // if (allAreLeopard) {
    //   return []
    // }

    // Apply ordering logic if needed
    return isOrder ? uniqueWithOrderEleven(uniqueBets) : uniqueBets
  }
  const handleElevenInputChange = params => {
    const {
      numRule,
      value,
      singleBetLength,
      isRepeatNumber,
      isOrder,
      sectionIndex
    } = params

    const newBetSection = formatElevenInputBet({
      numRule,
      value,
      singleBetLength,
      isRepeatNumber,
      isOrder
    })
    setBetList(origin =>
      origin.map((s, i) => (i === sectionIndex ? newBetSection : s))
    )
  }
  const handleToggleBetPosition = value => {
    playSound('click')
    setBetPosition(origin => {
      const list = origin.includes(value)
        ? origin.filter(s => s !== value)
        : [...origin, value]
      return list.sort((a, b) => positionSortMap[a] - positionSortMap[b])
    })
  }

  const handleSelectGroup = (sectionIndex, groupValue = []) => {
    playSound('click')
    setBetList(origin => {
      return origin.map((s, i) => (i === sectionIndex ? groupValue : s))
    })
  }

  return {
    formatInputBet,
    handleInputChange,
    formatElevenInputBet,
    handleElevenInputChange,
    handleSingleSelect,
    handleSelect,
    handleSectionAll,
    handleSectionClear,
    handleSectionPair,
    handleSectionOdd,
    handleSectionBig,
    handleSectionTiny,
    handleInitState,
    resetCounter,
    handleToggleBetPosition,
    handleSelectGroup
  }
}

const multipleList = [2, 5, 10, 20, 50, 100]

const useBetSetState = ({ publicState }) => {
  const [amountUnit, setAmountUnit] = useState(
    window.localStorage.getItem('BET_AMOUNT_UNIT') || ''
  )
  // 小额快捷金额
  const [smallQuickAmount, setSmallQuickAmount] = useState(
    amountUnitList[0]?.value
  )
  const [multiple, setMultiple] = useState(
    window.localStorage.getItem('BET_MULTIPLE') || 1
  )
  useEffect(() => {
    window.localStorage.setItem('BET_MULTIPLE', multiple)
  }, [multiple])
  useEffect(() => {
    window.localStorage.setItem('BET_AMOUNT_UNIT', amountUnit)
  }, [amountUnit])
  return {
    amountUnit,
    multipleList,
    setAmountUnit,
    amountUnitList,
    multiple,
    setMultiple,
    smallQuickAmount,
    setSmallQuickAmount
  }
}

const useGamePrivateState = ({
  publicState,
  betOptions = [],
  isSumValue = false, //和值参数
  sumValuedelimiter = ',', // betList group item的单条 分隔符
  delimiter = ',', // betList group 分隔符
  isFilterEmptyGroup = false, //是否过滤空 group
  optionalDefaultValue = [], //任选玩法默认值
  optionalDefaultTeamNum = 0,
  hasTractorHead = false, //是否有胆码
  tractorHeadCount = 1 //胆码数量
}) => {
  const { playSound } = useSoundEffects()

  const { currency } = useSelector(state => state.wallet)
  const { isBetLotteryLoading } = useSelector(state => state.lottery)
  // 下注记录
  const { data: betLogsList } = useSelector(state => state.hash)
  const initBetList = betOptions.map(s => [])
  const [betList, setBetList] = useState(initBetList)
  const [betPosition, setBetPosition] = useState(optionalDefaultValue)
  const optionalTotalNum = useMemo(
    () => optionalTotal(betPosition.length, optionalDefaultTeamNum),
    [betPosition.length, optionalDefaultTeamNum]
  )

  const [tractorHead, setTractorHead] = useState([])
  const [betDetailsList, setBetDetailsList] = useState([])
  const bet_content = useMemo(
    () =>
      `${hasTractorHead ? `${tractorHead?.join(',')}|` : ''}${
        betPosition.length ? `${betPosition.join('')}|` : ''
      }${betList
        .filter(s => !isFilterEmptyGroup || s.length > 0)
        .map(s => {
          const _s = s.filter(o => {
            if (hasTractorHead && tractorHead?.includes(o)) {
              return false
            }
            return true
          })
          return isSumValue ? _s.join(sumValuedelimiter) : _s.join('')
        })
        .join(delimiter)}`,
    [
      isSumValue,
      betList,
      betPosition,
      delimiter,
      sumValuedelimiter,
      tractorHead,
      hasTractorHead,
      isFilterEmptyGroup
    ]
  )

  const betOperateState = useBetOperateState({
    publicState,
    betOptions,
    initBetList,
    setBetList,
    betPosition,
    setBetPosition,
    optionalDefaultValue,
    hasTractorHead,
    tractorHeadCount,
    tractorHead,
    setTractorHead,
    setBetDetailsList
  })
  const {
    game,
    data,
    setUpdateBetSlip,
    pump_rate,
    allow_extra_pump,
    extra_pump_rate
  } = publicState
  const { solo_bets } = game
  const { handleInitState } = betOperateState
  useEffect(() => {
    handleInitState()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [game.id])

  const betSetState = useBetSetState({ publicState })
  const { amountUnit, multiple, setAmountUnit } = betSetState

  const [betTotal, setBetTotal] = useState(0) //已选下注总注数

  //判断是否为单挑模式
  const isSolo = useMemo(
    () => Boolean(solo_bets) && betTotal <= solo_bets && betTotal > 0,
    [betTotal, solo_bets]
  )

  //单注下注金额
  const singleBetAmount = useMemo(
    () => new Decimal(Number(multiple)).times(Number(amountUnit)).toNumber(),
    [amountUnit, multiple]
  )

  //总投注金额
  const betAmountTotal = useMemo(
    () => new Decimal(singleBetAmount).times(betTotal).toNumber(),
    [singleBetAmount, betTotal]
  )

  //单注奖金
  const singleBetBonus = calculateSingleBetBonus({
    amountUnit: Number(amountUnit),
    multiple: Number(multiple),
    allow_extra_pump,
    odds: game.odds,
    extra_pump_rate,
    pump_rate
  })
  const paramBet = {
    rule_id: game.id,
    bet_content: bet_content,
    amount_unit: Number(amountUnit),
    bets_nums: betTotal,
    multiple: multiple,
    bet_amount: betAmountTotal,
    solo: isSolo,
    min_single_bet_bonus: singleBetBonus?.minSingleBetBonus,
    singleBetAmount
  }
  const params = {
    bet_contents: [paramBet],
    game_id: data?.game_id,
    currency: Number(currency),
    bet_multiple: []
  }
  const dispatch = useDispatch()
  const handleSubmit = async () => {
    if (isBetLotteryLoading) return
    if (!params?.bet_contents?.[0]?.bets_nums) {
      Toast.fail('请选择投注号码', 1)
      return
    }
    if(!params?.bet_contents?.[0]?.amount_unit){
      Toast.fail('请输入投注金额', 1)
      return
    }
    dispatch(betLottery(params))
      .then(res => {
        playSound('bet')
        Toast.success('下注成功', 3)
        betOperateState.handleInitState()
        setUpdateBetSlip(r => r + 1)
      })
      .catch(error => {
        error && Toast.fail(error.message, 2)
      })
  }

  const user = useSelector(state => state.user)
  const { account } = user
  const balance = useMemo(
    () => account?.[CURRENCY_BALANCE?.[currency]] || '0.00',
    [account, currency]
  )
  const handleQuickAmount = useCallback(
    o => {
      playSound('click')
      if (!betTotal) {
        Toast.fail(`投注数为${betTotal}`, 2)
        return
      }
      if (balance <= 0) {
        Toast.fail(`余额不足`, 2)
        return
      }
      setAmountUnit(
        new Decimal(Number(balance))
          .times(Number(o.value))
          .div(Number(betTotal))
          .div(Number(multiple))
          .toDecimalPlaces(3, Decimal.ROUND_DOWN)
          .toNumber()
      )
    },
    [playSound, betTotal, balance, multiple, setAmountUnit]
  )
  const completeAddOrder = useMemo(
    () =>
      paramBet.bet_amount >= data[`limitStart${CURRENCY_All_UNIT[currency]}`],
    [currency, data, paramBet.bet_amount]
  )

  return {
    completeAddOrder,
    paramBet: { ...paramBet, full_name: game.full_name },
    bet_content,
    betList,
    betPosition,
    optionalTotalNum,
    tractorHead,
    hasTractorHead,
    betDetailsList,
    setBetDetailsList,
    isSolo,
    betTotal,
    setBetTotal,
    betAmountTotal,
    singleBetBonus,
    singleBetAmount,
    handleSubmit,
    quickAmountList,
    handleQuickAmount,
    loading: isBetLotteryLoading,
    ...betOperateState,
    ...betSetState,
    setUpdateBetSlip,
    betLogsList
  }
}
export default useGamePrivateState
