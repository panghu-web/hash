import queryString from 'query-string'
import CONFIG from '../config'
import store from '../store'
import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import timezone from 'dayjs/plugin/timezone'
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore'
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter'

dayjs.extend(utc)
dayjs.extend(timezone)
dayjs.extend(isSameOrBefore)
dayjs.extend(isSameOrAfter)

/**
 * 随机整数
 * @param min
 * @param max
 * @returns {number}
 */
export const getRandomInt = (min, max) => {
  min = Math.ceil(min)
  max = Math.floor(max)
  return Math.floor(Math.random() * (max - min)) + min //The maximum is exclusive and the minimum is inclusive
}

// 小数点保留n位 砍掉第三位 不四舍五入
export function toFixedDown(num, decimalPlaces = 3, isRound = true) {
  if (isNaN(num)) {
    num = 0
  }
  const factor = Math.pow(10, decimalPlaces)
  let result = Math.trunc(num * factor + 0.00050000000001) / factor // 使用 Math.trunc 确保负数正确截断

  if (isRound) {
    // 检查是否有多余小数位
    const originalNum = num.toString()
    const hasExtraDecimals =
      originalNum.includes('.') &&
      originalNum.split('.')[1]?.length > decimalPlaces

    return hasExtraDecimals ? result.toString() + '.' : result.toString()
  } else {
    return result.toString()
  }
}

/**
 * 下载图片
 * @param data
 * @param filename
 */
export const downloadImage = (data, filename = '未知标题.png') => {
  const a = document.createElement('a')
  a.href = data
  a.download = filename
  document.body.appendChild(a)
  a.click()
}

const verifyBlockHashMap = {
  tron: 'https://tronscan.io/#/block/',
  bian: 'https://bscscan.com/block/',
  eth: 'https://etherscan.io/block/',
  tw: 'https://www.taiwanlottery.com/lotto/result/bingo_bingo',
  plsw: 'https://www.duoqu.online/games/history/Daily5',
  fcsd: 'https://www.cwl.gov.cn/ygkj/wqkjgg/fc3d/',
  fcplsd: 'https://www.duoqu.online/games/history/Daily3D'
}
export const verifyBlockHash = (block_num, game = {}) => {
  const _chain = game?.chain || 'tron'
  const _link = verifyBlockHashMap[_chain]
  block_num &&
    _link &&
    window._open(
      `${_link}${
        ['tw', 'plsw', 'fcsd', 'fcplsd'].includes(_chain) ? '' : block_num
      }`,
      '_blank'
    )
}

const abbreviationMap = {
  u: 0,
  t: 1,
  c: 3,
  cg: 3,
  ug: 0,
  'ug.b': 0,
  'c.b': 3,
  'cg.b': 3,
  'u.b': 0
}

export const formatExcItem = (item, type) =>
  type === 'balance'
    ? {
        ...item,
        initiate_direction: '兑换',
        redemption_type: '余额兑换',
        from_currency: item?.currency,
        to_currency: abbreviationMap[item?.type?.split('_to_')?.[1]],
        exchange_rate: toFixedDown(item?.extra?.ex_rate),
        from_amount: Math.abs(item?.amount),
        to_amount: Math.abs(item?.extra?.ex_amount),
        status: 1,
        redemption_time: item?.created,
        bill_no: item?.id
      }
    : {
        ...item,
        initiate_direction: '兑换',
        redemption_type: '转账兑换',
        from_currency: item?.currency,
        to_currency: item?.settled_currency,
        exchange_rate: toFixedDown(item?.rate),
        from_amount: Math.abs(item?.amount),
        to_amount: Math.abs(item?.settled_amount),
        status: item.status,
        redemption_time: item?.created,
        bill_no: item?.bill_no?.replace(/^(.{6}).+(.{6})$/, '$1......$2')
      }

export const setSearchParams = (key, value, removeField) => {
  const _obj = {
    ...queryString.parse(window.location.search),
    ...(key ? { [key]: value } : {})
  }
  if (removeField) delete _obj[removeField]
  return queryString.stringify(_obj)
}

//复制
export const copyTextToClipboard = message => {
  let input = document.createElement('input')
  input.value = message
  input.readOnly = true
  input.ontouchstart = function() {
    this.removeAttribute('readonly')
  }
  input.onfocus = function() {
    this.removeAttribute('readonly')
  }
  document.body.appendChild(input)
  input.select()
  input.setSelectionRange(0, input.value.length)
  document.execCommand('Copy')
  return document.body.removeChild(input)
}

export const makeFilters = ({ page, filters, limit }) =>
  queryString.stringify({
    filters: JSON.stringify(filters),
    page,
    limit
  })

/**
 * 解析传入的 URL，并返回其URL部分信息
 * @param {string} url 传入的 URL
 * @param {string} type 需返回URL信息(hash,host,hostname,href,origin,pathname,port,protocol)
 * @returns string
 */
export const getDomainFromUrl = (url, type = 'origin') => {
  try {
    const parsedUrl = new URL(url)
    return parsedUrl[type]
  } catch (error) {
    return null
  }
}

/**
 * 滚动到浏览器顶部
 */
export const scrollToTop = () => {
  let sTop = document.documentElement.scrollTop || document.body.scrollTop
  if (sTop > 0) {
    window.requestAnimationFrame(scrollToTop)
    window.scrollTo(0, sTop - sTop / 8)
  }
}

export const browser = {
  versions: (function() {
    const u = navigator.userAgent
    return {
      trident: u.indexOf('Trident') > -1, //IE内核
      presto: u.indexOf('Presto') > -1, //opera内核
      webKit: u.indexOf('AppleWebKit') > -1, //苹果、谷歌内核
      gecko: u.indexOf('Gecko') > -1 && u.indexOf('KHTML') === -1, //火狐内核
      mobile: !!u.match(/AppleWebKit.*Mobile.*/), //是否为移动终端
      ios: !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/), //ios终端
      android: u.indexOf('Android') > -1 || u.indexOf('Linux') > -1, //android终端或者uc浏览器
      iPhone: u.indexOf('iPhone') > -1, //是否为iPhone或者QQHD浏览器
      iPad: u.indexOf('iPad') > -1, //是否iPad
      webApp: u.indexOf('Safari') === -1, //是否web应该程序，没有头部与底部
      weixin: u.indexOf('MicroMessenger') > -1, //是否微信
      qq: u.match(/\sQQ/i) === ' qq', //是否QQ
      uc: u.indexOf('UCBrowser') > -1
    }
  })(),
  language: (navigator.browserLanguage || navigator.language).toLowerCase()
}

export function isWebClip() {
  return window.navigator.standalone === true
}

/**
 * 判断是否为iosapp
 */
export const isIosAPP = () => {
  return (
    CONFIG?.iosAppDomain?.includes(document.domain) ||
    CONFIG?.androidAppDomain?.includes(document.domain)
  )
}

export const hasMobile = () => {
  if (
    window.navigator.userAgent.match(
      /(phone|pad|pod|iPhone|iPod|ios|iPad|Android|Mobile|BlackBerry|IEMobile|MQQBrowser|JUC|Fennec|wOSBrowser|BrowserNG|WebOS|Symbian|Windows Phone)/i
    )
  ) {
    return true
  } else {
    return false
  }
}

/**
 * 判断是否为ios设备(Mac OS和IOS系统)
 */
export const isIosEquipment = () => {
  if (browser.versions.ios) return true
}

/**
 * 下载文件  传参：下载地址
 */
export const funDownload = (url, filename = '') => {
  let eleLink = document.createElement('a')
  eleLink.download = filename
  eleLink.style.display = 'none'
  // 字符内容转变成blob地址

  eleLink.href = url
  // 触发点击
  document.body.appendChild(eleLink)
  eleLink.click()
  // 然后移除
  document.body.removeChild(eleLink)
}

export const formatLotteryDesc = item => {
  const { note = '' } = item
  const noteList = note?.split(';')
  const lottery_numbers_str = noteList?.[0] || ''
  const lottery_numbers = lottery_numbers_str?.match(/\d+/g)?.join('') || ''
  const winning_note_number_str = noteList?.[2] || ''
  const winning_note_number =
    winning_note_number_str
      ?.split('(')?.[0]
      ?.match(/\d+/g)
      ?.join('') || ''
  return {
    ...item,
    noteList,
    lottery_numbers_str,
    lottery_numbers,
    winning_note_number_str,
    winning_note_number
  }
}

export const genGamingKey = game => `${game.name}`

export const detectionActivity = name => {
  const { discount } = store.getState()
  const { data } = discount
  return data.find(s => s.name === name) ? true : false
}

export const genGetImageByKeyAndLang = (
  imageMap = {},
  fallbackImageMap = {}
) => (key, lang) => {
  return imageMap?.[lang]?.[key] || fallbackImageMap[key]
}

export const renderResultHighlight = (
  text,
  value = '',
  highlightColor = '#ff3636',
  color = '#4080ff',
  fontWeight = 'bold'
) => {
  const texts = text?.split('') || []
  return texts
    .map(t => {
      return `<span style="color: ${
        value.includes(t) ? highlightColor : color
      };font-weight:${fontWeight};">${t}</span>`
    })
    .join('')
}

export const renderNumberHighlight = (
  text,
  highlightColor,
  color,
  fontWeight = 'bold'
) => {
  const texts = text?.split('')
  return texts
    .map(t => {
      return `<span style="color: ${
        /[0-9]/gi.test(t) ? highlightColor : color
      };font-weight:${fontWeight};">${t}</span>`
    })
    .join('')
}
export const renderAlphanumericHighlight = (text, highlightColor, color) => {
  const texts = text?.split('')
  return texts
    .map(t => {
      return `<span style="color: ${
        /[(0-9)(A-z)]/gi.test(t) ? highlightColor : color
      };font-weight:bold;">${t}</span>`
    })
    .join('')
}
export const renderLastNumberHighlight = (
  text,
  highlightColor,
  color,
  fontWeight = 'bold'
) => {
  const texts = text?.split('') || []
  let flag = true
  return texts
    .reverse()
    .map(t => {
      const isNumber = /[0-9]/gi.test(t)
      const renderColor = isNumber && flag ? highlightColor : color
      if (isNumber) {
        flag = false
      }
      return `<span style="color: ${renderColor};font-weight:${fontWeight};">${t}</span>`
    })
    .reverse()
    .join('')
}
export const renderLastNumberCountHighlight = (
  text,
  count = 1,
  highlightColor,
  color,
  fontWeight = 'bold'
) => {
  const texts = text?.split('') || []
  let i = 0
  return texts
    .reverse()
    .map(t => {
      const isNumber = /[0-9]/gi.test(t)
      const renderColor = isNumber && i < count ? highlightColor : color
      if (isNumber) {
        i++
      }
      return `<span style="color: ${renderColor};font-weight:${fontWeight};">${t}</span>`
    })
    .reverse()
    .join('')
}

export const renderHashValueHighlight = (text, centerIndex) => {
  const texts = text?.split('')
  let initCount = 0
  return texts
    .map(t => {
      return `<span style="color: ${(function() {
        if (/[0-9]/gi.test(t)) {
          const color =
            initCount < centerIndex
              ? '#D97500'
              : initCount > centerIndex
              ? '#4080FF'
              : initCount === centerIndex
              ? '#3BA129'
              : '#D9001B'
          initCount++
          return color
        } else {
          return '#7f7f7f'
        }
      })()};font-weight:bold;">${t}</span>`
    })
    .join('')
}
export const replace0 = num => (num === 0 ? 10 : num)
export const replace10point = num => (/^[(A-z)]{1}$/.test(num) ? 10 : num)
export const formatReslut = point => {
  if (null === point) {
    return '没牛'
  } else if (0 === point) {
    return '牛牛'
  } else {
    return `牛${point}`
  }
}
export const formatResult = o => {
  let text = o.trend || o.result?.winner
  if (text) {
    return text
  }
  switch (o.game_name) {
    case '单玩法':
      text = o.status === 2 ? '单' : '双'
      break
    case '双玩法':
      text = o.status === 2 ? '双' : '单'
      break
    case '牛牛玩法':
      text = o.status === 2 ? '闲' : o.status === 4 ? '庄' : '和'
      break
    case '幸运哈希':
      text = o.status === 2 ? '赢' : '输'
      break
    case '幸运庄闲':
      text = o.result?.result
      break
    case '幸运单双':
      text = o.result?.result
      break
    case '尾数单双':
      text = o.result?.result
      break
    case '一分彩大小':
      text = o.result?.result
      break
    case '一分彩尾数单双':
      text = o.result?.result
      break
    case '三分彩尾数单双':
      text = o.result?.result
      break
    case '五分彩尾数单双':
      text = o.result?.result
      break
    default:
      text = '错'
      break
  }
  return text
}
const defaultTotal = game_name => {
  let obj = {}
  switch (game_name) {
    case '单玩法':
      obj = {
        单: 0,
        双: 0
      }
      break
    case '双玩法':
      obj = {
        单: 0,
        双: 0
      }
      break
    case '牛牛玩法':
      obj = {
        庄: 0,
        和: 0,
        闲: 0
      }
      break
    case '五张牛牛':
      obj = {
        庄: 0,
        和: 0,
        闲: 0
      }
      break
    case '幸运哈希':
      obj = {
        赢: 0,
        输: 0
      }
      break
    case '幸运庄闲':
      obj = {
        庄: 0,
        和: 0,
        闲: 0
      }
      break
    case '幸运单双':
      obj = {
        单: 0,
        双: 0
      }
      break
    case '尾数单双':
      obj = {
        单: 0,
        双: 0
      }
      break
    case '尾数大小':
      obj = {
        大: 0,
        小: 0
      }
      break
    case '一分彩大小':
      obj = {
        大: 0,
        和: 0,
        小: 0
      }
      break
    case '一分彩尾数单双':
      obj = {
        单: 0,
        双: 0
      }
      break
    case '三分彩尾数单双':
      obj = {
        单: 0,
        双: 0
      }
      break
    case '五分彩尾数单双':
      obj = {
        单: 0,
        双: 0
      }
      break
    case '龙虎':
      obj = {
        龙: 0,
        虎: 0,
        和: 0
      }
      break
    case '大小':
      obj = {
        大: 0,
        小: 0
      }
      break
    case '单双':
      obj = {
        单: 0,
        双: 0
      }
      break
    // 融合游戏
    case '6秒哈希':
    case '9秒哈希':
    case '15秒哈希':
    case '30秒哈希':
      obj = {
        单: 0,
        双: 0,
        大: 0,
        小: 0
      }
      break

    default:
      break
  }
  return obj
}
export const getLotteryTrendData = (data, game_name) => {
  const arr = data.filter(s => s.trend !== null) || []
  arr.reverse()
  let newArr = []
  let tempArr = []
  let total = defaultTotal(game_name)
  arr.forEach((item, index) => {
    let obj = { ...item }
    total[obj.trend]++
    obj.showText = formatResult(obj)
    if (obj.trend === arr[index - 1]?.trend && tempArr.length < 5) {
      tempArr.push(obj)
      if (index === arr.length - 1) {
        newArr.push(tempArr)
      }
    } else {
      if (tempArr.length > 0) {
        newArr.push(tempArr)
      }
      tempArr = [obj]
      if (index === arr.length - 1) {
        newArr.push(tempArr)
      }
    }
  })
  return [newArr, total]
}
export const getBlockLotteryTrendData = (data, game_name, trendField) => {
  const arr = data?.map(s => s[trendField]) || []
  arr.reverse()
  let newArr = []
  let tempArr = []
  let total = defaultTotal(game_name)
  arr.forEach((item, index) => {
    total[item]++
    if (item === arr[index - 1] && tempArr.length < 5) {
      tempArr.push(item)
      if (index === arr.length - 1) {
        newArr.push(tempArr)
      }
    } else {
      if (tempArr.length > 0) {
        newArr.push(tempArr)
      }
      tempArr = [item]
      if (index === arr.length - 1) {
        newArr.push(tempArr)
      }
    }
  })
  return [newArr, total]
}

const formatTrendDragonTiger = (data, game, trendField = 'last5_num') => {
  const { num_code } = game
  const num_code_list = num_code?.split(',') || []
  return data?.map(s => {
    const sNumCodeList = s?.[trendField]?.includes(',')
      ? s?.[trendField]?.split(',')
      : s?.[trendField]?.split('')
    const fir = Number(sNumCodeList?.[num_code_list?.[0]])
    const last = Number(sNumCodeList?.[num_code_list?.[1]])
    return {
      ...s,
      trend:
        fir > last ? '龙' : fir < last ? '虎' : fir === last ? '和' : num_code
    }
  })
}

const formatTrendBigSmall = (data, game, trendField = 'last5_num') => {
  const { num_code } = game
  const num_code_list = num_code?.split(',') || []
  return data?.map(s => {
    const sNumCodeList = s?.[trendField]?.includes(',')
      ? s?.[trendField]?.split(',')
      : s?.[trendField]?.split('')
    const num = Number(sNumCodeList?.[num_code_list?.[0]])
    return {
      ...s,
      trend: num > 5 ? '大' : '小'
    }
  })
}

const formatTrendOddEven = (data, game, trendField = 'last5_num') => {
  const { num_code } = game
  const num_code_list = num_code?.split(',') || []
  return data?.map(s => {
    const sNumCodeList = s?.[trendField]?.includes(',')
      ? s?.[trendField]?.split(',')
      : s?.[trendField]?.split('')
    const num = Number(sNumCodeList?.[num_code_list?.[0]])
    return {
      ...s,
      trend: num % 2 === 0 ? '双' : '单'
    }
  })
}

export const formatTrendValueMap = {
  龙虎: formatTrendDragonTiger,
  大小: formatTrendBigSmall,
  单双: formatTrendOddEven
}

export const splitLastBlockForNum = (block_hash, count) => {
  return block_hash
    ?.split('')
    ?.reverse()
    ?.reduce(
      (pre, cur) => {
        if (pre.count >= count) return pre
        return {
          count: !isNaN(Number(cur)) ? pre.count + 1 : pre.count,
          str: cur + pre.str
        }
      },
      { count: 0, str: '' }
    )?.str
}

export const gameResultblockhash = row => {
  if (row) {
    const { game_name, block_hash, result } = row
    if (game_name === '牛牛玩法') {
      return splitLastBlockForNum(block_hash, 9)
    } else if (game_name === '五张牛牛') {
      return block_hash?.slice(-9)
    } else if (game_name === '幸运单双') {
      const str = splitLastBlockForNum(block_hash, 3)
      return str?.length >= 4 ? str : block_hash?.slice(-6)
    } else if (
      game_name === '尾数单双' ||
      game_name === '一分彩尾数单双' ||
      game_name === '三分彩尾数单双' ||
      game_name === '五分彩尾数单双'
    ) {
      const str = splitLastBlockForNum(block_hash, 1)
      return str?.length >= 6 ? str : block_hash?.slice(-6)
    } else if (game_name === '幸运庄闲') {
      return splitLastBlockForNum(block_hash, 5)
    } else {
      return result?.last_block || block_hash?.slice(-6)
    }
  }
  return ''
}
export const getBullPoints = point => {
  if (null === point) {
    return '没牛'
  } else if (0 === point) {
    return '牛牛'
  } else {
    return `牛${point}`
  }
}

//三码(0-9)和值0-27每个和值的注数计算
export const sumValueCombination = sumValue => {
  let rawArray = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
  let firstNum
  let secondNum
  let tenDigitArray
  let singleDigitArray
  let total = 0
  rawArray.forEach(raw => {
    firstNum = raw
    tenDigitArray = rawArray.filter(
      rawAFitem => sumValue - firstNum >= rawAFitem
    )
    tenDigitArray.forEach(item => {
      secondNum = item
      singleDigitArray = tenDigitArray.filter(
        s => sumValue - firstNum - secondNum === s
      )
      total += singleDigitArray.length
    })
  })
  return total
}

export const comb = (n, k) => {
  if (n < k) return 0
  let numerator = 1,
    denominator = 1
  for (let i = 0; i < k; i++) {
    numerator *= n - i
    denominator *= i + 1
  }
  return numerator / denominator
}

export const allCharsEqual = str => new Set(str).size === 1

export const isLeopard = str => new Set(str).size === 1

export const uniqueWithOrder = arr => {
  const seen = new Set()
  return arr.filter(bet => {
    const sortedBet = bet
      .split('')
      .sort()
      .join('')
    if (seen.has(sortedBet)) return false
    seen.add(sortedBet)
    return true
  })
}

export const uniqueWithOrderEleven = arr => {
  const seen = new Set()
  return arr.filter(bet => {
    const sortedBet =
      bet
        ?.match(/.{1,2}/g)
        ?.sort()
        .join('') || ''
    if (seen.has(sortedBet)) return false
    seen.add(sortedBet)
    return true
  })
}

export const getNumCodeList = ({
  trendField,
  block,
  game,
  defaultFameNumCode = [0, 1, 2, 3, 4]
}) => {
  const preNumList =
    (block?.[trendField]?.includes(',')
      ? block?.[trendField]?.split(',')
      : block?.[trendField]?.split('')) || []
  const gameNumCode =
    window.location.pathname === '/hashLottery'
      ? game?.num_code?.split(',')?.map(s => Number(s)) || defaultFameNumCode
      : defaultFameNumCode
  return preNumList.map((s, i) => ({
    value: s,
    active: gameNumCode.includes(i)
  }))
}

const optionalNoteTable = {
  2: {
    2: 1,
    3: 3,
    4: 6,
    5: 10
  },
  3: {
    3: 1,
    4: 4,
    5: 10
  },
  4: {
    4: 1,
    5: 5
  }
}
export const optionalTotal = (local_num, team_num) =>
  optionalNoteTable[team_num]?.[local_num] || 0

export const countPermutations = (selections, index = 0, used = new Set()) => {
  if (index === selections.length) return 1 // 递归到底，每找到一个组合就返回 1
  let count = 0
  for (let num of selections[index]) {
    if (!used.has(num)) {
      used.add(num)
      count += countPermutations(selections, index + 1, used)
      used.delete(num)
    }
  }
  return count
}

export function calculateSameAndDifferentCount(arr1, arr2) {
  // 将数组转换为 Set 去重
  const set1 = new Set(arr1)
  const set2 = new Set(arr2)

  // 计算重复的元素（交集）
  const sameElements = [...set1].filter(item => set2.has(item))
  const sameCount = sameElements.length

  // 计算 arr1 中有，arr2 中没有的元素（差集）
  const differentInArr1 = [...set1].filter(item => !set2.has(item))
  const differentInArr1Count = differentInArr1.length

  return {
    sameCount,
    differentInArr1Count
  }
}
/**
 * 数字小数点处理
 * @param {number} value 需处理的值
 * @param {*} toW 是否换成万
 * @returns
 */
export const numberFiexd = (value, toW, unit = '') => {
  if (value === '' || value === undefined || value === null) {
    return ''
  }
  if (typeof text === 'string') {
    value = Number(value)
  }
  let regexp = /(?:\.0*|(\.\d+?)0+)$/
  if (toW) {
    return unit
      ? `${(value / 10000).toFixed(2).replace(regexp, '$1')}${unit}`
      : (value / 10000).toFixed(2).replace(regexp, '$1')
  } else {
    return value.toFixed(2).replace(regexp, '$1')
  }
}

// 谷歌验证器下载ios和安卓
export const installGoogleAuthenticator = () => {
  const isIos = isIosEquipment()

  if (isIos) {
    window._open(
      'https://apps.apple.com/cn/app/google-authenticator/id388497605',
      '_blank'
    )
  } else {
    window._open(
      'https://play.google.com/store/apps/details?id=com.google.android.apps.authenticator2',
      '_blank'
    )
  }
}

export const maskString = str => {
  if (str.length <= 4) return str // 如果字符串长度不足4，则不做修改
  return str.slice(0, 2) + '****************' + str.slice(-2) // 显示前两位和后两位，其余用**代替
}

export const geneRateArray = (start, end) => {
  const result = []
  for (let i = start; i <= end; i += 2) {
    result.push(i)
  }
  return result
}
export const geneRateConfig = maxProportion => {
  if (maxProportion <= 0 || !maxProportion) return []
  const result = []
  const step = 0.001
  const upperLimit = Math.min(0.02, maxProportion)
  for (let value = step; value <= upperLimit + 1e-10; value += step) {
    result.push(Number(value.toFixed(3)))
  }
  return result
}

export const analyzeTwoNumbers = (num1, num2) => {
  const numbers = [num1, num2]
  const sum = num1 + num2
  return {
    sum,
    span: Math.abs(num1 - num2),
    isPair: num1 === num2,
    isDragonTiger: num1 > num2 ? '龙' : num1 < num2 ? '虎' : '和',
    pk10Size: numbers.map(s => (s > 5 ? '大' : '小')).join(''),
    pk10OddAndEven: numbers.map(s => (s % 2 === 0 ? '双' : '单')).join(''),
    pk10SumSize: sum > 10 ? '大' : '小',
    pk10SumOddAndEven: sum % 2 === 0 ? '双' : '单'
  }
}

export const analyzeThreeNumbers = (num1, num2, num3) => {
  const numbers = [num1, num2, num3]
  const sortedNumbers = [...numbers].sort((a, b) => a - b) // 排序
  const uniqueNumbers = new Set(numbers).size
  const counts = {}
  numbers.forEach(num => {
    counts[num] = (counts[num] || 0) + 1
  })
  const results = {}
  results.sum = num1 + num2 + num3 // 和值
  results.span = Math.max(...numbers) - Math.min(...numbers) // 跨度
  results.isPair = uniqueNumbers === 2 && Object.values(counts).includes(2) // 对子
  results.isTriplet = uniqueNumbers === 1 // 豹子
  results.isStraight =
    sortedNumbers[2] - sortedNumbers[1] === 1 &&
    sortedNumbers[1] - sortedNumbers[0] === 1 // 顺子
  results.isHalfStraight =
    sortedNumbers[1] - sortedNumbers[0] === 1 ||
    sortedNumbers[2] - sortedNumbers[1] === 1 // 半顺
  results.isGroupThree =
    uniqueNumbers === 2 && Object.values(counts).includes(2) // 组三
  results.isGroupSix = uniqueNumbers === 3 && !results.isStraight // 组六
  results.isMixedSix =
    uniqueNumbers === 3 && !results.isStraight && !results.isHalfStraight // 杂六
  results.pk10Size = numbers.map(s => (s > 5 ? '大' : '小')).join('')
  results.pk10OddAndEven = numbers
    .map(s => (s % 2 === 0 ? '双' : '单'))
    .join('')
  results.pk10SumSize = results.sum > 15 ? '大' : '小'
  results.pk10SumOddAndEven = results.sum % 2 === 0 ? '双' : '单'
  return results
}

export const analyzeFourNumbers = (num1, num2, num3, num4) => {
  const numbers = [num1, num2, num3, num4]
  // 统计每个号码的出现次数
  const countMap = numbers.reduce((map, num) => {
    map[num] = (map[num] || 0) + 1
    return map
  }, {})
  // 获取各个号码的出现次数数组
  const counts = Object.values(countMap).sort((a, b) => b - a)
  // 判断组选类型
  if (counts.length === 4) {
    return { groupSelection: '组选24' } // 全部号码不同
  }
  if (counts.length === 3 && counts.includes(2)) {
    return { groupSelection: '组选12' } // 两个号码相同，其余两个不同
  }
  if (counts.length === 2 && counts.includes(2)) {
    return { groupSelection: '组选6' } // 两组号码各自相同
  }
  if (counts.length === 2 && counts.includes(3)) {
    return { groupSelection: '组选4' } // 三个号码相同，另一个不同
  }

  return '' // 不符合任何组选类型
}

export const analyzeFiveNumbers = (num1, num2, num3, num4, num5) => {
  const numbers = [num1, num2, num3, num4, num5]
  const countMap = {}
  numbers.forEach(num => {
    countMap[num] = (countMap[num] || 0) + 1
  })
  const counts = Object.values(countMap).sort((a, b) => b - a)
  if (counts.length === 5) {
    return { groupSelection: '组选120' }
  }
  if (counts.length === 4 && counts.includes(2)) {
    return { groupSelection: '组选60' }
  }
  if (counts.length === 3 && counts.includes(2) && counts.includes(2)) {
    return { groupSelection: '组选30' }
  }
  if (counts.length === 3 && counts.includes(3)) {
    return { groupSelection: '组选20' }
  }
  if (counts.length === 2 && counts.includes(3) && counts.includes(2)) {
    return { groupSelection: '组选10' }
  }
  if (counts.length === 2 && counts.includes(4)) {
    return { groupSelection: '组选5' }
  }
  return { groupSelection: '' }
}

export const groupArray = (data, type) => {
  const result = data.reduce((acc, curr) => {
    const found = acc.find(item => item[type] === curr[type])
    if (found) {
      found.items.push(curr)
    } else {
      acc.push({
        ...curr,
        items: [curr]
      })
    }
    return acc
  }, [])
  return result
}

export const dealGrants = (count = 0, grants = 0) => {
  if (grants > 0) {
    const grantsCount = count * (grants / 100)
    const total = (Number(count) + Number(grantsCount)).toFixed(2)
    return total
  } else {
    return count
  }
}

export const formatName = name => {
  if (!name) return ''
  if (name.length === 2) {
    return name[0] + '*'
  }
  if (name.length > 2) {
    return name[0] + '*'.repeat(name.length - 2) + name[name.length - 1]
  }
  return name // 只有 1 位时直接返回
}

export const formatAccount = account => {
  if (!account) return ''
  if (account.length <= 2) return '**'
  if (account.length <= 4 && account.length > 2)
    return account.slice(0, 2) + '**'
  return account.slice(0, 2) + '***' + account.slice(-2)
}

export const hasEmptyProperty = obj =>
  Object.values(obj).some(
    value => value === null || value === undefined || value === ''
  )
export const createRateArray = (start, end, step) => {
  const dArr = Array.from(
    { length: Math.ceil((((end * 1000) | 0) / 1000 - start) / step) + 1 },
    (_, i) => (start + i * step).toFixed(3)
  )
  if (end < 0.0195) return dArr
  return [...dArr, '0.0195'].sort((a, b) => Number(a) - Number(b))
}

export const isNullConvetZero = value => {
  return value === null ? 0 : value
}

export const isNoZeroOrNull = value => value !== 0 && value !== null

export const maskAccount = account => {
  if (typeof account !== 'string') {
    return '' // 如果输入不是字符串，返回空字符串
  }
  const len = account.length
  if (len < 5) {
    return account // 如果长度小于5，直接返回，不做遮掩
  }
  return account.slice(0, 2) + '***' + account.slice(-3)
}

// 解析base64 不会出现中文乱码
export const getDecode = str => {
  return decodeURIComponent(
    atob(str)
      .split('')
      .map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)
      })
      .join('')
  )
}

// 判断字符串是否包含HTML标签
export const containsHTMLTags = str => {
  const htmlRegex = /<[a-z][\s\S]*>/i
  return htmlRegex.test(str)
}

// 判断是否是移动端
export const isMobile = () => {
  return /Mobi|Android|iPhone|iPad|iPod|Windows Phone/i.test(
    navigator.userAgent
  )
}

export const includesAny = (arr, values) => values.some(v => arr.includes(v))
/**
 * 获取指定日期是当年的第几周
 */
const getWeekNumber = date => {
  const targetDate = dayjs(date)
    .tz('Asia/Shanghai')
    .startOf('day')
  const startOfYear = targetDate.startOf('year')
  const firstMonday = startOfYear.add(8 - startOfYear.day(), 'day')

  if (targetDate.isBefore(firstMonday)) {
    return 1
  }

  const diffDays = targetDate.diff(firstMonday, 'day')
  return Math.floor(diffDays / 7) + 2
}

export const calculateWeeks = (
  today = dayjs()
    .tz('Asia/Shanghai')
    .startOf('day')
) => {
  const weeks = []

  // 周一
  const dayOfWeek = today.day()
  const daysToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek
  const thisWeekMonday = today.add(daysToMonday, 'day').startOf('day')

  // 上一周
  const lastWeekStart = thisWeekMonday.subtract(7, 'day')
  const lastWeekEnd = lastWeekStart.add(6, 'day')
  weeks.push({
    weekIndex: 0,
    weekNumber: getWeekNumber(lastWeekStart),
    isCurrentWeek: false,
    startDate: formatDate(lastWeekStart),
    endDate: formatDate(lastWeekEnd),
    status: '已结束'
  })

  // 添加本周和未来8周
  for (let i = 0; i < 7; i++) {
    const start = thisWeekMonday.add(i * 7, 'day')
    const end = start.add(6, 'day')

    weeks.push({
      weekIndex: i + 1,
      weekNumber: getWeekNumber(start),
      isCurrentWeek: today.unix() >= start.unix() && today.unix() <= end.unix(),
      startDate: formatDate(start),
      endDate: formatDate(end),
      status: start.isAfter(today)
        ? '未开启'
        : end.isBefore(today)
        ? '已结束'
        : '进行中'
    })
  }

  return {
    currentWeek: getWeekNumber(today),
    currentYear: today.year(),
    weeks
  }
}

// MM/DD 格式
const formatDate = d => d.format('MM/DD')

// 判断当前内容是否纯数字
export const isPureNumber = str => {
  return /^[0-9]+$/.test(str)
}

// 生成一个数字后补0的方法 兼容小数
export const addZero = (num, decimalPlaces = 2) => {
  if (num === null || num === undefined || num === '') {
    return '0.00'
  }

  const number = parseFloat(num)
  if (isNaN(number)) {
    return '0.00'
  }

  return number.toFixed(decimalPlaces)
}
export const formatArea = (country, province, city) => {
  const parts = [country]
  if (province && province !== city) {
    parts.push(province)
  }
  if (city) {
    parts.push(city)
  }
  return parts.filter(Boolean).join(' ') || '未知'
}

// 给过长的字符串添加省略号
export const addEllipsis = (str, maxLength = 15) => {
  if (!str || typeof str !== 'string') return ''
  if (str.length <= maxLength) return str
  return str.slice(0, maxLength) + '...'
}

export const truncateToDecimalsStr = num => {
  const truncated = Math.trunc(num * 1000) / 1000
  return truncated.toFixed(3)
}

/**
 * 过滤掉同 order_no 组中类型为指定排除类型的记录（如果组内还有其他类型）
 * @param {Array} data 原始数据数组
 * @param {Array<string>} excludeTypes 要过滤的 type 列表
 * @returns {Array} 过滤后的数据，顺序保持不变
 */
export const filterByOrderNoAndType = (
  data = [],
  excludeTypes = ['ug_to_c.b', 'cg_to_u.b', 'u_to_cg.b', 'c_to_ug.b']
) => {
  if (data?.length === 0) return data || []
  const excludeSet = new Set(excludeTypes)

  // 构建 order_no 到 type 列表的映射
  const orderNoTypeMap = {}
  for (const item of data) {
    const key = item.order_no
    if (!orderNoTypeMap[key]) {
      orderNoTypeMap[key] = []
    }
    orderNoTypeMap[key].push(item.type)
  }

  // 过滤数据，保持顺序
  return data.filter(item => {
    const typesInGroup = orderNoTypeMap[item.order_no] || []
    const hasNonExcludedType = typesInGroup.some(type => !excludeSet.has(type))
    // 如果当前是排除类型，且组内有其他非排除类型，则过滤掉
    return !(excludeSet.has(item.type) && hasNonExcludedType)
  })
}

/**
 * 判断当前运行环境类型
 * @returns {string} 'android' | 'ios' | 'browser'
 */
// 判断当前运行环境类型
export const getAppEnvironment = () => {
  // Android 包环境
  if (
    (window?.AndroidWebView && window?.AndroidWebView?.postMessage) ||
    (window?.android && typeof window?.android?.postMessage === 'function') ||
    (isIosAPP() && browser?.versions?.android)
  ) {
    return 'android'
  }
  // iOS 包环境
  if (
    window?.webkit?.messageHandlers?.TzSar?.postMessage ||
    (isWebClip() && browser?.versions?.ios) ||
    (isIosAPP() && browser?.versions?.ios)
  ) {
    return 'ios'
  }
  // 浏览器环境
  return 'browser'
}

export function hexToHSL(hex) {
  hex = hex.replace(/^#/, '')

  let r = parseInt(hex.substring(0, 2), 16) / 255
  let g = parseInt(hex.substring(2, 4), 16) / 255
  let b = parseInt(hex.substring(4, 6), 16) / 255

  const max = Math.max(r, g, b),
    min = Math.min(r, g, b)
  let h,
    s,
    l = (max + min) / 2

  if (max === min) {
    h = s = 0 // gray
  } else {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)

    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0)
        break
      case g:
        h = (b - r) / d + 2
        break
      case b:
        h = (r - g) / d + 4
        break
      default:
        break
    }

    h /= 6
  }

  return { h: h * 360, s: s * 100, l: l * 100 }
}

function hslToHex(h, s, l) {
  s /= 100
  l /= 100

  const c = (1 - Math.abs(2 * l - 1)) * s
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = l - c / 2

  let r = 0,
    g = 0,
    b = 0
  if (0 <= h && h < 60) {
    r = c
    g = x
    b = 0
  } else if (60 <= h && h < 120) {
    r = x
    g = c
    b = 0
  } else if (120 <= h && h < 180) {
    r = 0
    g = c
    b = x
  } else if (180 <= h && h < 240) {
    r = 0
    g = x
    b = c
  } else if (240 <= h && h < 300) {
    r = x
    g = 0
    b = c
  } else if (300 <= h && h < 360) {
    r = c
    g = 0
    b = x
  }

  r = Math.round((r + m) * 255)
  g = Math.round((g + m) * 255)
  b = Math.round((b + m) * 255)

  return '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('')
}
// 颜色转换
export function getBackgroundFromColor(color) {
  let { h, s, l } = hexToHSL(color || '#fff')
  // 降低饱和度, 提高亮度 生成柔和背景
  s = Math.max(20, s * 0.8)
  l = Math.min(95, l + 40)
  return hslToHex(h, s, l)
}

// 处理 数据默认值 防止接口传递null判断为true
export const handleEmpty = (value, defaultValue = 0) => {
  if (value === undefined || value === null || value === '') {
    return defaultValue
  }

  // 只在数字或字符串需要判断 NaN
  if (typeof value === 'number' || typeof value === 'string') {
    if (isNaN(Number(value))) {
      return defaultValue
    }
  }

  return value
}
export const isInAppWebView = () => {
  const userAgent = navigator.userAgent.toLowerCase()

  // 1. 检测 iOS WebView 或 Web Clip
  const isIosEnv =
    /(iphone|ipod|ipad).*applewebkit(?!.*safari)/i.test(userAgent) || // iOS WebView
    window.navigator.standalone || // iOS Web Clip
    window.matchMedia('(display-mode: standalone)').matches

  // 2. 检测 Android WebView
  const isAndroidEnv =
    (userAgent.includes('android') && userAgent.includes('wv')) || // 标准 WebView
    (userAgent.includes('android') && !userAgent.includes('chrome')) || // 非 Chrome 浏览器
    window.JSBridge !== undefined // Android JSBridge 存在

  return isIosEnv || isAndroidEnv || window.__NATIVE_APP__
}

/**
 * 从 hashGameMap 提取所有游戏名称（包括子游戏）
 * @param {Object} hashGameMap - 游戏配置映射对象
 * @returns {Array<string>} - 所有游戏名称数组（包括父游戏和子游戏的 game_name）
 *
 * @example
 * const gameNames = getAllGameNames(hashGameMap)
 * // 返回: ["幸运单双", "尾数单双", "6秒哈希", "6秒尾数单双", "6秒尾数大小", ...]
 */
export const getAllGameNames = (hashGameMap = {}) => {
  const gameNames = []

  Object.values(hashGameMap).forEach(game => {
    // 添加父游戏名称
    if (game.game_name) {
      gameNames.push(game.game_name)
    }

    // 如果有子游戏，添加所有子游戏名称
    if (game.children && typeof game.children === 'object') {
      Object.values(game.children).forEach(child => {
        if (child.game_name) {
          gameNames.push(child.game_name)
        }
      })
    }
  })

  return gameNames
}
// 颜色加深
export function darkenColor(color, amount = 0.15) {
  let c = color.replace('#', '')

  const num = parseInt(c, 16)

  let r = (num >> 16) & 0xff
  let g = (num >> 8) & 0xff
  let b = num & 0xff

  // 按比例加深颜色
  r = Math.floor(r * (1 - amount))
  g = Math.floor(g * (1 - amount))
  b = Math.floor(b * (1 - amount))

  // 限制到 0 - 255
  r = Math.max(0, Math.min(255, r))
  g = Math.max(0, Math.min(255, g))
  b = Math.max(0, Math.min(255, b))

  const toHex = n => n.toString(16).padStart(2, '0')

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`
}
