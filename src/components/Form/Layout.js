/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import styled from 'styled-components'
import { border, typography } from 'styled-system'
import Flex from '../Flex'

/**
 * 表单布局组件
 */

export const Inline = styled(Flex)`
  ${typography}
  ${border}
  align-items: center;
`

export const Stack = styled(Flex)`
  flex-direction: column;
`

export default Inline
