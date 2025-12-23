/**
 * 盒子组件
 */

import styled from 'styled-components'
import {
  space,
  layout,
  typography,
  color,
  border,
  shadow,
  variant
} from 'styled-system'

const Box = styled.div`
  box-sizing: border-box;
  margin: 0;
  ${shadow}
  ${space}
  ${layout}
  ${typography}
  ${color}
  ${border}
  ${variant}
`

Box.defaultProps = {
  fontSize: 'body',
  fontFamily: 'sans',
  minWidth: 0
}

export default Box
