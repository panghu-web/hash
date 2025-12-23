/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

/**
 * 启动形式
 */

import PropTypes from 'prop-types'
import { toWindowFeatures, urlencode } from 'utils/utils'
import { validateLaunch } from 'utils/validators'

/**
 * 新建标签跳转
 * @param url
 */
export const newTab = ({ url }) => {
  Object.assign(document.createElement('a'), {
    target: '_blank',
    href: url
  }).click()
}

newTab.propTypes = {
  url: PropTypes.string.isRequired
}

/**
 * 获取启动窗口大小位置属性
 * @returns {{width: number, height: number}}
 */
const getWindowProps = () => {
  const props = {
    height: window.screen.height - 110,
    width: window.screen.width - 90,
    left: 0,
    top: 0
  }
  props.left = (window.screen.width - 30 - props.width) / 2
  props.top = (window.screen.height - props.height) / 2
  return props
}

const defaultFeatures = {
  status: false,
  alwaysRaised: true,
  resizable: true,
  scrollbars: true,
  directories: false,
  location: false,
  titlebar: false,
  toolbar: false,
  menubar: false,
  ...getWindowProps()
}

/**
 * 新窗口启动
 * 有限制，必须同步点击才能触发事件
 * @param url
 * @param features
 * @returns {Window}
 */
export const newWindow = ({ url, features = defaultFeatures }) =>
  window._open(url, '_blank', toWindowFeatures(features))

/**
 * 替换当前url
 * @param replace 是否覆盖当前 history
 * assign:  new document to load
 * replace:  will replace current history, you can't go back
 * @param url
 */
export const replaceLocation = ({ url, replace = false }) =>
  replace ? window.location.replace(url) : window.location.assign(url)

/**
 * 新建表单跳转
 * @param url
 */
export const newRedirect = ({ url: action, method = 'GET' }) => {
  Object.assign(document.createElement('form'), {
    method,
    target: 'print_popup',
    action,
    onsubmit: () => {
      window._open(action, 'print_popup', toWindowFeatures(defaultFeatures))
      return false
    }
  }).onsubmit()
}

newRedirect.propTypes = {
  url: PropTypes.string.isRequired
}

export const launchGame = ({ platform, game, ...params }) => {
  if (validateLaunch({ game, platform })) {
    return newWindow({
      url: `/launch/${platform}/${game}?${urlencode(params)}`
    })
  } else {
    alert(`游戏代码配置不正确,错误代码: ${platform}:${game}`)
  }
}
