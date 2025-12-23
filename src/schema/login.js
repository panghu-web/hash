/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

/**
 * 登陆schema
 */

import * as Yup from 'yup'
import { username, password, email, googleCode } from './user'
import { phone, code, captcha } from 'schema/user'

/**
 * 登录，用户名+密码
 */
export const LoginSchema = (is_swicth = false) =>
  Yup.object().shape({
    username,
    password
  })

export const CaptchaLoginSchema = Yup.object().shape({
  // username: username.checkUserExists(),
  username,
  password,
  captcha
})
/**
 * 登录，手机号+验证码
 */

export const PhoneLoginSchema = Yup.object().shape({
  // phone: phone.checkPhoneExists(),
  phone,
  code
})

// 校验 谷歌/手机/邮箱
export const getVerifyGoogleSchema = fields => {
  const Maps = {
    email,
    email_code: code,
    phone,
    phone_code: code,
    google_code: googleCode(true)
  }
  return Yup.object().shape(
    fields.reduce((acc, i) => ({ ...acc, [i]: Maps[i] }), {})
  )
}
