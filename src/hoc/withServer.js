// /**
//  * 跳转客服高阶组件
//  */

//  import React, { useEffect } from 'react'
//  import styled from 'styled-components'
//  import { useDispatch, useSelector } from 'react-redux'
//  import { fetchService } from 'slices/site'
//  import { serviceParams } from 'utils'

//  const defaultStyle = styled.div`
//    -display: inline-block;
//  `

//  const withServer = Component => ({
//    StyledComponent = defaultStyle,
//    style = {},
//    k = 'service',
//    ...props
//  }) => {
//    const dispatch = useDispatch()
//    useEffect(() => {
//      dispatch(fetchService()).catch(console.warn)
//    }, [dispatch])
//    const site = useSelector(state => state.site)
//    const user = useSelector(state => state.user)
//    return (
//      <StyledComponent
//        style={style}
//        onClick={() => {
//          window._open(serviceParams(site[k], user), '_blank')
//        }}
//      >
//        <Component {...props} />
//      </StyledComponent>
//    )
//  }

//  export default withServer

/**
 * 跳转客服高阶组件
 */

import React from 'react'
import styled from 'styled-components'
import { useSelector } from 'react-redux'

const defaultStyle = styled.div`
  cursor: pointer;
`

const withServer = Component => ({
  StyledComponent = defaultStyle,
  style = {},
  k = 'telegram_kf',
  ...props
}) => {
  const hash = useSelector(state => state.hash)
  return (
    <StyledComponent
      style={style}
      onClick={() => {
        window._open(hash.kf[k], '_blank')
      }}
    >
      <Component {...props} />
    </StyledComponent>
  )
}

export default withServer
