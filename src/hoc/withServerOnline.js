/**
 * 启动内嵌客服高阶组件 必须配合全局的 内嵌客服组件框架iframe
 */

import React from 'react'
import styled from 'styled-components'
import { useDispatch } from 'react-redux'
import { setServiceOnline } from 'slices/site'

const defaultStyle = styled.div`
  -display: inline-block;
`

const withServerOnline = Component => ({
  StyledComponent = defaultStyle,
  style = {},
  k = 'service',
  ...props
}) => {
  const dispatch = useDispatch()
  return (
    <StyledComponent
      style={style}
      onClick={() => {
        dispatch(setServiceOnline({ visible: true, load: true, link: k }))
      }}
    >
      <Component {...props} />
    </StyledComponent>
  )
}

export default withServerOnline
