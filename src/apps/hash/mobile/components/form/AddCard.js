/**
 *
 * 添加银行卡中各种表单
 */

import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { Field, ErrorMessage } from 'formik'
import { useDispatch } from 'react-redux'
import hasData from 'hoc/hasData'
import bankData from 'data/bank'
import provData from 'data/prov'
import withField from 'hoc/withField'
import { fetchCardInfo } from 'slices/card'
import { normalizeAddress } from 'utils'
import Picker from '../Picker'
import { Input } from '../Input'
import { AroundFlex } from '../Flex'
import { CommonSpan } from '../Text'

const InputText = styled(Input)`
  height: 40px;
  flex: 1;
  padding: 0 10px 0 80px;
  border-radius: 6px;
  box-sizing: border-box;
  font-size: 12px;
  color: #333;
  background-color: transparent;
  border: 1px solid #ccc;
  ::placeholder {
    color: #aaa;
  }
  &:focus {
    border: 1px solid ${p => p.theme.colors.active};
  }
`
const ItemLayout = styled(AroundFlex)`
  width: 100%;
  height: 40px;
  position: relative;
  margin-bottom: 15px;
`
const Label = styled(CommonSpan)`
  width: 70px;
  height: 40px;
  line-height: 40px;
  position: absolute;
  z-index: 2;
  top: 0;
  left: 10px;
`
const ErrorText = styled.div`
  color: red;
  font-size: 12px;
  position: absolute;
  left: 80px;
  top: 41px;
`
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

const TextField = withField(InputText)

const Item = ({ title, name, ...props }) => (
  <ItemLayout>
    <Label color="#7f7f7f" fontSize="12px">
      {title}
    </Label>
    <Field name={name} component={TextField} {...props} />
    <ErrorMessage name={name} component={ErrorText} />
  </ItemLayout>
)

/**
 * 资金密码表单
 */

export const AmountPassword = ({ ...props }) => (
  <Item
    title="资金密码"
    placeholder="请输入4-6位数字资金密码"
    type="password"
    name={'pass1'}
    {...props}
  />
)

/**
 * 确认密码表单
 */

export const ConfirmPassword = () => (
  <Item
    title="确认密码"
    placeholder="请确认资金密码"
    type="password"
    name={'pass2'}
  />
)

/**
 * 持卡人表单
 */

export const UserName = ({ real_name }) => (
  <Item
    title="持卡人姓名"
    placeholder="请输入持卡人姓名"
    name={'name'}
    readOnly={real_name ? true : false}
  />
)

/**
 * 银行卡号表单
 */
const AccountField = withCardInfo({ validateOnBlur: true })(Item)

export const CardNumber = ({ setFieldValue, errors, ...props }) => (
  <AccountField
    value={props.values.account}
    title="银行卡号"
    placeholder="请输入银行卡号"
    name={'account'}
    onBankInfoChange={({ loading, data, error }) => {
      //
      // 数据必须准备好，才能设置联动组件的值
      if (!loading && !error && data) {
        // 通过 schema 已做了校验
        if (!errors.account) {
          setFieldValue('open_bank', data.bank)
          setFieldValue(
            'prov',
            normalizeAddress(data.province, provData) || '北京'
          )
          setFieldValue('sub_bank', data.city ? data.city + '支行' : '北京支行')
          setFieldValue('city', data.city)
        }
      }
    }}
    {...props}
  />
)

/**
 * 开户行表单
 */

const parseBankData = bankData =>
  Object.keys(bankData)
    .map(code => ({
      value: code,
      label: bankData[code]
    }))
    .reduce((acc, i) => acc.concat([i]), [])

const bankOptions = parseBankData(bankData)

const Bank = ({ data, setFieldValue, values }) => {
  const [value, setValue] = useState('')
  useEffect(() => {
    values && values.open_bank && setValue(values.open_bank || 'ICBC')
  }, [values])
  return (
    <ItemLayout>
      <Label color="#7f7f7f" fontSize="12px">
        开户行
      </Label>
      <Picker
        data={data}
        handClick={value => {
          setFieldValue('open_bank', value)
        }}
        value={value && [value]}
      />
      <ErrorMessage name={'open_bank'} component={ErrorText} />
    </ItemLayout>
  )
}

export const OpenBank = hasData(bankOptions)(Bank)

/**
 * 请选择省
 */

export const Province = ({ ...props }) => {
  return <Item title="省份" placeholder="请输入省市" name={'prov'} {...props} />
}

/**
 * 请选择市
 */

export const City = ({ handleChange }) => {
  return (
    <Item
      title="城市"
      onChange={e => {
        handleChange(e.target.value)
      }}
      placeholder="请输入市"
      name={'city'}
    />
  )
}

/**
 * 银行卡号表单
 */

export const SubBank = ({ ...props }) => (
  <Item
    title="支行信息"
    placeholder="请输入支行名称"
    name={'sub_bank'}
    {...props}
  />
)
