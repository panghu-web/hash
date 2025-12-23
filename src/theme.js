/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

const colors = {
  black: '#000e1a',
  white: '#fff',
  background: '#fff',
  primary: '#00e1a',
  secondary: '#33c',
  muted: '#f6f6f9',
  highlight: 'hsla(205, 100%, 40%, 0.125)',
  blue: '#007ce0',
  navy: '#004175',
  gold: 'rgba(190, 158, 88, 1)',
  golds: [
    '#FAFAD2',
    '#EEE8AA',
    '#F0E68C',
    '#FFD700',
    '#BE9E58',
    '#DAA520',
    '#FF8C00'
  ],
  active: '#FFD700',
  help: '#C9C9C9',
  default: 'rgba(1, 28, 84, 1)',
  navSide: 'rgba(20, 30, 57, 1)',
  'near-black': '#111',
  'dark-gray': '#333',
  'mid-gray': '#555',
  gray: ' #777',
  silver: '#999',
  'light-silver': '#aaa',
  'moon-gray': '#ccc',
  'light-gray': '#eee',
  'near-white': '#f4f4f4',
  transparent: 'transparent',
  blacks: [
    'rgba(0,0,0,.0125)',
    'rgba(0,0,0,.025)',
    'rgba(0,0,0,.05)',
    'rgba(0,0,0,.1)',
    'rgba(0,0,0,.2)',
    'rgba(0,0,0,.3)',
    'rgba(0,0,0,.4)',
    'rgba(0,0,0,.5)',
    'rgba(0,0,0,.6)',
    'rgba(0,0,0,.7)',
    'rgba(0,0,0,.8)',
    'rgba(0,0,0,.9)'
  ],
  whites: [
    'rgba(255,255,255,.0125)',
    'rgba(255,255,255,.025)',
    'rgba(255,255,255,.05)',
    'rgba(255,255,255,.1)',
    'rgba(255,255,255,.2)',
    'rgba(255,255,255,.3)',
    'rgba(255,255,255,.4)',
    'rgba(255,255,255,.5)',
    'rgba(255,255,255,.6)',
    'rgba(255,255,255,.7)',
    'rgba(255,255,255,.8)',
    'rgba(255,255,255,.9)'
  ],
  button: {
    disabledColor: 'rgba(36, 41, 46, 0.4)',
    bg2: 'rgb(239, 243, 246)',
    border: 'rgba(27, 31, 35, 0.2)',
    focusShadow: 'rgba(3, 102, 214, 0.3)',
    activeBg: 'rgb(233, 236, 239)',
    hoverBg: 'rgb(230, 235, 241)',
    dangerActiveBg: 'rgb(181, 32, 44)',
    dangerFocusShadow: 'rgba(203, 36, 49, 0.4)',
    dangerHoverBgImage: 'rgb(222, 68, 80)',
    white: 'rgb(255, 255, 255)',
    outlineBlue: 'rgb(3, 102, 214)',
    outlineShadow: 'rgba(3, 102, 214, 0.4)',
    primaryBg: 'rgb(40, 167, 69)',
    primaryBgImage: 'rgb(52, 208, 88)',
    primaryHoverBg: 'rgb(38, 159, 66)',
    primaryHoverBgImage: 'rgb(47, 203, 83)',
    primaryBorder: 'rgba(27, 31, 35, 0.5)',
    primaryActiveBg: 'rgb(39, 159, 67)',
    primaryActiveShadow: 'rgba(27, 31, 35, 0.15)',
    primaryFocusShadow: 'rgba(52, 208, 88, 0.4)'
  }
}

const theme = {
  colors,
  fonts: {
    serif: 'athelas, georgia, times, serif',
    sans:
      '"Helvetica Neue",Helvetica,"PingFang SC","Hiragino Sans GB","Microsoft YaHei","微软雅黑",Arial,sans-serif',
    monospace: 'Menlo, monospace'
  },
  letterSpacings: {
    normal: 'normal',
    tracked: '0.1em',
    tight: '-0.05em',
    mega: '0.25em'
  },
  fontWeights: {
    body: 400,
    heading: 700,
    bold: 700
  },
  lineHeights: {
    body: 1.5,
    heading: 1.25
  },
  sizes: {
    avatar: 48
  },
  radii: {
    default: 4,
    circle: 99999
  },
  shadows: {
    card: '0 0 4px rgba(0, 0, 0, .125)'
  },
  fontSizes: [12, 14, 16, 20, 24, 36, 48, 80, 96],
  space: [0, 4, 8, 16, 32, 64, 128, 256, 512],
  padding: [0, 2, 4, 8, 16, 32],
  breakpoints: ['40em', '52em', '64em', '80em'],
  zIndex: [1, 2, 3, 4, 5, 6],

  // variants
  text: {},
  buttons: {
    primary: {
      fontSize: 'body',
      color: 'background',
      bg: 'golds.4',
      borderRadius: 'default'
    },
    secondary: {
      variant: 'buttons.primary',
      color: 'background',
      bg: 'secondary'
    },
    outline: {
      variant: 'buttons.primary',
      color: 'primary',
      bg: 'transparent',
      boxShadow: 'inset 0 0 2px'
    }
  },
  iconSizes: {
    small: { fontSize: 'small' },
    medium: { fontSize: 'body' },
    large: { fontSize: 4 }
  },
  buttonSizes: {
    small: {
      fontSize: 'small',
      px: 2,
      py: 1
    },
    medium: {
      fontSize: 'body',
      px: 3,
      py: 2
    },
    large: {
      fontSize: 'heading',
      px: 3,
      py: 2
    }
  },
  styles: {
    root: {
      fontFamily: 'body',
      fontWeight: 'body',
      lineHeight: 'body'
    }
  },
  variants: {
    link: {
      color: 'red'
    },
    card: {
      p: 2,
      bg: 'background',
      boxShadow: 'card'
    }
  }
}

// alias
theme.fontSizes.small = theme.fontSizes[0]
theme.fontSizes.body = theme.fontSizes[1]
theme.fontSizes.heading = theme.fontSizes[3]
theme.breakpoints.sm = theme.breakpoints[0]
theme.breakpoints.md = theme.breakpoints[1]
theme.breakpoints.lg = theme.breakpoints[2]
theme.breakpoints.xl = theme.breakpoints[3]

export default theme
