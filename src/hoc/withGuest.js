/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import React from 'react'
import { useDispatch } from 'react-redux'
import { loginGuest } from 'slices/user'
import { navigate } from '@reach/router'

/**
 * 游客登陆 - 跳转到试玩页面
 */

const withGuest = Component => props => {
  const dispatch = useDispatch()
  return (
    <Component
      onClick={() => {
        dispatch(loginGuest())
          .then(() => {
            navigate('/demo')
          })
          .catch(() => {
            alert('暂不开发试玩功能')
          })
      }}
      {...props}
    />
  )
}

export default withGuest
