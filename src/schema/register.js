/**
 * 注册schema
 */

import * as Yup from 'yup'
import {
  username,
  password,
  setPassword,
  phone,
  email,
  CountryCodeSchema
} from './user'
// import { address } from './cashier'

export { phone }

const code = Yup.string()
  .min(3, '验证码不合法')
  .max(6, '验证码不合法')
  .matches(/^\d+$/, '验证码不合法')
  .required('验证码不能为空')

/**
 * 快速注册，用户名+密码+手机号码
 */
export const RegisterSchema = Yup.object().shape({
  username,
  password: setPassword,
  // 并且还要加上 setPassword 的验证
  password1: Yup.string()
    .required('请输入确认密码')
    .oneOf([Yup.ref('password')], '两次输入的密码不一致')
  // address
  // email
})
export const CaptchaRegisterSchema = Yup.object().shape({
  // username: username.validateUsername(),
  // phone: phone.validatePhone(),
  username,
  password,
  phone,
  captcha: code
})

/**
 * 手机注册，手机号码 + 验证码
 */
export const PhoneRegisterSchema = Yup.object().shape({
  // username: phone.validateUserPhone(),
  phone: phone.validatePhone(),
  code,
  country_code: CountryCodeSchema
})
/**
 * 邮箱注册，邮箱 + 验证码
 */
export const EmailRegisterSchema = Yup.object().shape({
  email,
  email_code: code,
  password: setPassword,
  // 并且还要加上 setPassword 的验证
  password1: Yup.string().required('请输入确认密码').oneOf([Yup.ref('password')], '两次输入的密码不一致')
})
