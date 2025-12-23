import { browser, hasMobile } from 'utils'
const isMobile = hasMobile()

export const betColorMap = {
  闲: '#25b3a2',
  庄: '#ff3636',
  单: '#25b2a2',
  双: '#fe3636',
  和: '#7693cc',
  赢: '#25b3a2',
  小: '#ff3636',
  大: '#25b2a2',
  龙: '#25b2a2',
  虎: '#ff3636'
}

export const resultColorMap = {
  0: '#aab7cf',
  1: '#575e71',
  2: '#25b3a2',
  3: '#7693cc',
  4: '#ff3636',
  5: '#575e71',
  6: '#aab7cf',
  7: '#aab7cf',
  8: '#aab7cf',
  9: '#aab7cf',
  16: '#aab7cf'
}

export const corlorMaps = {
  庄: '#ff3636',
  闲: '#25b3a2',
  和: '#7693cc',
  输: '#ff3636',
  赢: '#25b3a2',
  双: '#fe3636',
  单: '#25b2a2',
  小: '#ff3636',
  大: '#25b2a2',
  龙: '#25b2a2',
  虎: '#ff3636',
  2: '#25b3a2',
  4: '#D9001B',
  3: '#7693cc'
}

export const blockColorMap = {
  双: '#fe3636',
  单: '#25b2a2',
  小: '#ff3636',
  大: '#25b2a2',
  龙: '#25b2a2',
  虎: '#ff3636'
}

//第三方游戏注单状态
export const gamingResultStatusMap = {
  0: '下注中',
  1: '下注成功',
  2: '中奖',
  3: '和',
  4: '输',
  5: '取消投注',
  6: '过期',
  7: '追单取消',
  8: '无效投注',
  9: '拒绝'
}
//法币充值渠道资料
export const FAIT_INFO = {
  bopay: {
    unit: 'BOB',
    rate: 1,
    name: 'bopay',
    alias: '波币',
    download: 'https://d3r9i0l2xy5yxd.cloudfront.net'
    // download: 'https://bbpay2.com/'
  },
  kkpay: {
    unit: 'KKB',
    rate: 1,
    name: 'kkpay',
    alias: 'K-Plus',
    download: 'https://www.kasikornbank.com'
  },
  alipay: {
    unit: 'CNY',
    rate: 1,
    name: 'alipay',
    alias: '支付宝',
    download: ''
  },
  okpay: {
    unit: 'OKG',
    rate: 1,
    name: 'okpay',
    alias: 'OKPAY',
    download: 'https://me-qr.com/l/okpay'
  },
  topay: {
    unit: 'TOG',
    rate: 1,
    name: 'topay',
    alias: 'TOPAY',
    download: !browser.versions.android
      ? 'https://cl3iol6.xahljjc.com/about/32mcir8'
      : 'https://cl3iol6.xahljjc.com/about/3kyj5ci'
  },
  gopay: {
    unit: 'GOP',
    rate: 1,
    name: 'gopay',
    alias: 'GOPAY',
    download: !browser.versions.android
      ? 'https://app.jiang01.icu/v2/GoPay'
      : 'https://lseozlz.jiufus.com/ability/318wnbq'
  },
  wxpay: {
    unit: 'CNY',
    rate: 1,
    name: 'wxpay',
    alias: '微信支付',
    download: ''
  },
  qqpay: {
    unit: 'CNY',
    rate: 1,
    name: 'qqpay',
    alias: 'QQ钱包',
    download: ''
  },
  dceppay: {
    unit: 'CNY',
    rate: 1,
    name: 'dceppay',
    alias: '数字人民币',
    download: ''
  },
  gfpay: {
    unit: 'CNY',
    rate: 1,
    name: 'gfpay',
    alias: '官方充值',
    download: ''
  },
  bank: {
    unit: 'CNY',
    rate: 1,
    name: 'bank',
    alias: '银行卡',
    download: ''
  },
  rgalipay: {
    unit: 'CNY',
    rate: 1,
    name: 'rgalipay',
    alias: '官方充值',
    download: ''
  },
  aliqrpay: {
    unit: 'CNY',
    rate: 1,
    name: 'aliqrpay',
    alias: '支付宝扫码',
    download: ''
  },
  unionpay: {
    unit: 'CNY',
    rate: 1,
    name: 'unionpay',
    alias: '银联',
    download: ''
  }
}

export const CURRENCY_All_UNIT = {
  '0': 'USDT',
  '1': 'TRX',
  '3': 'CNY',
  '4': 'USDT',
  '5': 'CNY'
}
//币种单位
export const CURRENCY_UNIT = {
  '0': 'USDT',
  '1': 'TRX',
  '3': 'CNY'
}
//币种单位
export const CURRENCY_UNIT2 = {
  '0': 'USDT',
  '1': 'TRX',
  '3': 'CNY',
  '4': 'USDT(固率)',
  '5': 'CNY(固率)'
}

// 币种(排除固定汇率币种)
export const CURRENCY_INIT = {
  '0': '0',
  '1': '1',
  '3': '3',
  '4': '0',
  '5': '3'
}
// 固率 币种单位
export const CURRENCY_UNIT_FIXED = {
  4: 'USDT(固率)',
  5: 'CNY(固率)'
}
//币种余额字段
export const CURRENCY_BALANCE = {
  '0': 'balance',
  '1': 'balance_trx',
  '3': 'balance_cny',
  '4': 'balance_fixed',
  '5': 'balance_fixed_cny'
}
//v6: 币种佣金余额字段   v8：分红工资汇总余额
export const CURRENCY_C_FLOW_BALANCE = {
  '0': 'c_flow_balance',
  '1': 'c_flow_balance_trx',
  '3': 'c_flow_balance_cny'
}
// v8 招商分红/彩票分红U余额
export const COMMISSION_BALANCE = {
  '0': 'commission_balance',
  '1': 'commission_balance_trx',
  '3': 'commission_balance_cny'
}

// v8 实时工资余额
export const REAL_FLOW_BALANCE = {
  '0': 'real_flow_balance',
  '1': 'real_flow_balance_trx',
  '3': 'real_flow_balance_cny'
}

// v8 日工资余额
export const FLOW_BALANCE = {
  '0': 'flow_balance',
  '1': 'flow_balance_trx',
  '3': 'flow_balance_cny'
}

//币种最低提现额度字段
export const CURRENCY_MIN_WITHDRAW = {
  '0': 'min_withdrawal_amount',
  '1': 'min_trx_withdraw_amount',
  '3': 'min_cny_withdraw_amount'
}
// 最高
export const CURRENCY_MAX_WITHDRAW = {
  '0': 'balance_limit_1',
  '1': 'balance_limit_1_trx',
  '3': 'balance_limit_1_cny'
}
export const CURRENCY_MAX_TRANSFER = {
  '0': 'max_amount',
  '1': 'max_amount_trx',
  '3': 'max_amount_cny'
}

//solo_amount_max solo Limit
export const CURRENCY_SOLO_AMOUNT_MAX = {
  '0': 'solo_amount_max',
  '1': 'solo_amount_max_trx',
  '3': 'solo_amount_max_cny',
  '4': 'solo_amount_max',
  '5': 'solo_amount_max_cny'
}

//投注记录字段
export const CURRENCY_RECORD_FIELDS = {
  '0': {
    net_amount: 'net_amount',
    total_bets: 'total_bets',
    valid_amount: 'valid_amount'
  },
  '1': {
    net_amount: 'net_amount_trx',
    total_bets: 'total_bets_trx',
    valid_amount: 'valid_amount_trx'
  },
  '3': {
    net_amount: 'net_amount_cny',
    total_bets: 'total_bets_cny',
    valid_amount: 'valid_amount_cny'
  }
}

export const lotteryQueryStatusList = [
  { name: '全部状态', label: '全部状态', value: null },
  { name: '已开奖', label: '已开奖', value: [2, 3, 4] },
  { name: '等待开奖', label: '等待开奖', value: [1] },
  { name: '用户取消', label: '用户取消', value: [5] },
  { name: '系统撤单', label: '系统撤单', value: [16] },
  { name: '追号取消', label: '追号取消', value: [7] }
]

export const hashQueryStatusList = [
  { name: '全部状态', label: '全部', value: null },
  { name: '已开奖', label: '已开奖', value: [2, 3, 4] },
  { name: '等待开奖', label: '等待开奖', value: [1] },
  { name: '用户取消', label: '用户取消', value: [5] },
  { name: '系统撤单', label: '系统撤单', value: [16] }
]

export const STATUS = {
  '0': '确认中',
  '1': '确认中',
  '2': '已开奖',
  '3': '已开奖',
  '4': '已开奖',
  '5': '已撤单',
  '7': '追单取消',
  '8': '无效',
  '9': '无效',
  '11': '无效',
  '12': '输',
  '13': '无效',
  '16': '系统撤单'
}

export const STATUS_TEXT = {
  '2': '赢',
  '3': '和',
  '4': '输'
}

export const STATUS_TEXT_COLORS = {
  '2': '#24b3a2',
  '3': '#7693cc',
  '4': '#ff3636'
}

export const LOTTERY_LIST = [
  'yfcwsds',
  'sfcwsds',
  'wfcwsds',
  'lmhx',
  'jmhx',
  'swmhx',
  'ssmhx'
]

export const API_GAME_TYPE_KEY = {
  BINGO: 'bingo',
  T台美女: 'ttmn',
  Hilo: 'hilo',
  极限跳伞: 'jxts',
  PLINKO: 'plinko',
  大逃杀: 'DTS',
  宝箱夺金: 'BXDJ',
  翻倍乐: 'FBL',
  飞刀大战: 'FDDZ',
  斗猿场: 'DYC',
  惊魂大逃杀: 'JHDTS'
}

export const THIRD_GAME_PLATFORM_MAP = {
  OB: 'OB',
  PG: 'PG',
  AGIN: 'PA真人',
  DTS: '大逃杀',
  DBSport: '熊猫体育'
}

// 日结工资待遇
export const DAY_SALARY_RATE = {
  0: {
    sales: '10万',
    person: 1
  },
  0.0008: {
    sales: '10万',
    person: 1
  },
  0.001: {
    sales: '20万',
    person: 3
  },
  0.0018: {
    sales: '20万',
    person: 6
  },
  0.002: {
    sales: '100万',
    person: 12
  }
}

export const SECURITY_QUESTIONS_MAPS = {
  '1.您的学号(或工号)是?': {
    type: 'number',
    minLength: 6
  },
  '2.您小学班主任的姓名是?': {
    type: 'text',
    minLength: 2
  },
  '3.您初中班主任的姓名是?': {
    type: 'text',
    minLength: 2
  },
  '4.您高中班主任的姓名是?': {
    type: 'text',
    minLength: 2
  },
  '5.您最喜爱的老师的姓名是?': {
    type: 'text',
    minLength: 2
  },
  '6.您父亲的姓名是?': {
    type: 'text',
    minLength: 2
  },
  '7.您母亲的姓名是?': {
    type: 'text',
    minLength: 2
  },
  '8.您父亲的生日是?': {
    type: 'number',
    minLength: 6
  },
  '9.您母亲的生日是?': {
    type: 'number',
    minLength: 6
  },
  '10.您配偶的姓名是?': {
    type: 'text',
    minLength: 2
  },
  '11.您配偶的生日是?': {
    type: 'number',
    minLength: 6
  },
  '12.您最熟悉的童年好友姓名是?': {
    type: 'text',
    minLength: 2
  },
  '13.您最熟悉的学校宿舍室友姓名是?': {
    type: 'text',
    minLength: 2
  },
  '14.对您影响最大的人姓名是?': {
    type: 'text',
    minLength: 2
  },
  '15.您的出生地是?': {
    type: 'text',
    minLength: 2
  },
  '16.暗号?': {
    type: 'normal',
    minLength: 6
  }
}

// 续存状态

export const RENEW_STATUS = {
  null: '未设置续存',
  0: '未设置续存',
  1: '全额续存',
  2: '本金续存',
  3: '自定义续存'
}

export const CHAIN_ICON_MAP = {
  tron: 'icon-TRX',
  eth: 'icon-yitaifangwangluo',
  bian: 'icon-Subtract3',
  fcsd: 'icon-fucai3D',
  fcplsd: 'icon-fucaipailie3d',
  plsw: 'icon-pailie35',
  twwfc: 'icon-taiwan5fencai',
  twpk10: 'icon-taiwanPK10',
  tw28: 'icon-taiwan28'
}

export const CHAIN_COLOR_MAP = {
  tron: '#e40915',
  eth: '#546dcd',
  bian: '#f5b638',
  fcsd: '#E69B22',
  fcplsd: '#2E879C',
  plsw: '#69B836',
  twwfc: '#2B5EA4',
  twpk10: '#951F39',
  tw28: '#D96123'
}
// 融合游戏子游戏列表
export const FUSION_GAME_LIST = [
  {
    game_name: '6秒尾数单双'
  },
  { game_name: '9秒尾数单双' },
  { game_name: '15秒尾数单双' },
  { game_name: '30秒尾数单双' },
  { game_name: '6秒尾数大小' },
  { game_name: '9秒尾数大小' },
  { game_name: '15秒尾数大小' },
  { game_name: '30秒尾数大小' }
]

export const INDEX_HOT_HASH_GAMES = [
  ...(!isMobile
    ? [
        { game_name: '波场3秒彩', isHot: true },
        { game_name: '波场6秒彩', isHot: true },
        { game_name: '哈希一分彩', isHot: true },
        { game_name: '一分彩尾数单双', isHot: true },
        { game_name: '尾数单双', isHot: true },
        { game_name: '尾数大小', isHot: true },
        { game_name: '幸运庄闲' },
        { game_name: '牛牛玩法' },
        { game_name: '极限跳伞' },
        { game_name: 'AGIN' },
        { game_name: 'PG' },
        { game_name: 'DBSport' }
      ]
    : [
        { game_name: '尾数单双', isHot: true },
        { game_name: '6秒哈希', isHot: true },
        { game_name: '哈希一分彩', isHot: true },
        { game_name: '一分彩尾数单双', isHot: true },
        { game_name: '波场3秒彩', isHot: true },
        { game_name: '9秒哈希', isHot: true },
        { game_name: '极限跳伞' },
        { game_name: 'AGIN' },
        { game_name: 'PG' },
        { game_name: 'DBSport' }
      ])
]

export const INDEX_HOT_LOTT_GAMES = {
  tron: {
    label: '波场彩票',
    value: 'tron',
    list: [
      { game_name: '波场极速赛车' },
      { game_name: '波场一分彩' },
      { game_name: '波场极速彩' },
      { game_name: '波场11选5' },
      { game_name: '波场1分快三' },
      { game_name: '波场3分快三' }
    ]
  },
  eth: {
    label: '以太坊彩票',
    value: 'eth',
    list: [
      { game_name: '以太坊一分彩' },
      { game_name: '以太坊极速彩' },
      { game_name: '以太坊11选5' },
      { game_name: '以太极速赛车' },
      { game_name: '以太坊3分11选5' },
      { game_name: '新以太坊分分彩' }
    ]
  },
  bian: {
    label: '币安彩票',
    value: 'bian',
    list: [
      { game_name: '币安一分彩' },
      { game_name: '币安11选5' },
      { game_name: '币安3分11选5' },
      { game_name: '币安1分快三' },
      { game_name: '币安3分快三' },
      { game_name: '币安3分11选5' }
    ]
  },
  other: {
    label: '低频彩票',
    value: 'other',
    list: [
      { game_name: '福彩3D' },
      { game_name: '福彩排列3D' },
      { game_name: '排列35' }
    ]
  }
}

export const INDEX_HASH_GAMES_HOT_LIST = [
  '尾数单双',
  '一分彩尾数单双',
  '6秒哈希',
  '9秒哈希',
  '15秒哈希',
  '30秒哈希'
]

export const RE_NAME_LIST = [
  '大小冠军',
  '大小亚军',
  '大小季军',
  '大小第四名',
  '大小第五名',
  '单双冠军',
  '单双亚军',
  '单双季军',
  '单双第四名',
  '单双第五名'
]

export const LONG_DRAGON = {
  alias: '长龙投注',
  name: '长龙投注',
  game_name: '长龙投注',
  modelType: 'web',
  isLongDragon: true
}

export const LOTTERY_CATE_MAP = {
  ffc: {
    label: '分分彩',
    value: 'ffc',
    iconColor: '#ff6666',
    icon: 'icon-Frame2'
  },
  jsc: {
    label: '极速彩',
    value: 'jsc',
    iconColor: '#24b3a2',
    icon: 'icon-a-Group12168'
  },
  lhc: {
    label: '六合彩',
    value: 'lhc',
    iconColor: '#24b3a2',
    icon: 'icon-lhc'
  },
  syxw: {
    label: '11选5',
    value: 'syxw',
    iconColor: '#e61111',
    icon: 'icon-Frame-1'
  },
  pk10: {
    label: 'PK10',
    value: 'pk10',
    iconColor: '#5180f6',
    icon: 'icon-Frame-2'
  },
  ks: {
    label: '快三',
    value: 'ks',
    iconColor: '#fbb04e',
    icon: 'icon-Frame-3'
  },
  sd: { label: '3D', value: 'sd', iconColor: '#7693cc', icon: 'icon-Frame-4' },
  ssc: {
    label: '时时彩',
    value: 'ssc',
    iconColor: '#d831d5',
    icon: 'icon-Frame-5'
  },
  pc28: {
    label: 'PC28',
    value: 'pc28',
    iconColor: '#009688',
    icon: 'icon-pc28'
  },
  pl35: {
    label: '排列3/5',
    value: 'pl35',
    iconColor: '#f56b0f',
    icon: 'icon-pl35'
  },
  dpc: {
    label: '低频彩',
    value: 'dpc',
    iconColor: '#54A535',
    icon: 'icon-dipincai'
  }
}

// 活动名
export const ACTIVITY_NAME = {
  每周冲榜: '每周冲榜',
  开业专场: '开业专场',
  老用户回归二重礼: '老用户回归二重礼',
  老用户回归一重礼: '老用户回归一重礼',
  总代流水活动: '总代流水活动',
  投注手续费全免: '投注手续费全免',
  打卡签到2: '打卡签到2',
  领取手续费: '领取手续费',
  绑定机器人送10U: '绑定机器人送10U',
  打卡签到: '打卡签到',
  '千万奖池,验资送U': '千万奖池,验资送U',
  满勤签到: '满勤签到',
  救援金奖励: '救援金奖励',
  救济金奖励: '救济金奖励',
  连赢奖励: '连赢奖励',
  新玩家3次包赢: '新玩家3次包赢'
}

// 排行榜类型
export const RANK_TYPE = {
  default: '盈利',
  net_amount: '盈利',
  payout_amount: '派彩',
  daily_net_amount: '盈利'
}
