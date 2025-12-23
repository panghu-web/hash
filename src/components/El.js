import React, { useState, useEffect } from 'react'
import styled, { keyframes, css } from 'styled-components'
import {
  space,
  width,
  fontSize,
  color,
  layout,
  flexbox,
  border,
  position,
  typography,
  variant,
  boxShadow,
  background,
  system,
  borderRadius,
  grid
} from 'styled-system'
import withActive from 'hoc/withActive'
const cursor = system({
  cursor: true
})
// 1. 定义动画
const animationOptions = {
  slideIn: keyframes`
    from { transform: translateY(100%); opacity: 0; }
    to   { transform: translateY(0); opacity: 1; }
  `,
  slideOut: keyframes`
    from { transform: translateY(0); opacity: 1; }
    to   { transform: translateY(100%); opacity: 0; }
  `,
  fadeIn: keyframes`
    from { opacity: 0; }
    to   { opacity: 1; }
  `,
  fadeOut: keyframes`
    from { opacity: 1; }
    to   { opacity: 0; }
  `,
  zoomIn: keyframes`
    from { transform: scale(0.8); opacity: 0; }
    to   { transform: scale(1); opacity: 1; }
  `,
  zoomOut: keyframes`
    from { transform: scale(1); opacity: 1; }
    to   { transform: scale(0.8); opacity: 0; }
  `
}

// 2. 动画样式
const animationStyles = {
  slide: {
    enter: css`
      animation: ${animationOptions.slideIn} 0.3s ease-out forwards;
    `,
    exit: css`
      animation: ${animationOptions.slideOut} 0.3s ease-out forwards;
    `
  },
  fade: {
    enter: css`
      animation: ${animationOptions.fadeIn} 0.3s ease-out forwards;
    `,
    exit: css`
      animation: ${animationOptions.fadeOut} 0.3s ease-out forwards;
    `
  },
  zoom: {
    enter: css`
      animation: ${animationOptions.zoomIn} 0.3s ease-out forwards;
    `,
    exit: css`
      animation: ${animationOptions.zoomOut} 0.3s ease-out forwards;
    `
  }
}

const F = styled.div`
  ${space};
  ${width};
  ${fontSize};
  ${color};
  ${layout};
  ${flexbox};
  ${border};
  ${position};
  ${typography};
  ${boxShadow};
  box-sizing: border-box;
  display: flex;
  flex-direction: ${p => p.flexDirection || 'row'};
  align-items: ${p => p.alignItems || 'flex-start'};
  justify-content: ${p => p.justifyContent || 'flex-start'};
  ${({ animateType, animateState }) =>
    animateType && animationStyles[animateType]?.[animateState]}
`
F.defaultProps = {
  width: '100%',
  height: '100%'
}

// 动画容器组件
export const AnimatedF = ({ isExists, animateType, children, ...rest }) => {
  const [visible, setVisible] = useState(isExists)
  const [state, setState] = useState('enter')

  useEffect(() => {
    if (isExists) {
      setVisible(true)
      setState('enter')
    } else {
      setState('exit')
      const t = setTimeout(() => setVisible(false), 300)
      return () => clearTimeout(t)
    }
  }, [isExists])

  if (!visible) return null

  return (
    <F animateType={animateType} animateState={state} {...rest}>
      {children}
    </F>
  )
}
export const Flex = F
export const StartFlex = styled(Flex)`
  align-items: ${p => p.alignItems || 'center'};
  justify-content: ${p => p.justifyContent || 'flex-start'};
`
export const CenterFlex = styled(Flex)`
  align-items: ${p => p.alignItems || 'center'};
  justify-content: ${p => p.justifyContent || 'center'};
`
export const BetweenFlex = styled(Flex)`
  align-items: ${p => p.alignItems || 'center'};
  justify-content: ${p => p.justifyContent || 'space-between;'};
`
export const AroundFlex = styled(Flex)`
  align-items: ${p => p.alignItems || 'center'};
  justify-content: ${p => p.justifyContent || 'space-around'};
`
export const ColumnFlex = styled(Flex)`
  flex-direction: ${p => p.flexDirection || 'column'};
  align-items: ${p => p.alignItems || 'center'};
`
export const ColumnCenterFlex = styled(Flex)`
  flex-direction: ${p => p.flexDirection || 'column'};
  align-items: ${p => p.alignItems || 'center'};
  justify-content: ${p => p.justifyContent || 'center'};
`

const T = styled.span`
  ${space}
  ${typography} 
  ${boxShadow}
  ${cursor}
    ${color}
    ${layout}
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
T.defaultProps = {
  fontSize: 'body',
  fontFamily: 'sansSerif'
}
export const Text = withActive(T)

export const Img = styled.img`
  width: 100%;
  height: 100%;
  object-fit: fill;
  ${layout}
  ${space}
  ${boxShadow}
  ${border}
`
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

export const Button = styled.button`
  border-radius: 5px;
  text-align: center;
  white-space: nowrap;
  cursor: pointer;
  ${space};
  ${width};
  ${fontSize};
  ${color};
  ${background};
  ${layout};
  ${border};
  ${buttonVariants};

  :disabled {
    filter: brightness(1.1) saturate(0.4);
    // pointer-events: none;
    cursor: not-allowed;
  }
`

Button.defaultProps = {
  height: '40px',
  width: '100%'
}
export const AutoSizeText = ({
  text,
  maxLength = 8,
  defaultSize = '16px',
  smallSize = '12px',
  ...props
}) => {
  const fontSize = text?.length > maxLength ? smallSize : defaultSize
  return (
    <Text {...props} fontSize={fontSize}>
      {text}
    </Text>
  )
}

export const SubmitButton = styled(Button).attrs({ type: 'submit' })`
  width: 100%;
  height: 100%;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${p => p.theme.colors.active};
  ${p =>
    !p.active &&
    `
    background:#c5cee0;
  `}
`

export const Grid = styled.div`
  box-sizing: border-box;
  display: grid;
  ${space};
  ${width};
  ${fontSize};
  ${color};
  ${layout};
  ${border};
  ${position};
  ${typography};
  ${boxShadow};
  ${background}
  ${borderRadius};
  ${grid};
  grid-auto-rows: max-content;
`
Grid.defaultProps = {
  width: '100%',
  height: 'auto'
}
