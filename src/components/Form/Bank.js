/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import React from 'react'
import PropTypes from 'prop-types'
import { ErrorMessage, Field } from 'formik'
import { Inline } from 'components/Form/Layout'
import { Label } from 'components/Form/Label'
import { ErrorText } from 'components/Form/ErrorText'
import { TextField } from 'components/Form/Field'
import Text from 'components/Text'
import Box from 'components/Box'
import BankSelect from 'components/Form/BankSelect'

/**
 * 银行存款表单
 */

/**
 * 开户名
 */
export const OpenNameField = ({ labelProps, error, ...props }) => (
  <Inline {...props}>
    <Label {...labelProps}>开户名: </Label>
    <Field name={'open_name'} component={TextField} />
    <ErrorMessage name="open_name" component={ErrorText} />
  </Inline>
)

/**
 * 开户行
 */
export const OpenBankField = ({
  name = 'open_bank',
  labelProps = { width: 75 },
  error,
  ...props
}) => (
  <Inline>
    <Label {...labelProps}>开户银行: </Label>
    <Box width={300}>
      <BankSelect
        theme={theme => ({ ...theme, borderRadius: 4 })}
        name={name}
        {...props}
      />
    </Box>
    <ErrorMessage name={name} component={ErrorText} />
  </Inline>
)

/**
 * 支行
 */
export const SubBankField = ({ labelProps, error, ...props }) => (
  <Inline {...props}>
    <Label {...labelProps}>开户银行: </Label>
    <Field name={'sub_bank'} component={TextField} />
    <ErrorMessage name="sub_bank" component={ErrorText} />
  </Inline>
)

/**
 * 账户
 */
export const AccountField = ({ labelProps, error, ...props }) => (
  <Inline {...props}>
    <Label {...labelProps}>账户: </Label>
    <Field name={'account'} component={TextField} />
    <ErrorMessage name="account" component={ErrorText} />
  </Inline>
)

/**
 * 渠道ID
 */

export const ChannelField = () => (
  <Field name={'channel_id'} component={TextField} type={'hidden'} />
)

/**
 * 收款ID
 */

export const PayeeField = () => (
  <Field name={'payee_id'} component={TextField} type={'hidden'} />
)

/**
 * 活动ID
 */

export const JobField = () => (
  <Field name={'job_id'} component={TextField} type={'hidden'} />
)

/**
 * 银行卡末6位数字
 */

export const Last6Field = ({ labelProps, error, className = '', ...props }) => (
  <Inline className={className}>
    <Label {...labelProps}>卡号末6位: </Label>
    <Field name={'last_6'} component={TextField} />
    <ErrorMessage name="last_6" component={ErrorText} />
  </Inline>
)

/**
 * 备注信息 - 历史原因变成了银行卡？？？
 * @param labelProps
 * @param error
 * @param props
 * @returns {*}
 * @constructor
 */
export const Description = ({ labelProps, error, ...props }) => (
  <Inline {...props}>
    <Label {...labelProps}>开户行: </Label>
    <Field name={'description'} component={TextField} />
    <ErrorMessage name="description" component={ErrorText} />
  </Inline>
)

/**
 * 存款金额字段
 * @param labelProps
 * @param name
 * @param error
 * @param props
 * @returns {*}
 * @constructor
 */
export const AmountField = ({
  labelProps,
  name = 'amount',
  error,
  ...props
}) => (
  <Inline {...props}>
    <Label {...labelProps}>金额: </Label>
    <Field name={name} component={TextField} />
    <ErrorMessage name={name} component={ErrorText} />
  </Inline>
)

/**
 * 存款金额提示
 */
export const AmountHint = ({ labelProps, value, rate }) => (
  <Inline>
    <Box width={labelProps.width} />
    <Text variant={'small'} style={{ padding: '3% 0' }}>
      实际到账金额:
      <Text variant={'small'} color={'golds.4'} style={{ display: 'inline' }}>
        ¥{(Number(value) * (1 + rate)).toFixed(2)}
      </Text>
      元
    </Text>
  </Inline>
)
AmountHint.propTypes = {
  value: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
  rate: PropTypes.number.isRequired,
  labelProps: PropTypes.object.isRequired
}
