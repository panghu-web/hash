/*
 * 按钮
 */

import styled from 'styled-components'
import {
  color,
  fontSize,
  space,
  width,
  background,
  layout,
  border,
  variant
} from 'styled-system'

const buttonVariants = variant({
  scale: 'buttons',
  variants: {
    primary: {
      color: '#fff',
      bg: '#FF00CC'
    },
    secondary: {
      color: '#edcc5e',
      bg: 'rgba(255,255,255,0)'
    },
    gray: {
      color: '#fff',
      bg: '#d7d7d7'
    },
    other: {
      color: '#7f7f7f',
      bg: '#d7d7d7'
    },
    border: {
      color: '#d6c89b',
      bg: 'transparent',
      border: '1px solid #d6c89b'
    },
    lightGray: {
      color: '#aaa',
      bg: '#eee'
    }
  }
})

const Button = styled.button`
  border-radius: 5px;
  text-align: center;
  white-space: nowrap;
  ${space};
  ${width};
  ${fontSize};
  ${color};
  ${background};
  ${layout};
  ${border};
  ${buttonVariants};
`

Button.defaultProps = {
  height: '40px',
  width: '100%'
}

export default Button
