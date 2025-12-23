/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import React from 'react'
import PropTypes from 'prop-types'
import styled from 'styled-components'
import { space, typography, border, layout } from 'styled-system'
import Icon from '../Icon'
import { Inline } from './Layout'

/**
 * 文本输入控件
 * 正常输入状态， 错误提示
 */
export const TextInput = styled.input` 
  ${layout} ${space} ${typography} ${border}
  ${props => props.error && `border: 1px solid red; color: red;`}
  
  :active, :focus {
    outline: none;
  }
`
TextInput.defaultProps = {
  fontSize: 'body',
  px: 1,
  py: 1
}

/**
 * 密码输入控件
 * @type {function(): *}
 */
export const PasswordInput = styled(TextInput)``

PasswordInput.defaultProps = {
  type: 'password'
}

export default TextInput

const InputGroup = styled(Inline)`
  border: 1px solid ${props => (props.error ? 'red' : '#eee')};
`

// FIXME: clone parent classes
InputGroup.defaultProps = {
  borderRadius: 'default',
  px: 2,
  py: 1
}

/**
 * 带图标前缀的输入框
 * @param InputComponent
 * @param icon
 * @param iconProps
 * @param inputProps
 * @param props
 * @param error
 * @returns {*}
 * @constructor
 */
export const IconInput = ({
  InputComponent = TextInput,
  iconProps = { mr: 2 },
  error = false,
  ...props
}) => (
  <InputGroup error={error}>
    <Icon {...{ name: 'denglu', ...iconProps }} />
    <InputComponent {...{ border: 'none', width: '100%', ...props }} />
  </InputGroup>
)

IconInput.defaultProps = {
  InputComponent: TextInput,
  icon: 'denglu',
  error: false,
  iconProps: {}
}

IconInput.propTypes = {
  InputComponent: PropTypes.oneOfType([PropTypes.node, PropTypes.func])
    .isRequired,
  icon: PropTypes.string.isRequired,
  error: PropTypes.bool,
  iconProps: PropTypes.object
}
