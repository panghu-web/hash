/**
 * 单纯启动游戏组件 已废弃
 */

import React from 'react'
import styled from 'styled-components'
import { debounce } from 'throttle-debounce'

import { launch } from '../slices/game'
import { AuthConsumer } from '../helpers/AuthContext'
import { showLogin } from '../slices/login'
import { showPlatformMaintain } from '../slices/platform'

const DefaultStyle = styled.div`
  padding: 0;
  margin: 0;
  display: inline;
  cursor: pointer;
`

/**
 * 可以启动游戏的高阶组件
 * @param WrappedComponent
 * @param gameProps
 * @param StyledComponent
 * @returns {function(*): *}
 */
const withGameLaunch = (
  WrappedComponent,
  gameProps,
  StyledComponent = DefaultStyle
) => {
  return props => {
    const { game, platform, h5, device } = { ...(gameProps || {}), ...props }
    return (
      <AuthConsumer>
        {({ isAuthenticated, platform: { data: status }, dispatch }) => (
          <StyledComponent
            onClick={debounce(300, () => {
              isAuthenticated
                ? status[platform] && status[platform].maintain
                  ? dispatch(showPlatformMaintain(status[platform]))
                  : dispatch(launch({ game, platform, h5, device })).catch(
                      console.warn
                    )
                : dispatch(showLogin())
            })}
          >
            <WrappedComponent {...props} />
          </StyledComponent>
        )}
      </AuthConsumer>
    )
  }
}

export default withGameLaunch
