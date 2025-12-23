import React from 'react'
import styled from 'styled-components'
import { space, layout, background } from 'styled-system'

const Img = styled.img`
  width: 100%;
  height: 100%;
  object-fit: fill;
  ${layout}
  ${space}
`

export const BgImg = styled.div`
  background: url(${props => props.bgSrc}) center no-repeat;
  background-size: 100%;
  ${space} ${layout} ${background}
`
BgImg.defaultProps = {
  height: '100%'
}

export const GoldImg = styled.div`
background: url(${props => props.bgSrc})  center no-repeat;
background-size: 100% 100%;
${space} ${layout} ${background}
`
GoldImg.defaultProps = {
  height: '100%'
}

const FillImg = ({ src, ...props }) => <Img src={src} {...props} />

export const Image = ({ src, ...props }) => <Img src={src} {...props} alt="" />
export const AutoImg = styled.img`
  width: 100%;
  ${layout}
  ${space}
`
export default FillImg
