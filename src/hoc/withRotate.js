/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import React from 'react'
import { Rotate } from '../animations/rotate'

export default WrappedComponent => ({ spin, ...props }) =>
  spin ? (
    <Rotate>
      <WrappedComponent {...props} />
    </Rotate>
  ) : (
    <WrappedComponent {...props} />
  )
