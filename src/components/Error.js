/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import React from 'react'
import styled from 'styled-components'

const Layout = styled.div`
  color: red;
`

export const Error = ({ error }) => (
  <Layout>出错啦! {(error && error.message) || '未知错误'}</Layout>
)

export default Error
