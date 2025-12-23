/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import React from 'react'
import MediaQuery from 'react-responsive'

export const MOBILE_QUERY = '(max-width: 500px)'

export const isMobile = () =>
  window.matchMedia ? window.matchMedia(MOBILE_QUERY).matches : false

/* 目前只有两个断点 */

export default ({ Mobile, Desktop }) => props => (
  <MediaQuery maxWidth={1200}>
    {matches => (matches ? <Mobile {...props} /> : <Desktop {...props} />)}
  </MediaQuery>
)
