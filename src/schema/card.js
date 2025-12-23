import * as Yup from 'yup'
import { name, phone2, code } from './user'

export const pass1 = Yup.string()
  .min(4, '资金密码不能少于4位')
  .max(6, '资金密码最多6位')
  .required('资金密码不能为空')
export const pass2 = Yup.string()
  .min(4, '确认资金密码不能少于4位')
  .max(6, '确认资金密码不能少于6位')
  .required('资金密码不能为空')

// 借记卡19位，信用卡是16位
export const account = Yup.string()
  .matches(/^\d+$/, '不是合法的卡号')
  .min(16, '卡号长度错误')
  .max(19, '卡号长度错误')
  .trim()
  .required('银行卡号不能为空')

export const open_bank = Yup.string().required('请选择开户行')
export const prov = Yup.string().required('省份不能为空')
export const city = Yup.string().required('城市不能为空')
export const sub_bank = Yup.string().required('支行不能为空')

//绑定银行卡的form验证规则
export const CardSchema = Yup.object().shape({
  pass1,
  name,
  open_bank,
  prov,
  city,
  sub_bank,
  account
})
//yh vns1 hg2绑定银行卡的form验证规则
export const YhCardSchema = Yup.object().shape({
  pass1,
  name,
  open_bank,
  prov,
  city,
  sub_bank,
  account,
  phone: phone2,
  code
})
