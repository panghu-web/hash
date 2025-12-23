/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

/**
 * 校验函数
 */

import { poll } from 'utils/request'
import { PLATFORM_ID } from '../constants'

/**
 *校验注册会员名是否有效
 * @param value 用户名
 * @returns {Promise<boolean>}
 */
export const validateUsername = async value => {
  try {
    await poll(`/auth/check_username?username=${value}`)
    return true
  } catch (e) {
    return false
  }
}

/**
 * 校验手机号码是否有效
 * @param value 手机号码
 * @returns {Promise<boolean>}
 */
export const validatePhone = async value => {
  try {
    await poll(`/auth/check_phone?phone=${value}&u_plat=${PLATFORM_ID}`)
    return true
  } catch (e) {
    return false
  }
}

/**
 * 校验银行卡号
 * @param value
 * @returns {Promise<boolean>}
 */
export const validateCardNo = async value => {
  try {
    const resp = await poll(`/api/cards/info?card=${value}`, {
      credentials: 'include'
    })
    const { data } = await resp.json()
    // 只有储蓄卡才能通过校验
    if (data.validated && data.cardType === 'DC') {
      return true
    }
  } catch (e) {}
  return false
}

/**
 * 校验启动参数是否合法
 * @param platform
 * @param game
 */
export const validateLaunch = ({ platform, game }) => {
  if (typeof game === 'number') {
    return platform && game.toString()
  }
  return platform && game
}
