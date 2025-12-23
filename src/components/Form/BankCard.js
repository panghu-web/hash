/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { TextInput } from './Input'
import { createCard, fetchCardInfo } from 'slices/card'
import { connect, useDispatch } from 'react-redux'
import { Stack } from 'components/Form/Layout'
import provData from 'data/prov'
import { Form, withFormik } from 'formik'
import { InputField } from 'components/Form/Field'
import Space from 'components/Space'
import { OpenBankField } from 'components/Form/Bank'
import Button from 'components/Button'
import { AddressForm } from 'components/Form/Address'
import { normalizeProv } from 'utils'
import { CardSchema } from 'schema'

/**
 * 银行卡输入控件
 */
export const CardNoInput = styled(TextInput)``
CardNoInput.defaultProps = {}

export const CardNoField = () => <InputField label={'银行卡号'} />

/**
 * 银行卡信息高阶组件 - 通过银行卡表单字段， 自动校验银行卡， 并获取卡片归属信息 (所属银行，开户地区)
 * @param validateOnChange
 * @param validateOnBlur
 * @returns {function(*): function({name: *, value?: *, onBankInfoChange: *, [p: string]: *}): *}
 */
export const withCardInfo = ({
  validateOnChange = false,
  validateOnBlur = true
}) => Field => ({ name, value, onBankInfoChange, ...props }) => {
  const [card, setCard] = useState(value)
  const initialBankInfo = { loading: false, data: null, error: null }
  const [bankInfo, setBankInfo] = useState(initialBankInfo)
  const [validate, setValidate] = useState(false)
  const dispatch = useDispatch()

  const onCardUpdate = () => {
    if (validate) {
      setValidate(false)
      setBankInfo({ ...initialBankInfo, loading: true })
      dispatch(fetchCardInfo(card))
        .then(({ data }) => {
          setBankInfo({ loading: false, error: null, data })
        })
        .catch(error => {
          setBankInfo({ loading: false, error, data: null })
        })
    }
  }

  useEffect(onCardUpdate, [validate])
  useEffect(() => {
    onBankInfoChange(bankInfo)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bankInfo.loading])

  const handleChange = e => {
    setCard(e.target.value)
    if (validateOnChange) {
      setValidate(true)
    }
  }

  const handleBlur = () => {
    if (validateOnBlur) {
      setValidate(true)
    }
  }

  return (
    <Field
      name={name}
      value={value}
      bankInfo={bankInfo}
      onChange={handleChange}
      onBlur={handleBlur}
      {...props}
    />
  )
}

/**
 * 银行卡账户字段
 * @type {function({name: *, value?: *, onBankInfoChange: *, [p: string]: *}): *}
 */
export const AccountField = withCardInfo({ validateOnBlur: true })(InputField)

/**
 * 银行卡归属地联动字段
 * @type {function(*): function(*): *}
 */

const mapStateToProps = ({ card }) => ({
  loading: card.loading,
  error: card.error
})

const mapDispatchToProps = dispatch => ({
  create: values => dispatch(createCard(values))
})

const withBankCard = ({
  initialValues,
  validationSchema,
  onReady,
  onSuccess,
  onError,
  next = 'create'
}) => WrappedForm => {
  const FormComponent = withFormik({
    mapPropsToValues: () => initialValues,
    validateOnChange: false,
    validationSchema,
    handleSubmit: (values, { setFieldError, setSubmitting, props }) => {
      onReady && onReady({ props, values })
      props[next](values)
        .then(({ data }) => {
          onSuccess && onSuccess(data)
        })
        .catch(error => {
          const msg = error ? error.message : '卡号不合法'
          if (msg.includes('密码')) {
            setFieldError('pass1', msg)
          } else {
            setFieldError('account', msg)
          }
          onError && onError(props.error)
        })
        .finally(() => setSubmitting(false))
    }
  })(WrappedForm)
  return connect(mapStateToProps, mapDispatchToProps)(FormComponent)
}

export const BankCardForm = ({
  setFieldValue,
  errors,
  handleSubmit,
  values,
  isSubmitting
}) => (
  <Form onSubmit={handleSubmit}>
    <Stack>
      <Space my={1}>
        <InputField label={'资金密码'} name={'pass1'} type={'password'} />
        <InputField label={'确认密码'} name={'pass2'} type={'password'} />
        <InputField label={'持卡人'} name={'name'} />

        <AccountField
          label={'银行账号'}
          name={'account'}
          onBankInfoChange={({ loading, data, error }) => {
            // 数据必须准备好，才能设置联动组件的值
            if (!loading && !error && data) {
              // 通过 schema 已做了校验
              if (!errors.account) {
                setFieldValue('open_bank', data.bank)
                setFieldValue(
                  'prov',
                  normalizeProv(data.province, provData) || '北京'
                )
                setFieldValue('city', data.city)
              }
            }
          }}
        />
        <OpenBankField
          label={'开户行'}
          value={values.open_bank}
          handleChange={value => {
            setFieldValue('open_bank', value)
          }}
          name={'open_bank'}
        />
        <AddressForm
          city={values.city}
          prov={values.prov}
          onCityChange={value => {
            setFieldValue('city', value)
          }}
          onProvChange={value => {
            setFieldValue('prov', value)
          }}
        />
        <InputField label={'支行信息'} name={'sub_bank'} />
        <Button type={'submit'} disabled={isSubmitting}>
          提交
        </Button>
      </Space>
    </Stack>
  </Form>
)

export default withBankCard({
  initialValues: {
    pass1: '',
    pass2: '',
    city: '北京',
    prov: '北京',
    open_bank: 'BOC',
    account: '',
    sub_bank: '',
    name: ''
  },
  onSuccess: values => {
    // console.log(values)
  },
  validationSchema: CardSchema
})(BankCardForm)
