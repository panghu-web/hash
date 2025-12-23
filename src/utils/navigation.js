import React from 'react'
import { navigate } from '@reach/router'
import { Link } from '@reach/router'

const UA = navigator.userAgent
const isBaidu = UA.indexOf('baidu') > -1
const hasPORT = window.location.port.length > 0

export const customNavigate = (to, state) => {
  if (isBaidu && hasPORT) window.location.pathname = to
  else navigate(to, { state: state })
}

export const LinkNavigate = ({ to, children, style, state }) => {
  if (isBaidu && hasPORT) {
    const onLinkClick = e => {
      e.preventDefault()
      customNavigate(to, state)
    }
    return (
      <a onClick={onLinkClick} href={to} style={style}>
        {children}
      </a>
    )
  }
  return (
    <Link to={to} style={style} state={state}>
      {children}
    </Link>
  )
}
