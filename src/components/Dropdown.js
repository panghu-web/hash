import React from 'react'
import { createPortal } from 'react-dom'
import styled from 'styled-components'

const DropdownMask = styled.div`
  width: 100vw;
  max-width: 500px;
  position: fixed;
  height: calc(100vh - ${p => p.top || '84px'});
  top: ${p => p.top || '84px'};
  background: rgba(0, 0, 0, 0.3);
  z-index: 4;
  overflow-y: auto;
`
export default ({ top = '84px', dropdownState, content, ...props }) => {
  const { visible, setVisible } = dropdownState
  return visible
    ? createPortal(
        <DropdownMask
          top={top}
          onClick={e => {
            e.stopPropagation()
            setVisible(false)
          }}
        >
          <div
            onClick={e => {
              e.stopPropagation()
            }}
          >
            {content}
          </div>
        </DropdownMask>,
        document.body
      )
    : null
}
