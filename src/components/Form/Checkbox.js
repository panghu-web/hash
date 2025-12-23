/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import styled from 'styled-components'
import { space, typography, border, layout } from 'styled-system'
import withField from 'hoc/withField'
import TextInput from 'components/Form/Input'

export const Checkbox = styled(TextInput)` 
  ${layout} ${space} ${typography} ${border}
  ${props => props.error && `border: 1px solid red; color: red;`}
`

Checkbox.defaultProps = {
  type: 'checkbox',
  fontSize: 'body',
  px: 1,
  py: 1
}

export default withField(Checkbox)
