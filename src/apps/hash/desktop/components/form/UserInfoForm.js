/**
 * 用户信息界面表单
 */

import React, { useState } from 'react'
import styled from 'styled-components'
import { Field } from 'formik'
import withField from 'hoc/withField'
import { Input as BasicInput } from '../Input'
import { BetweenFlex } from '../Flex'
import DatePicker from '../DatePicker'
import Icon from '../IconFont'
import { formatDate } from 'utils/timezone'
const InputItemLayout = styled(BetweenFlex)`
  height: 44px;
  border-bottom: 1px solid #f8f8f8;
`
const Label = styled.div`
  min-width: 84px;
  line-height: 44px;
  color: ${p => p.theme.colors['light-silver']};
  font-size: 12px;
`
const Input = styled(BasicInput)`
  ::placeholder {
    text-align: left;
    color: ${p => p.theme.colors.silver};
    font-size: 12px;
  }
  width: 100%;
`

/**
 * 生日表单
 */
const InputField = withField(Input)
export const Birthday = ({ birthday, setFieldValue }) => {
  return (
    <div>
      {birthday ? (
        <InputItemLayout>
          <Label>生日</Label>
          <Field
            readOnly={birthday ? true : false}
            name={'birthday'}
            component={InputField}
            style={{
              color: '#7f7f7f',
              fontSize: '12px',
              textAlign: 'right'
            }}
          />
        </InputItemLayout>
      ) : (
        <InputItemLayout>
          <DatePicker
            handClick={value => setFieldValue('birthday', formatDate(value))}
          />
          <Icon
            className="icon-return"
            style={{ color: '#4f4f4f', fontSize: '14px' }}
          />
        </InputItemLayout>
      )}
    </div>
  )
}

/**
 * 微信号表单
 */
export const Wechat = ({ wechatValue }) => {
  const [wechat, setWechat] = useState('left')
  return (
    <InputItemLayout>
      <Label>微信号</Label>
      <Field
        readOnly={wechatValue ? true : false}
        onBlur={() => setWechat('right')}
        onFocus={() => setWechat('left')}
        name={'wechat'}
        component={InputField}
        placeholder={'请输入微信号'}
        style={{
          color: wechatValue ? '#7F7F7F' : '#D9C795',
          fontSize: '12px',
          textAlign: wechatValue ? 'right' : wechat
        }}
      />
    </InputItemLayout>
  )
}

/**
 * QQ号表单
 */

export const QQ = ({ qqValue }) => {
  const [qq, setQq] = useState('left')
  return (
    <InputItemLayout>
      <Label>QQ</Label>
      <Field
        readOnly={qqValue ? true : false}
        onBlur={() => setQq('right')}
        onFocus={() => setQq('left')}
        name={'qq'}
        component={InputField}
        placeholder={'请输入QQ号'}
        style={{
          color: qqValue ? '#7F7F7F' : '#D9C795',
          fontSize: '12px',
          textAlign: qqValue ? 'right' : qq
        }}
      />
    </InputItemLayout>
  )
}

/**
 * address号表单
 */

export const Address = ({ addressValue }) => {
  const [address, setAddress] = useState('left')
  return (
    <InputItemLayout>
      <Label>地址</Label>
      <Field
        // readOnly={addressValue ? true : false}
        onBlur={() => setAddress('right')}
        onFocus={() => setAddress('left')}
        name={'address'}
        component={InputField}
        placeholder={'请输入地址'}
        style={{
          color: addressValue ? '#7F7F7F' : '#D9C795',
          fontSize: '12px',
          textAlign: addressValue ? 'right' : address
        }}
      />
    </InputItemLayout>
  )
}
