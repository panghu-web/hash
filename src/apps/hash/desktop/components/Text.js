/**
 * 文本组件
 */

import React from 'react'
import styled from 'styled-components'
import {
  color,
  space,
  typography,
  variant,
  layout,
  fontSize
} from 'styled-system'
import withActive from 'hoc/withActive'

const Text = styled.p`
  ${space} 
  ${typography} 
  ${color}
  ${layout}
  ${variant({
    prop: 'size',
    variants: {
      xl: { fontSize: 5, lineHeight: 'heading' },
      big: {
        fontSize: 4,
        lineHeight: 'heading'
      },
      md: {
        fontSize: 2
      },
      small: {
        fontSize: 1
      }
    }
  })}
`
Text.defaultProps = {
  fontSize: 'body',
  fontFamily: 'sansSerif'
}

export const Heading = withActive(Text.withComponent('h1'))
Heading.defaultProps = {
  fontSize: 'heading'
}

export const TextHelp = styled.p`
  ${space} 
  ${typography} 
  ${color}
`
TextHelp.defaultProps = {
  color: 'help',
  fontSize: 1,
  lineHeight: 1.2
}

export const CommonSpan = styled.span`
 color:${props =>
   props.active
     ? props.theme.colors.active
     : props.theme.colors['light-silver']};
  ${space} 
  ${typography} 
  ${color}
  ${layout}
  ${fontSize}
  ${variant({
    prop: 'size',
    variants: {
      lg: {
        fontSize: 3
      },
      md: {
        fontSize: 2
      },
      small: {
        fontSize: 1
      }
    }
  })}
`

//登录注册 表单上面label
export const InputLabel = ({ label }) => (
  <CommonSpan color="#aaa" fontSize="1">
    {label}
  </CommonSpan>
)

//个人资料 设置 表头
export const TabHeaderLayout = styled.div`
  width: 100%;
  height: 40px;
  line-height: 40px;
  font-size: 14px;
  box-sizing: border-box;
  color: #333;
`

export default withActive(Text)
