/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import React from 'react'
import PropTypes from 'prop-types'
import { LoadingWithText } from 'components/Loading'
import { Error as DefaultError } from 'components/Error'
import useData from 'hooks/useData'
import isContainer from 'hoc/isContainer'

/**
 * 发起api请求，携带数据返回的高级组件
 * @param action
 * @param params
 * @param Error 错误组件
 * @param Loading 加载组件
 * @param DefaultComponent 默认数据为空组件
 * @returns {function(*=): function(*): *}
 */
const withData = ({
  action,
  Error = DefaultError,
  Loading = LoadingWithText,
  DefaultComponent,
  ...params
}) => WrappedComponent => {
  const Component = isContainer({
    Error,
    Loading,
    DefaultComponent: DefaultComponent || WrappedComponent
  })(WrappedComponent)
  return props => {
    const [{ data }, loading, error] = useData({ action, ...params })
    const hasError = Boolean(error)
    return (
      <Component
        data={data}
        loading={loading}
        hasError={hasError}
        error={error}
        {...props}
      />
    )
  }
}

withData.propTypes = {
  action: PropTypes.string.isRequired,
  params: PropTypes.object
}

export default withData
