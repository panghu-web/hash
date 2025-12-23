import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import styled from 'styled-components'
import { fetchCaptchaImg } from 'slices/login'

const Captcha = styled.div`
  width: ${props => props.w};
  height: ${props => props.h};
  background: url(${props => props.captchaImg}) no-repeat center;
  background-size: cover;
  display: inline-block;
  cursor: pointer;
`

const CaptchaImg = ({ w = '200px', h = '44px' }) => {
  const dispatch = useDispatch()
  const { captchaImg } = useSelector(state => state.login)
  return (
    <Captcha
      w={w}
      h={h}
      title="看不清楚？点击刷新验证码"
      captchaImg={captchaImg}
      onClick={() => {
        dispatch(fetchCaptchaImg()).catch(console.warn)
      }}
    />
  )
}
export default CaptchaImg
