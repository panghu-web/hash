/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import React from 'react'
import propTypes from 'prop-types'
import styled from 'styled-components'
import { connect } from 'react-redux'
import { color, layout, position, space } from 'styled-system'
import { setMask } from 'slices/ui'

export const Layer = styled.div`
  width: 100%;
  height: 100%;
  top: 0; 
  left: 0;
  right: 0;
  bottom: 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  flex-direction: column;
  justify-content: center;
  
  ${color}
  ${space}
  ${layout}
  ${position}
`

Layer.defaultProps = {
  zIndex: 1,
  bg: 'blacks.3',
  position: 'fixed'
}

const Mask = ({ visible, children, onClose }) =>
  visible ? <Layer onClick={() => onClose()}>{children}</Layer> : null

Mask.propTypes = {
  onClose: propTypes.func.isRequired,
  children: propTypes.node.isRequired
}

export default connect(
  ({ ui }) => ({ visible: ui.mask }),
  dispatch => ({ onClose: () => dispatch(setMask(false)) })
)(Mask)
