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
import { space, layout, typography, color, grid } from 'styled-system'

const Grid = styled.div`
  ${space}
  ${layout}
  ${typography}
  ${color}
  ${grid}
`

Grid.defaultProps = {
  display: 'grid',
  fontSize: 'body',
  fontFamily: 'sans',
  m: 0,
  minWidth: 0
}

export default Grid
