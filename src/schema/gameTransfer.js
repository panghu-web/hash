/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

/**
 * 游戏转账
 */

import walletData from '../data/wallet.json'
import * as Yup from 'yup'

const walletOptions = Object.keys(
  walletData.wallet.reduce((acc, x) => {
    acc[x.platform] = null
    return acc
  }, {})
)

const wallet = Yup.string().oneOf(walletOptions)

export const amount = Yup.number()
  .typeError('无效的金额')
  .required('金额不能为空')
  .integer('存款金额必须是整数')
  .positive('存款金额必须是大于0的整数')

export const GameTransferSchema = Yup.object().shape({
  src: wallet,
  dst: wallet,
  amount: amount
})
