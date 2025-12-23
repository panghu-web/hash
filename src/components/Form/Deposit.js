/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import React from 'react'
import PropTypes from 'prop-types'
import { Form } from 'formik'
import { Stack } from 'components/Form/Layout'
import Text from 'components/Text'
import Space from 'components/Space'
import { LoadingButton as Button } from 'components/Button'
import withRecharge from 'hoc/withRecharge'
import {
  DepositSchema,
  amountRange,
  wxToPhoneSchema,
  newBankSchema,
  chatSchema,
  BankDepositSchema,
  BankInfoSchema,
  AlipayCccountSchema,
  UsdtSchema
} from 'schema/deposit'
import {
  AmountField,
  AmountHint,
  ChannelField,
  JobField,
  Last6Field,
  OpenBankField,
  OpenNameField,
  PayeeField
} from 'components/Form/Bank'
import JobList from 'components/Form/Job'
import AmountSelect from 'components/AmountSelect'
import Debug from 'components/Debug'

/**
 * 存款表单
 */

/**
 * 银行卡存款信息
 * @param isSubmitting
 * @param handleSubmit
 * @param labelProps
 * @param loading
 * @param values 表单值
 * @param setFieldValue 设置表单字段值
 * @param errors
 * @param channel 存款渠道
 * @returns {*}
 * @constructor
 */
export const BankDepositForm = ({
  isSubmitting,
  handleSubmit,
  labelProps = { width: '70px' },
  loading = false,
  values,
  setFieldValue,
  errors,
  channel
}) => (
  <Form onSubmit={handleSubmit}>
    <Debug {...values} />
    <Stack>
      <ChannelField />
      <PayeeField />
      <JobField />
      <Space my={1}>
        <OpenBankField
          value={values.description}
          handleChange={value => {
            setFieldValue('description', value)
          }}
          name="description"
          error={errors.description}
          labelProps={labelProps}
        />
        <Last6Field error={errors.last_6} labelProps={labelProps} />
        <OpenNameField error={errors.open_name} labelProps={labelProps} />
        <AmountSelect
          channel={channel}
          handleClick={value => setFieldValue('amount', value)}
        />
        <AmountField error={errors.amount} labelProps={labelProps} />
        <AmountHint
          labelProps={labelProps}
          value={values.amount}
          rate={0.015}
        />
        <JobList
          value={values.job_id}
          handleChange={({ value, checked }) => {
            checked
              ? setFieldValue('job_id', value)
              : setFieldValue('job_id', 0)
          }}
        />
      </Space>
      <Button loading={loading} disabled={isSubmitting} type={'submit'}>
        下一步
      </Button>
    </Stack>
  </Form>
)

/**
 * 普通存款订单， 只需要输入存款金额即可
 * @param isSubmitting
 * @param handleSubmit
 * @param labelProps
 * @param loading
 * @param errors
 * @param values
 * @param channel
 * @param setFieldValue 设置表单字段值
 * @returns {*}
 * @constructor
 */
export const DepositForm = ({
  isSubmitting,
  handleSubmit,
  labelProps = { width: '70px' },
  loading = false,
  values,
  setFieldValue,
  channel,
  errors
}) => {
  return (
    <Form onSubmit={handleSubmit}>
      <Debug {...values} />
      <ChannelField />
      <PayeeField />
      <JobField />
      <Stack>
        <AmountSelect
          channel={channel}
          handleClick={value => {
            setFieldValue('amount', value)
          }}
        />
        <AmountField error={errors.amount} labelProps={labelProps} />
        <AmountHint rate={0.01} value={values.amount} labelProps={labelProps} />
        <JobList
          value={values.job_id}
          handleChange={({ value, checked }) => {
            checked
              ? setFieldValue('job_id', value)
              : setFieldValue('job_id', 0)
          }}
        />
        <Button loading={loading} disabled={isSubmitting} type={'submit'}>
          下一步
        </Button>
      </Stack>
    </Form>
  )
}

/**
 * 银行卡存款表单
 */
export const renderBankDepositForm = DepositForm => ({
  channel,
  payee,
  ...props
}) =>
  withRecharge({
    initialValues: {
      job_id: 0,
      channel_id: channel.id,
      payee_id: payee.id,
      last_6: '', // 银行卡末位六位
      open_name: '', // 会员账户名
      description: 'ICBC', // 开户名
      amount: Number(channel.amount_min) || Number(100)
    },
    validationSchema: getValidationSchema({ type: channel.pay_method, payee }),
    onSuccess: () => {
      alert('存款成功 -> 下一步')
    },
    onError: () => {},
    channel,
    payee,
    ...props
  })(DepositForm)

renderBankDepositForm.propTypes = {
  // channel: PropTypes.object.isRequired,
  // payee: PropTypes.object.isRequired
}

const schemas = {
  bank_info: BankInfoSchema,
  bank: BankDepositSchema,
  ebank: BankDepositSchema,
  alipay_account: AlipayCccountSchema,
  wx_phone: wxToPhoneSchema,
  new_bank: newBankSchema,
  chat: chatSchema,
  usdt: UsdtSchema,
  o_usdt: UsdtSchema
}

/**
 * 获取校验表单的schema
 * @param type
 * @param payee
 */
export const getValidationSchema = ({ type, payee }) => {
  const schema = schemas[type] || DepositSchema
  // TODO 固定输入
  // 固定输入
  if (payee.fixed) {
    return schema({ amount: amountRange(payee.amount_min, payee.amount_max) })
    // 自由输入
  } else {
    return schema({ amount: amountRange(payee.amount_min, payee.amount_max) })
  }
}
/**
 * 默认存款表单 - 只有一个默认的存款金额字段
 */
export const renderDefaultDepositForm = DepositForm => ({
  channel,
  payee,
  ...props
}) =>
  withRecharge({
    initialValues: {
      job_id: 0,
      channel_id: channel.id,
      payee_id: payee.id,
      amount: Number(channel.amount_min) || Number(100)
    },
    validationSchema: getValidationSchema({ type: channel.pay_method, payee }),
    channel,
    payee,
    ...props
  })(DepositForm)

renderDefaultDepositForm.propTypes = {
  channel: PropTypes.object.isRequired,
  payee: PropTypes.object.isRequired
}

export const selectPayee = channel => (channel.payees ? channel.payees[0] : {})

/*
 *
 * 跳转客服链接
 *
 */
const DefaultVipLink = ({ handleClick, ...props }) => (
  <div>
    <Text>当充值系统不稳定时，推荐使用VIP通道。</Text>
    <Button
      onClick={() => {
        handleClick && handleClick(props)
      }}
    >
      前去VIP通道
    </Button>
  </div>
)

const VipLink = ({ ...props }) => {
  const Component = props.component || DefaultVipLink
  const openVipLink = props => {
    window._open(props.channel.vip_redirect, '_blank')
  }
  return <Component handleClick={openVipLink} {...props} />
}

/**
 * 渲染存款表单
 * @param forms {BankDepositForm 银行卡表单组件, DepositForm 普通收款表单组件}
 */
export const renderDepositForm = forms => {
  const BankDepositForm = withRecharge(forms.BankDepositForm)
  const DepositForm = withRecharge(forms.DepositForm)
  const WxtoPhoneForm = withRecharge(forms.WxtoPhoneForm)
  const NewBankForm = withRecharge(forms.NewBankForm)
  const ChatForm = withRecharge(forms.ChatForm)
  const AccountDepositForm = withRecharge(forms.AccountDepositForm)
  const UsdtForm = withRecharge(forms.UsdtForm)
  const BankInfo = withRecharge(forms.BankInfoForm || forms.DepositForm)
  const UsdtOnlineForm = withRecharge(forms.UsdtOnlineForm || forms.DepositForm)

  const maps = {
    bank: BankDepositForm,
    ebank: BankDepositForm,
    default: DepositForm,
    wx_phone: WxtoPhoneForm,
    new_bank: NewBankForm,
    chat: ChatForm,
    alipay_account: AccountDepositForm,
    usdt: UsdtForm,
    bank_info: BankInfo,
    o_usdt: UsdtOnlineForm
  }
  return ({ channel, ...props }) => {
    const payee = selectPayee(channel)
    if (!channel.pay_method) {
      return null
    }
    if (channel.pay_method === 'link') {
      return <VipLink channel={channel} component={forms.VipLink} />
    }
    if (channel.pay_method === 'bochat_link') {
      const Com = forms.BochatLink
      return Com ? <Com channel={channel} /> : null
    }

    // FIXME 应取值 channel.grants
    // const bonusRatio = (channel.online ? Number(1.0) : Number(1.5)) / 100
    const Form = maps[channel.pay_method] || maps.default
    return (
      <Form
        validationSchema={getValidationSchema({
          type: channel.pay_method,
          payee
        })}
        channel={channel}
        payee={payee}
        {...props}
      />
    )
  }
}

renderDepositForm.propTypes = {
  forms: PropTypes.shape({
    BankDepositForm: PropTypes.oneOfType([PropTypes.node, PropTypes.func])
      .isRequired,
    DepositForm: PropTypes.oneOfType([PropTypes.node, PropTypes.func])
      .isRequired
  })
}

export default renderDepositForm
