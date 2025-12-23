/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import React from 'react'
import PropTypes from 'prop-types'
import '../assets/font/iconfont.css'
import styled from 'styled-components'
import { layout, typography, space, color, variant } from 'styled-system'

const iconSize = variant({
  prop: 'size',
  scale: 'iconSizes',
  variants: {
    small: { fontSize: 0 },
    medium: { fontSize: 3 }, // 20
    large: { fontSize: 4 }
  }
})

const IconWrapper = styled.i`
  ${layout}
  ${space}
  ${typography}
  ${color}
  ${iconSize}
`

IconWrapper.defaultProps = {
  size: 'medium'
}

const Icon = ({ name, className, ...props }) => (
  <IconWrapper
    className={`iconfont icon-${name} ${className ? className : ''}`}
    {...props}
  />
)

Icon.propTypes = {
  name: PropTypes.string.isRequired
}

export default Icon
