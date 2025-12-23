import React from 'react'

const hasData = data => WrappedComponent => props => (
  <WrappedComponent data={data} {...props} />
)

export default hasData
