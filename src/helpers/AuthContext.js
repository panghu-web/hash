/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

/*
 * 全局会员上下文对象
 */

import React from 'react'
import { connect } from 'react-redux'
import api from '../api'
import { showLogin } from 'slices/login'

const AuthContext = React.createContext()

const mapStateToProps = ({ user, platform }) => ({ user, platform })

const AuthProvider = connect(mapStateToProps)(
  ({ user, platform, children, dispatch }) => {
    const value = {
      isAuthenticated: user.isAuthenticated,
      validUser: user.valid,
      user,
      platform,
      dispatch,
      login: data => dispatch(api.user.login(data)),
      showLogin: () => dispatch(showLogin()),
      logout: () => dispatch(api.user.logout())
    }
    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  }
)
const AuthConsumer = AuthContext.Consumer
export { AuthProvider, AuthConsumer }
export default AuthContext
