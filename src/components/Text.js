/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import styled from 'styled-components'
import { color, fontSize, space, typography, variant } from 'styled-system'

const Text = styled.div`
  margin: 0;
  padding: 0;
  ${color}
  ${space}
  ${typography}
  ${variant({
    variants: {
      heading: {
        fontFamily: 'sans',
        lineHeight: 'heading',
        fontWeight: 'heading'
      },
      body: {
        fontFamily: 'sans',
        fontSize: 'body',
        lineHeight: 'body',
        fontWeight: 'body'
      },
      small: {
        fontFamily: 'sans',
        fontSize: 'small',
        lineHeight: 'body',
        fontWeight: 'body'
      },
      caps: {
        textTransform: 'uppercase',
        letterSpacing: '0.1em'
      }
    }
  })}
  ${fontSize}

`

Text.defaultProps = {
  color: 'primary',
  variant: 'body',
  fontSize: '16px'
}

export default Text
