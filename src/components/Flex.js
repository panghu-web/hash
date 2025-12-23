/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

/**
 * 盒子组件
 */

import styled from 'styled-components'
import {
  space,
  layout,
  typography,
  color,
  flexbox,
  border
} from 'styled-system'

const Flex = styled.div`
  display: flex;
  box-sizing: border-box;
  margin: 0;
  min-width: 0;
  ${border}
  ${space}
  ${layout}
  ${typography}
  ${color}
  ${flexbox}
`

export default Flex
