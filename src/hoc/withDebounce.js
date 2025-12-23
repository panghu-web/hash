/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import React from 'react'

import { debounce } from 'throttle-debounce'

const withDebounce = (WrappedComponent, delay = 300) => ({
  onClick,
  ...props
}) => <WrappedComponent onClick={debounce(delay, onClick)} {...props} />

export default withDebounce
