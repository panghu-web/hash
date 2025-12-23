import * as Yup from 'yup'
import {
  account,
  whPassword,
  username,
  password,
  googleCode,
  code,
  phone,
  email
} from './user'

const amount = Yup.number()
  .required('提款金额不能为空')
  .integer('提款金额必须是整数')
  .typeError('无效的金额')
  .required('金额不能为空')
export const amountLimit = min => amount.min(min, `提款金额不能小于${min}`)
export const amountLimitMax = max => amount.max(max, `提款金额不能大于${max}`)
export const withdrawFaitSchema = (min, max) =>
  Yup.object().shape({
    amount: amountLimit(min).concat(amountLimitMax(max)),
    wp_password: whPassword,
    account: account
  })
export const withdrawHashSchema = (min, max) =>
  Yup.object().shape({
    amount: amountLimit(min).concat(amountLimitMax(max)),
    wp_password: whPassword
  })

export const cToBalanceSchema = ({ max }) =>
  Yup.object().shape({
    wp_password: whPassword,
    amount: Yup.number()
      .required('转入数量不能为空')
      .integer('转入数量必须是整数')
      .max(max, '转入数量不能大于佣金余额')
  })

export const withEnvelopeSchema = flag =>
  Yup.object().shape({
    currency: Yup.number().required('请选择币种'),
    mode: Yup.string().required('请选择红包模式'),
    nums: Yup.string()
      .matches(/^[1-9]\d*$/, '红包个数必须是正整数')
      .required('红包个数不能为空'),
    amount: Yup.number()
      .required('总金额不能为空')
      .positive('总金额必须是大于0的数字'),
    recv_method: Yup.string().required('请选择领取方式'),
    is_spent_times: Yup.boolean().required('是否消耗领取次数'),
    wp_password: Yup.string()
      .min(6, '资金密码不能小于6位')
      .max(18, '资金密码不能超过18位')
      .required('资金密码不能为空'),
    expired_nums: Yup.number()
      .required('退回时间不能为空')
      .integer('退回时间必须是整数')
      .min(0, '时间不能是负数'),
    flow: Yup.string()
      .matches(/^(([1-9]\d?)|(100))$/, '流水倍数必须是1~100的整数')
      .required('流水倍数不能为空')
  })

export const withTransferSchema = ({
  isGoogle,
  min_amount,
  max_amount,
  min_flow,
  max_flow
}) =>
  Yup.object().shape({
    to_username: Yup.string().required('转入账号不能为空'),
    amount: Yup.number()
      .required('转账金额不能为空')
      .min(min_amount, `转账金额不能小于${min_amount}`)
      .max(max_amount, `单次转账金额不能大于${max_amount}`),
    flow: Yup.number()
      .required('流水倍数不能为空')
      .min(min_flow, `流水倍数不能小于${min_flow}倍`)
      .max(max_flow, `流水倍数不能大于${max_flow}倍`),
    wp_password: whPassword
  })
export const withCommissionSchema = ({ isGoogle, min_amount, max_amount }) =>
  Yup.object().shape({
    to_username: Yup.string().required('转入账号不能为空'),
    amount: Yup.number()
      .required('转账金额不能为空')
      .min(min_amount, `转账金额不能小于${min_amount}`)
      .max(max_amount, `单次转账金额不能大于${max_amount}`),
    wp_password: whPassword,
    ...(isGoogle
      ? {
          google_code: Yup.string().required('谷歌验证码不能为空')
        }
      : {
          security_question: Yup.string().required('谷歌验证码不能为空'),
          security_code: Yup.string().required('谷歌验证码不能为空')
        })
  })
// receive_count: Yup.string().when('is_spent_times', {
//   is: val => val === 'limit',
//   then: Yup.string().required('请输入限制次数')
// })

export const withEnvelopeLinkSchema = () =>
  Yup.object().shape({
    group: Yup.string().required('请输入红包群链接'),
    link: Yup.string().required('请输入跳转域名')
  })

export const withSecuritySchema = fields => {
  const Maps = {
    wp_password: Yup.string()
      .min(6, '资金密码不能小于6位')
      .max(18, '资金密码不能超过18位')
      .required('资金密码不能为空'),
    google_code_new: Yup.string().required('请输入谷歌验证码'),
    email_code: code,
    phone_code: code,
    phone,
    email
  }
  return Yup.object().shape(
    fields.reduce((acc, i) => ({ ...acc, [i]: Maps[i] }), {})
  )
}

export const withSecurityPasswordSchema = () =>
  Yup.object().shape({
    // wp_password: Yup.string()
    //   .min(6, '资金密码不能小于6位')
    //   .max(18, '资金密码不能超过18位')
    //   .required('资金密码不能为空'),
    security_question: Yup.string().required('谷歌验证码不能为空'),
    security_code: Yup.string().required('谷歌验证码不能为空'),
    google_code: Yup.string()
      .max(6, '谷歌验证码最多6位')
      .required('谷歌验证码不能为空')
  })

export const withSecurityGoogleAndwpSchema = enabled_google =>
  Yup.object().shape({
    wp_password: Yup.string()
      .min(6, '资金密码不能小于6位')
      .max(18, '资金密码不能超过18位')
      .required('资金密码不能为空'),
    google_code: googleCode(enabled_google)
  })

export const withGoogleAuthenticatorSchema = () =>
  Yup.object().shape({
    username,
    password,
    google_code: Yup.string()
      .max(6, '谷歌验证码最多6位')
      .required('谷歌验证码不能为空')
  })

export const withSecurityAuthenticatorSchema = () =>
  Yup.object().shape({
    google_code: Yup.string()
      .max(6, '谷歌验证码最多6位')
      .required('谷歌验证码不能为空')
  })

export const withVipSetSchema = () =>
  Yup.object().shape({
    lotteryDailyWagesRate: Yup.number().required('请设置彩票日结工资比例')
  })
export const getSecurityPasswordSchema = fields => {
  const Maps = {
    wp_password: whPassword,
    security_question: Yup.string().required('密保问题不能为空'),
    security_code: Yup.string().required('密保答案不能为空'),
    google_code: Yup.string()
      .max(6, '谷歌验证码最多6位')
      .required('谷歌验证码不能为空'),
    email,
    email_code: code,
    phone,
    phone_code: code
  }
  return Yup.object().shape(
    fields.reduce((acc, i) => ({ ...acc, [i]: Maps[i] }), {})
  )
}
