/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import React from 'react'
import styled from 'styled-components'
import { layout, space } from 'styled-system'
import { link } from 'utils'

const Image = styled.img`
  max-width: 100%;
  height: auto;
  vertical-align: middle;
  margin-right: 5px;
  ${layout}
  ${space}
`

export default ({ src, ...props }) => <Image src={link(src)} {...props} />
