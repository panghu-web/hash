import React from 'react'
import { Link as Link_ } from '@reach/router'
import { color, layout, typography } from 'styled-system'
import styled from 'styled-components'

const Link = styled(Link_)`
  text-decoration: none;
  ${color}
  ${layout}
  ${typography}
`

Link.defaultProps = {
  color: 'black'
}

export const NavLink = props => (
  <Link
    {...props}
    getProps={({ isCurrent }) => {
      return {
        style: {
          color: isCurrent ? 'red' : 'black'
        }
      }
    }}
  />
)

export default Link
