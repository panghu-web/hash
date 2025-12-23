const SHENGXIAO_ORDER = [
  '鼠', '牛', '虎', '兔', '龙', '蛇', '马', '羊', '猴', '鸡', '狗', '猪'
]

 const JIA_QIN = ['牛','马','羊','鸡','狗','猪']
 const YE_SHOU = ['鼠','虎','兔','龙','蛇','猴']
 const TIAN_XIAO = ['牛','兔','龙','马','猴','猪']
 const DI_XIAO = ['鼠','虎','蛇','羊','鸡','狗']

const FIVE_ELEMENTS = {
  金: ['01', '06', '11', '16', '21', '26', '31', '36', '41', '46'],
  木: ['02', '07', '12', '17', '22', '27', '32', '37', '42', '47'],
  水: ['03', '08', '13', '18', '23', '28', '33', '38', '43', '48'],
  火: ['04', '09', '14', '19', '24', '29', '34', '39', '44', '49'],
  土: ['05', '10', '15', '20', '25', '30', '35', '40', '45']
}

const BOSE = {
  红波: [
    '01','02','07','08','12','13','18','19','23','24','29','30','34','35','40','45','46'
  ],
  蓝波: [
    '03','04','09','10','14','15','20','25','26','31','36','37','41','42','47','48'
  ],
  绿波: [
    '05','06','11','16','17','21','22','27','28','32','33','38','39','43','44','49'
  ]
}

const DXDS = {
  小: [
    '01','02','03','04','05','06','07','08','09','10','11','12','13','14','15','16','17','18','19','20','21','22','23','24'
  ],
  大: [
    '25','26','27','28','29','30','31','32','33','34','35','36','37','38','39','40','41','42','43','44','45','46','47','48','49'
  ],
  单: [
    '01','03','05','07','09','11','13','15','17','19','21','23','25','27','29','31','33','35','37','39','41','43','45','47','49'
  ],
  双: [
    '02','04','06','08','10','12','14','16','18','20','22','24','26','28','30','32','34','36','38','40','42','44','46','48'
  ]
}
function getWuxing(numStr) {
  for (const [key, nums] of Object.entries(FIVE_ELEMENTS)) {
    if (nums.includes(numStr)) return key
  }
  return '未知'
}

function getBose(num) {
  const numStr = num.toString().padStart(2, '0')
  for (const [color, nums] of Object.entries(BOSE)) {
    if (nums.includes(numStr)) return color
  }
  return '未知'
}

// 旋转并倒序生肖顺序
function getReversedShengxiaoOrder(baseShengxiao) {
  // 先倒序
  const reversed = [...SHENGXIAO_ORDER].reverse()
  // 再旋转，让baseShengxiao为首
  const idx = reversed.indexOf(baseShengxiao)
  if (idx === -1) throw new Error('无效生肖')
  return [...reversed.slice(idx), ...reversed.slice(0, idx)]
}

// 获取号码对应生肖
function getShengxiao(num, baseShengxiao) {
  const order = getReversedShengxiaoOrder(baseShengxiao)
  return order[(num - 1) % 12]
}

// 生成号码属性表
function generateIGData(baseShengxiao) {
  const result = {}
  for (let num = 1; num <= 49; num++) {
    const numStr = num.toString().padStart(2, '0')
    const animal = getShengxiao(num, baseShengxiao)
    const size = num >= 25 ? '大' : '小'
    const parity = num % 2 === 0 ? '双' : '单'
    result[numStr] = {
      生肖: animal,
      五行: getWuxing(numStr),
      波色: getBose(num),
      大小: size,
      单双: parity
    }
  }
  return result
}

const CURRENT_SHENGXIAO = '蛇'
const NUM_MAP = generateIGData(CURRENT_SHENGXIAO)
const SHENGXIAO_NUMS_LIST = SHENGXIAO_ORDER.map(sx => ({
  team: sx,
  nums: Object.entries(NUM_MAP)
    .filter(([_, info]) => info['生肖'] === sx)
    .map(([num]) => num)
    .sort((a,b) => a - b)
}))

const WEISHU_NUMS_LIST = Array.from({ length: 10 }, (_, i) => {
  const tail = String(i)
  return {
    team: `${tail}尾`,
    nums: Object.keys(NUM_MAP)
      .filter(num => num.slice(-1) === tail)
      .sort((a, b) => a - b)
  }
})

const COLORS = Object.keys(BOSE)
const DXDS_KEYS = ['单', '双', '小', '大']
const BAN_BO_LIST = []
COLORS.forEach(color => {
  DXDS_KEYS.forEach(type => {
    BAN_BO_LIST.push({
      team: `${color.replace('波', '')}${type}`,
      nums: Object.entries(NUM_MAP)
        .filter(([_, info]) => info.波色 === color && (info.单双 === type || info.大小 === type))
        .map(([num]) => num)
        .sort((a, b) => a - b)
    })
  })
})

const TYPES = [
  { size: '大', parity: '单', label: '大单' },
  { size: '大', parity: '双', label: '大双' },
  { size: '小', parity: '单', label: '小单' },
  { size: '小', parity: '双', label: '小双' }
]
const BAN_BAN_BO_LIST = []
COLORS.forEach(color => {
  TYPES.forEach(type => {
    BAN_BAN_BO_LIST.push({
      team: `${color.replace('波', '')}${type.label}`,
      nums: Object.entries(NUM_MAP)
        .filter(([_, info]) =>
          info.波色 === color &&
          info.大小 === type.size &&
          info.单双 === type.parity
        )
        .map(([num]) => num)
        .sort((a, b) => a - b)
    })
  })
})

export { FIVE_ELEMENTS, BOSE, CURRENT_SHENGXIAO, DXDS, NUM_MAP, SHENGXIAO_NUMS_LIST, WEISHU_NUMS_LIST, JIA_QIN, YE_SHOU, TIAN_XIAO, DI_XIAO, BAN_BO_LIST, BAN_BAN_BO_LIST }
