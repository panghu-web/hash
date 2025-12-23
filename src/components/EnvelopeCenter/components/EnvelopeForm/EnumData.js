export const modelDatas = [
  { label: '拼手气红包', value: 0 },
  { label: '固定金额红包', value: 1 }
]

export const wayDatas = [
  { label: '无限制', value: 0 },
  { label: '仅新用户领取', value: 1 },
  { label: '仅会员领取', value: 2 }
]

export const timesDatas = [
  { label: '是', value: true },
  { label: '否', value: false }
]

// 红包状态 0 待发送 1 已发送 2 已领取 3 已冻结 4 已冻结
export const STATUSENUMS = ['待发送', '已发送', '已领取', '已冻结', '已退回']

// 红包模式 0 拼手气 1 固定金额
export const MODEENUMS = ['拼手气', '固定金额']

// 发送方式 0 立即发送 1 定时发送
export const SENDTYPEENUMS = ['立即发送', '定时发送']

// 记录类型 0 发红包 1 收红包 2 退回
export const LOGTYPEENUMS = ['发红包', '收红包', '退回']

// 记录类型 0 发红包 1 收红包 2 退回
export const LOGTYPEENUMS2 = ['发送红包', '收到红包', '退回红包']

// 红包类型 0 官方 1 个人
export const REDTYPEENUMS = ['官方', '个人']

// 领取限制 0 无限制 1 仅限新用户 2 仅限用户
export const METHODENUMS = ['无限制', '仅限新用户领取', '仅限会员领取']

// 领取来源 1 TG 2 H5
export const SOURCEENUMS = {
  1: '群红包',
  2: '个人红包'
}
// 领取来源 1 TG 2 H5
export const SOURCEENUMS2 = {
  1: 'Telegram红包',
  2: 'H5红包'
}

export const SOURCEENUMS3 = {
  1: 'Telegram',
  2: '网页'
}

// 记录类型 send 发红包 recv 收红包 back 退回
export const LOGTYPEENUMS3 = {
  'red_packet.send': '发送红包',
  'red_packet.recv': '收到红包',
  'red_packet.back': '退回红包'
}
