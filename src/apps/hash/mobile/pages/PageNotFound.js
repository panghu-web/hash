import React, { useEffect } from 'react'
import { navigate } from '@reach/router'

const PageNotFound = props => {
  useEffect(() => {
    navigate('/')
  }, [])
  return <div>页面无法找到</div>
}

export default PageNotFound
