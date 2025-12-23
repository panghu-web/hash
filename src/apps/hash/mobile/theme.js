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
  navy: '#fff',
  borderDark: '#ccc',
  border: '#f8f8f8',
  text: '#575e71',
  active: '#4080FF',
  info: '#ff3636',
  default: '#f8f8f8',
  secondBg: '#f2f2f2',
  tableBgColor: 'rgb(206,192,179)',
  tableEvenBgColor: '#484a54',
  'dark-gray': '#333',
  AAA: '#AAA',
  gray: ' #777',
  silver: '#555555',
  'light-silver': '#aaa',
  'moon-gray': '#ccc',
  'light-gray': '#7f7f7f',
  'text-gray': '#d7d7d7',
  transparent: 'transparent',
  primaryText: '#fff',
  secondText: '#8E8E99',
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
    sansSerif:
      '"Helvetica Neue",Helvetica,"PingFang SC","Hiragino Sans GB","Microsoft YaHei","微软雅黑",Arial,sans-serif'
  },
  lineHeights: {
    solid: 1,
    title: 1.25,
    copy: 1.5
  },
  letterSpacings: {
    normal: 'normal',
    tracked: '0.1em',
    tight: '-0.05em',
    mega: '0.25em'
  },
  fontSizes: [12, 14, 16, 20, 24, 36, 48, 80, 96],
  space: [0, 4, 8, 16, 32, 64, 128, 256, 512],
  padding: [0, 2, 4, 8, 16, 32],
  breakpoints: ['40em', '52em', '64em', '80em'],
  zIndex: [1, 2, 3, 4, 5, 6],
  sizes: {
    avatar: 48
  }
}

// alias
theme.fontSizes.body = theme.fontSizes[1]
theme.fontSizes.heading = theme.fontSizes[3]
theme.breakpoints.sm = theme.breakpoints[0]
theme.breakpoints.md = theme.breakpoints[1]
theme.breakpoints.lg = theme.breakpoints[2]
theme.breakpoints.xl = theme.breakpoints[3]

export default theme
