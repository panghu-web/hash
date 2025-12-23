/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

/**
 * 布局组件
 */

import React from 'react'
import PropTypes from 'prop-types'

import Box from './Box'
import Grid from './Grid'
import Flex from './Flex'

/**
 * 桌面布局
 * @param Header 头部
 * @param Content 内容区域
 * @param Footer 脚部
 * @returns {*}
 * @constructor
 */
export const Desktop = ({
  Header,
  Content,
  Footer,
  flexDirection = 'column'
}) => (
  <Flex flexDirection={flexDirection} minHeight={'100vh'}>
    <Header />
    <Content flex={'1 1 auto'} />
    {Footer && <Footer />}
  </Flex>
)

Desktop.propTypes = {
  Header: PropTypes.func.isRequired,
  Content: PropTypes.func.isRequired
}

/**
 * 移动端布局
 * @returns {*}
 * @constructor
 */
export const Mobile = () => <div>桌面</div>

/**
 * Sidebar
 * @param Side
 * @param Main
 * @returns {*}
 * @constructor
 */
export const Sidebar = ({ Side, Main }) => (
  <Flex flexWrap={'wrap'}>
    <Box p={3} flexGrow={1} flexBasis={256}>
      <Side />
    </Box>
    <Box p={3} flexGrow={99999} flexBasis={0} minWidth={320}>
      <Main />
    </Box>
  </Flex>
)

Sidebar.propTypes = {
  Side: PropTypes.oneOfType([PropTypes.node, PropTypes.func]).isRequired,
  Main: PropTypes.oneOfType([PropTypes.node, PropTypes.func]).isRequired
}

/**
 * 平铺
 * @param children
 * @returns {*}
 * @constructor
 */
export const Tiles = ({ gap = 3, children }) => (
  <Grid
    gridGap={gap}
    gridTemplateColumns={'repeat(auto-fit, minmax(256px, 1fr))'}
  >
    {children}
  </Grid>
)
Tiles.propTypes = {
  children: PropTypes.node.isRequired
}

/**
 * 容器组件，居中布局
 * @param px
 * @param py
 * @param maxWidth
 * @param children
 * @param props
 * @returns {*}
 * @constructor
 */
export const Container = ({
  px = 3,
  py = 4,
  maxWidth = 768,
  children,
  ...props
}) => (
  <Box maxWidth={maxWidth} mx={'auto'} px={px} py={py} {...props}>
    {children}
  </Box>
)

Container.defaultProps = {
  px: 3,
  py: 4,
  maxWidth: 768
}
Container.propTypes = {
  px: PropTypes.number.isRequired,
  py: PropTypes.number.isRequired,
  maxWidth: PropTypes.number.isRequired,
  children: PropTypes.node.isRequired
}

/**
 * 堆栈布局
 * @param children
 * @returns {*}
 * @constructor
 */
export const Stack = ({ children, ...props }) => (
  <Flex flexDirection={'column'} {...props}>
    {children}
  </Flex>
)
Stack.propTypes = {
  children: PropTypes.node.isRequired
}
