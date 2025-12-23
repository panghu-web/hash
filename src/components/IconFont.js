/**
 * 字体图标
 * super：36px 用于首页中间导航栏
 * 中等字体：24px  用于底部导航栏
 *
 */
import React from 'react'
import styled from 'styled-components'
import { color, space, typography, variant } from 'styled-system'
import 'assets/font/iconfont.css'
import 'assets/font/iconfont2/iconfont.css'

const Icon = styled.i.attrs({
  className: 'iconfont'
})`
    ${space} 
    ${typography} 
    ${color}
    ${variant({
      prop: 'size',
      variants: {
        xl: {
          fontSize: 5,
          lineHeight: 'heading',
          px: 3
        },
        big: {
          fontSize: 4,
          lineHeight: 'heading',
          px: 3
        },
        md: {
          fontSize: 2,
          lineHeight: 'solid',
          px: 4
        },
        small: {
          fontSize: 0,
          lineHeight: 'body',
          px: 1
        }
      }
    })}
    background:${props => props.active && '#D9C795'};
    color:${props => props.active && 'transparent'};
    -webkit-background-clip: text;
    background-clip: text; 
`

const BankIcon = styled.span`
  font-size: 24px !important;
  margin: 0 5px;
  line-height: 40px;
  color: ${props => props.active && props.theme.colors.active};
`
export const BankLogo = ({ code, ...props }) => {
  return <BankIcon className={`iconfont-bank icon-${code}`} {...props} />
}

const BgBankIcon = styled.span`
  margin: 0 5px;
  line-height: 40px;
  color: ${props => props.active && props.theme.colors.active};
`
export const BgBankLogo = ({ code, ...props }) => {
  return <BgBankIcon className={`iconfont-bank icon-${code}`} {...props} />
}
export default Icon
