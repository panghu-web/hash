/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */
import React from 'react'
import { compose } from 'redux'
import hasData from './hasData'
import hasError from './hasError'
import hasDefault from './hasDefault'
import hasLoader from './hasLoader'
import DefaultError from '../components/Error'
import DefaultLoading from '../components/Loading'

const isContainer = ({
  data,
  Error = DefaultError,
  Loading = DefaultLoading,
  DefaultComponent
}) => WrappedComponent => {
  // extract loading and error, disabled warnings
  const IsContainer = ({ loading, error, ...props }) => (
    <WrappedComponent {...props} />
  )

  return compose(
    hasData(data),
    hasLoader(Loading),
    hasError(Error),
    hasDefault(DefaultComponent)
  )(IsContainer)
}

export default isContainer
