import React, { useState, useRef, useEffect } from 'react'

const popoverContainerStyles = {
  position: 'absolute',
  left: '50%',
  transform: 'translateX(-50%)',
  marginBottom: '12px',
  width: 'auto',
  zIndex: 1000
}

const popoverStyles = {
  padding: '10px',
  backgroundColor: '#575e71',
  color: '#fff',
  borderRadius: '4px',
  boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
  position: 'relative',
  lineHeight: '20px'
}

const arrowStyles = {
  position: 'absolute',
  left: '50%',
  transform: 'translateX(-50%)',
  width: '0',
  height: '0',
  borderLeft: '8px solid transparent',
  borderRight: '8px solid transparent',
  boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
}

const Popover = ({ children, content, width }) => {
  const [visible, setVisible] = useState(false)
  const [position, setPosition] = useState('top')
  const popoverRef = useRef(null)
  const contentRef = useRef(null)
  const positionCalculated = useRef(false)

  useEffect(() => {
    const handleClickOutside = event => {
      if (popoverRef.current && !popoverRef.current.contains(event.target)) {
        setVisible(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  useEffect(() => {
    if (visible && contentRef.current && !positionCalculated.current) {
      const rect = contentRef.current.getBoundingClientRect()
      const viewportHeight = window.innerHeight
      const spaceAbove = rect.top
      const spaceBelow = viewportHeight - rect.bottom

      // 如果上方空间不足，且下方空间足够，则显示在下方
      if (spaceAbove < rect.height && spaceBelow > rect.height) {
        setPosition('bottom')
      }
      positionCalculated.current = true
    }
  }, [visible])

  const containerStyle = {
    ...popoverContainerStyles,
    bottom: position === 'top' ? '100%' : 'auto',
    top: position === 'bottom' ? '100%' : 'auto',
    marginBottom: position === 'top' ? '12px' : '0',
    marginTop: position === 'bottom' ? '12px' : '0'
  }

  const arrowStyle = {
    ...arrowStyles,
    bottom: position === 'top' ? '-8px' : 'auto',
    top: position === 'bottom' ? '-8px' : 'auto',
    borderTop: position === 'top' ? '8px solid #575e71' : 'none',
    borderBottom: position === 'bottom' ? '8px solid #575e71' : 'none'
  }

  return (
    <div
      style={{ position: 'relative', display: 'inline-block' }}
      ref={popoverRef}
    >
      <button onClick={() => setVisible(!visible)}>{children}</button>
      {visible && (
        <div style={containerStyle}>
          <div
            ref={contentRef}
            style={{ ...popoverStyles, width: width || 'auto' }}
          >
            {content}
          </div>
          <div style={arrowStyle} />
        </div>
      )}
    </div>
  )
}

export default Popover
