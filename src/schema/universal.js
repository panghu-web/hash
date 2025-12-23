/*
 * Copyright (c) 2025.
 * Author: ph
 * Team: front engineer
 * License: private
 *
 */
/**
 * @description 通用表单验证 包含全部的表单校验值
 * 此处的校验均按照 登录为默认值 注册/设置后续调整
 * @param {}
 * @returns {}
 */

import {
  account,
  address,
  code,
  CountryCodeSchema,
  email,
  googleCode,
  password,
  phoneWithCountryCode,
  real_name,
  setPassword,
  setWhPassword,
  username,
  whPassword,
  genSecurityCodeSchema,
  security_code
} from './user'
import * as Yup from 'yup'

export const getUniversalSchema = (fields = []) => {
  const Maps = {
    address: address,
    username: username,
    password: password,
    new_password: setPassword,
    new_password2: Yup.string()
      .required('确认密码不能为空')
      .oneOf([Yup.ref('new_password'), null], '确认密码必须与密码一致'),
    wp_password: whPassword,
    wp_password2: Yup.string().oneOf(
      [Yup.ref('wp_password'), null],
      '确认资金密码必须与资金密码一致'
    ),
    new_wp_password: setWhPassword,
    new_wp_password2: Yup.string()
      .required('确认资金密码不能为空')
      .oneOf(
        [Yup.ref('new_wp_password'), null],
        '确认资金密码必须与资金密码一致'
      ),
    email,
    email_code: Yup.string()
      .max(6, '验证码不合法')
      .matches(/^\d+$/i, '验证码不能为空')
      .required('验证码不能为空'),
    phone: phoneWithCountryCode('country_code'),
    phone_code: code,
    old_sms_code: code,
    country_code: CountryCodeSchema,
    google_code: googleCode(true),
    google_code_new: googleCode(true),
    security_question: Yup.string().required('密保问题不能为空'),
    security_code: security_code,
    security_reminder: Yup.string().required('密保提示不能为空'),
    new_security_question: Yup.string().required('密保问题不能为空'),
    new_security_code: genSecurityCodeSchema('new_security_question'),
    account: account,
    real_name: real_name,
    flow: Yup.string()
      .matches(/^(([1-9]\d?)|(100))$/, '流水倍数必须是1~100的整数')
      .required('流水倍数不能为空'),
    transfer_amount: Yup.number()
      .min(1, '支付金额不能小于1')
      .max(200000, '支付金额不能大于200000')
      .required('支付金额不能为空')
  }

  if (!fields || fields.length === 0) {
    // ✅ fallback schema 避免 Formik 报错
    return Yup.object().shape({})
  }

  const schemaShape = fields.reduce((acc, i) => {
    if (Maps[i]) acc[i] = Maps[i]
    return acc
  }, {})

  return Yup.object().shape(schemaShape)
}
