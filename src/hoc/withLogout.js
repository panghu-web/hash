/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

/**
 * 登出高阶组件
 */

import React from 'react'
import { useDispatch } from 'react-redux'
import { logout } from 'slices/user'
import { reset } from 'slices/agent'
import { deleteDomainCookies, clearLocalStorageByRegex } from 'utils'
import { clearRecharge } from 'slices/recharge'
import { navigate } from '@reach/router'
// import { navigate } from '@reach/router'

const withLogout = WrappedComponent => props => {
  const dispatch = useDispatch()
  return (
    <WrappedComponent
      {...props}
      onClick={() => {
        dispatch(logout())
          .then(() => {
            dispatch(reset())
            dispatch(clearRecharge())
            clearLocalStorageByRegex(
              /TrendChart|ChaseNumberCode|GAME|GROUP|PAGE_TAB|historySelectedData|HashLotteryShopCart/
            )
            props.handleSuccess && props.handleSuccess()
            props.onClick && props.onClick()
            deleteDomainCookies()
          })
          .catch(console.warn)
          .finally(() => {
            navigate('/')
          })
      }}
    />
  )
}

export default withLogout
