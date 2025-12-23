/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import React from 'react'
import PropTypes from 'prop-types'
import { TextInput, PasswordInput } from './Input'
import { ErrorMessage, Field } from 'formik'

import { Inline } from './Layout'
import { Label } from './Label'
import { ErrorText } from './ErrorText'
import withField from 'hoc/withField'
import { IconInput } from 'components/Form/Input'
import Button from 'components/Button'
import { Stack } from '../Layout'
import Box from 'components/Box'

export const TextField = withField(TextInput)
export const IconInputField = withField(IconInput)
export const PasswordField = withField(PasswordInput)

/**
 * 用户名表单字段
 * @param labelProps
 * @param error
 * @param props
 * @returns {*}
 * @constructor
 */
export const Username = ({ labelProps, error, ...props }) => (
  <Inline {...props}>
    <Field
      name={'username'}
      placeholder={'请输入会员名'}
      component={IconInputField}
    />
    <ErrorMessage name="username" component={ErrorText} />
  </Inline>
)

/**
 * 密码表单字段
 * @param labelProps
 * @param error
 * @param props
 * @returns {*}
 * @constructor
 */
export const Password = ({ labelProps, error, ...props }) => (
  <Inline {...props}>
    <Label {...labelProps}>密码: </Label>
    <Field
      name={'password'}
      placeholder={'请输入密码'}
      component={PasswordField}
    />
    <ErrorMessage name="password" component={ErrorText} />
  </Inline>
)

/**
 * 验证码
 * @param labelProps
 * @param error
 * @param name
 * @param props
 * @param children
 * @returns {*}
 * @constructor
 */
export const Code = ({
  labelProps,
  name = 'code',
  error,
  children,
  ...props
}) => (
  <Stack>
    <Inline {...props}>
      <Button width={60} mr={1} variant={'outline'}>
        +86
      </Button>
      <Field
        mr={2}
        name={name}
        placeholder={'请输入验证码'}
        component={IconInputField}
      />
      {children}
    </Inline>
    <Inline>
      <Box width={60} />
      <ErrorMessage name={name} component={ErrorText} />
    </Inline>
  </Stack>
)

/**
 * 手机号表单字段
 * @param labelProps
 * @param error
 * @param name
 * @param props
 * @returns {*}
 * @constructor
 */
export const Phone = ({ labelProps, name = 'phone', error, ...props }) => (
  <Inline {...props}>
    <Label {...labelProps}>手机: </Label>
    <Field
      name={name}
      placeholder={'请输入11位手机号码'}
      component={TextField}
    />
    <ErrorMessage name={name} component={ErrorText} />
  </Inline>
)

export const InputField = ({
  name,
  label,
  labelProps = { width: 75 },
  Input = TextField,
  ...props
}) => {
  return (
    <Inline>
      <Label {...labelProps}>{label}:</Label>
      <Field name={name} component={Input} {...props} />
      <ErrorMessage name={name} component={ErrorText} />
    </Inline>
  )
}

InputField.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  labelProps: PropTypes.object.isRequired,
  Input: PropTypes.oneOfType([PropTypes.node, PropTypes.func]).isRequired
}

InputField.defaultProps = {
  labelProps: { width: 75 },
  Input: TextField
}
