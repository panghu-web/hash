/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

/**
 * 基于时间戳的累计线性增长算法
 **/
export const linear = (start = 4) => {
  const b = new Date()
    .getTime()
    .toString()
    .slice(start)
  return window.Number(b) + Math.random() * 1000
}

Math.seed = function(s) {
  const mask = 0xffffffff
  let m_w = (123456789 + s) & mask
  let m_z = (987654321 - s) & mask

  return function() {
    m_z = (36969 * (m_z & 65535) + (m_z >>> 16)) & mask
    m_w = (18000 * (m_w & 65535) + (m_w >>> 16)) & mask

    let result = ((m_z << 16) + (m_w & 65535)) >>> 0
    result /= 4294967296
    return result
  }
}

/**
 * 伪在线人数
 */
export const online = () => {
  const base = [
    4500, //0
    4325, //1
    4300, //2
    2800, //3
    2300, //4
    2000, //5
    1800, //6
    2200, //7
    3000, //8
    4210, //9
    4800, //10
    5100, //11
    5000, //12
    4800, //13
    4805, //14
    4210, //15
    4800, //16
    5100, //17
    4200, //18
    4310, //19
    4901, //20
    5100, //21
    5208, //22
    4800 //23
  ]
  const hour = new Date().getHours()
  const seed = Math.floor(Date.now() / 10000) // 基于分钟
  const _rand = Math.seed(seed)
  return base[hour] + Math.floor(_rand() * 1000)
}

/**
 * 计算伪电子游艺总奖池
 */

export const onslot = () => {
  const base = [
    151201303, //0
    160500000, //1
    175000008, //2
    190080000, //3
    220030000, //4
    260030000, //5
    268100000, //6
    271003000, //7
    276000080, //8
    321007900, //9
    350050600, //10
    390023000, //11
    450450000, //12
    490560000, //13
    570503000, //14
    591005000, //15
    680002000, //16
    750023000, //17
    780230000, //18
    821023000, //19
    880102300, //20
    940023000, //21
    980802000, //22
    990020000, //23,
    0
  ]
  const hour = new Date().getHours() //获取当前小时数
  const minute = new Date().getMinutes() //获取当前分钟数
  const second = new Date().getSeconds() //获取当前秒数

  const current = base[hour] //获取当前时段基数
  const next = base[hour * 1 + 1] // 获取下一时段基数
  const diff = next - current //获取相邻时段基数差
  let jumpData = (diff / 60 / 60).toFixed(2) //每秒需要改变的值
  if (jumpData < 0) jumpData = 23 //特殊情况：当凌晨12点时  获取的相邻时段基数差会为负数，为了保持累加 给个常量
  const data =
    current * 1 +
    minute * jumpData * 60 +
    second * jumpData +
    Math.random() * 100 //计算当前时刻的彩金数
  return data
}

/**
 * 计算今日总派彩金
 */
export const onlottery = () => {
  const base = [
    0, //0
    500000, //1
    1500200, //2
    2000020, //3
    3300300, //4
    3600300, //5
    4010000, //6
    4280300, //7
    4800080, //8
    4907900, //9
    5150600, //10
    5303000, //11
    5650000, //12
    8960000, //13
    9103000, //14
    11305000, //15
    12622000, //16
    15923000, //17
    16300000, //18
    17230000, //19
    18023000, //20
    19230000, //21
    20020000, //22
    21200000, //23
    0
  ]
  const hour = new Date().getHours() //获取当前小时数
  const minute = new Date().getMinutes() //获取当前分钟数
  const second = new Date().getSeconds() //获取当前秒数

  const current = base[hour] //获取当前时段基数
  const next = base[hour * 1 + 1] // 获取下一时段基数
  const diff = next - current //获取相邻时段基数差
  let jumpData = (diff / 60 / 60).toFixed(2) //每秒需要改变的值
  if (jumpData < 0) jumpData = 23 //特殊情况：当凌晨12点时  获取的相邻时段基数差会为负数，为了保持累加 给个常量
  const data =
    current * 1 +
    minute * jumpData * 60 +
    second * jumpData +
    Math.random() * 100 //计算当前时刻的彩金数
  return data
}

/**
 * 棋牌在线人数
 */
export const pokerNum = () => {
  const base = [
    2000, //0
    2350, //1
    2580, //2
    2690, //3
    2480, //4
    2550, //5
    2695, //6
    2782, //7
    2856, //8
    2958, //9
    3000, //10
    2800, //11
    2600, //12
    2900, //13
    2500, //14
    2900, //15
    2600, //16
    2950, //17
    2800, //18
    3000, //19
    2800, //20
    2900, //21
    3000, //22
    2000 //23
  ]
  const hour = new Date().getHours()
  const seed = Math.floor(Date.now() / 10000) // 基于分钟
  const _rand = Math.seed(seed)
  return base[hour] + Math.floor(_rand() * 1000)
}

/**
 * 红包参与人数
 */
export const redpagPartNum = () => {
  const historyData = JSON.parse(window.localStorage.getItem('historyData'))
  /**
   * 以2019年11月12号 00：00为开始点 每天加入17280人 （五秒加一）
   */
  var current = 0 //红包参与人数
  var amount = 0 //目前送出金额
  var tempList = [5, 10, 15, 20, 25, 30] //随机值增加金额数
  if (null === historyData) {
    //初始化固定增加人数
    const initial = '2019-11-12 00:00:00' //时间格式！
    const initial_data = 5000 //初始默认值为5000
    const STEP = 5 // 初始化固定每5秒增加一个
    const dataDiff =
      (Date.now() - new Date(initial.replace(/-/g, '/')).getTime()) /
      1000 /
      STEP
    current = Math.floor(initial_data + dataDiff)
    amount = current * 30
  } else {
    const { time, num, amountNum } = historyData
    const timeDiff = Math.floor((Date.now() - time) / 1000)
    current = num
    amount = amountNum || num * 30
    for (let i = 0; i < timeDiff; i++) {
      let temp = Math.floor(Math.random() * 2)
      current += temp
      for (let j = 0; j < temp; j++) {
        amount += tempList[Math.floor(Math.random() * tempList.length)]
      }
    }
  }
  window.localStorage.setItem(
    'historyData',
    JSON.stringify({
      num: current,
      amountNum: amount,
      time: Date.now()
    })
  )
  return {
    current,
    amount
  }
}
