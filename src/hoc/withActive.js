import React from 'react'

const withActive = Component => ({ active, error, ...props }) => (
  <Component
    color={active ? 'active' : error ? '#FF3636' : 'primary'}
    {...props}
  />
)

export default withActive
