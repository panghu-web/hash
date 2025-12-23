/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */
import branch from './branch'
import hasProps from './hasProps'
import DefaultLoading from '../components/Loading'
import React from 'react'

const hasLoader = (Loading = DefaultLoading) => WrappedComponent => {
  const HasLoader = props =>
    Loading ? (
      branch(
        props.loading,
        hasProps({ message: props.loadingMessage })(Loading),
        WrappedComponent
      )(props)
    ) : (
      <WrappedComponent {...props} />
    )

  return HasLoader
}

export default hasLoader
