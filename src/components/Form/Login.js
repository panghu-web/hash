/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

/**
 * 登陆表单
 */

import React from 'react'
import PropTypes from 'prop-types'
import { Inline } from './Layout'
import Space from '../Space'
import { LoadingButton as Button } from '../Button'
import { LoginSchema } from 'schema/user'
import { Password, Phone, Username } from './Field'

import { Form } from 'formik'
import { withLogin } from 'hoc/withLogin'
import { Code } from 'components/Form/Field'
import { PhoneLoginSchema } from 'schema/login'

export const LoginInline = ({
  isSubmitting,
  handleSubmit,
  labelProps = { width: 50 },
  loading = false,
  errors = {},
  error: exception // remote exception
}) => (
  <Form onSubmit={handleSubmit}>
    <Inline>
      <Space mx={1}>
        <Username error={errors.username} labelProps={labelProps} />
        <Password error={errors.password} labelProps={labelProps} />
        <Button loading={loading} disabled={isSubmitting} type={'submit'}>
          登陆
        </Button>
      </Space>
    </Inline>
  </Form>
)
const loginProps = {
  errors: PropTypes.object.isRequired,
  handleSubmit: PropTypes.func.isRequired,
  isSubmitting: PropTypes.bool.isRequired,
  labelProps: PropTypes.object,
  loading: PropTypes.bool.isRequired,
  values: PropTypes.object.isRequired
}

LoginInline.propTypes = loginProps

export const PhoneLoginInline = ({
  isSubmitting,
  handleSubmit,
  labelProps = { width: 50 },
  loading = false
}) => (
  <Form onSubmit={handleSubmit}>
    <Inline>
      <Space mx={1}>
        <Phone labelProps={labelProps} />
        <Code labelProps={labelProps} />
        <Button loading={loading} disabled={isSubmitting} type={'submit'}>
          登陆
        </Button>
      </Space>
    </Inline>
  </Form>
)

export const PhoneLoginForm = withLogin({
  initialValues: { phone: '', code: '' },
  validationSchema: PhoneLoginSchema,
  next: 'loginPhone',
  onSuccess: () => {
    alert('成功')
  }
})(PhoneLoginInline)

export const LoginForm = withLogin({
  initialValues: { username: '', password: '' },
  validationSchema: LoginSchema,
  onSuccess: () => {
    alert('成功')
  }
})(LoginInline)
