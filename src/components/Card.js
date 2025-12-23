/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */
import React, { forwardRef } from 'react'
import Box from './Box'

/**
 * 卡片组件, 有阴影效果
 *
 */

export const Card = forwardRef((props, ref) => (
  <Box ref={ref} variant="card" {...props} />
))

Card.defaultProps = {
  p: 2,
  bg: 'background',
  boxShadow: 'card'
}

export default Card
