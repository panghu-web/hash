/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import React from 'react'
import styled from 'styled-components'
import withCounter from 'hoc/withCounter'
import { variant, space, typography, color, border } from 'styled-system'
import { LoadingWithText as Loading } from './Loading'
import withAction from 'hoc/withAction'

const buttonSize = variant({
  prop: 'size',
  scale: 'buttonSizes',
  variants: {
    small: {
      fontSize: 'small',
      px: 2,
      py: 1
    },
    medium: {
      fontSize: 'body',
      px: 3,
      py: 2
    },
    large: {
      fontSize: 4,
      px: 4,
      py: 3
    }
  }
})

const buttonVariants = variant({
  scale: 'buttons',
  variants: {
    primary: {
      color: 'white',
      bg: 'blue'
    },
    secondary: {
      color: 'white',
      bg: 'secondary'
    },
    outline: {
      color: 'primary',
      bg: 'transparent',
      boxShadow: 'inset 0 0 2px'
    }
  }
})

/**
 * 按钮
 */
const Button = styled.button`
  border: 0;
  appearance: none;
  display: inline-block;
  text-align: center;
  line-height: inherit;
  text-decoration: none;
  outline: 0;
  font-size: inherit;
  :active {
    box-shadow: 0 3px 0 #d7d7d7;
    top: 3px;
  }
  ${space} ${typography} ${color} ${border}
  ${buttonVariants} ${buttonSize} 
  ${props => props.disabled && 'color: #999'}
`

Button.defaultProps = {
  type: 'button',
  variant: 'primary',
  size: 'medium'
}

export const LoadingButton = ({
  iconProps = { name: 'circle', mr: 1, size: 14 },
  loading = false,
  text = '加载中',
  children,
  ...props
}) => (
  <Button {...props}>
    {loading ? <Loading text={text} iconProps={iconProps} /> : children}
  </Button>
)

export const CounterButton = withCounter(Button)
CounterButton.defaultProps = {
  type: 'button',
  variant: 'outline',
  disabled: true
}

export const GameLaunchButton = withAction({
  Loading: () => <LoadingButton text={'游戏启动中'} loading={true} />
})(Button)

export default Button
