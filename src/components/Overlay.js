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
import { color, layout, position, space } from 'styled-system'

const Main = styled.div`
  width: 100%;
  height: 100%;
  top: 0; 
  left: 0;
  right: 0;
  bottom: 0;
  cursor: pointer;
  display: none;
  
  ${color}
  ${space}
  ${layout}
  ${position}
  
`

const Overlay = ({ children, handleClick }) => (
  <Main
    onClick={handleClick}
    position={'fixed'}
    zIndex={1}
    bg={'blacks.3'}
    w={100}
  >
    {children}
  </Main>
)

Overlay.propTypes = {
  children: propTypes.array,
  handleClick: propTypes.func
}
export default Overlay
