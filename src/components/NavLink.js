import React from 'react'
import { Link } from '@reach/router'

const NavLink = props => (
  <Link
    {...props}
    getProps={({ isCurrent }) => ({
      style: {
        color: isCurrent ? '#be9e58' : '#FFF'
      }
    })}
  />
)

export default NavLink
