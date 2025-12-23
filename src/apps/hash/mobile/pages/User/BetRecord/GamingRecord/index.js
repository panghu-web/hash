import React from 'react'
import { useLocation } from '@reach/router'
import { parse } from 'query-string'
import UserGamingRecord from './UserGamingRecord'
import TeamGamingRecord from './TeamGamingRecord'

const maps = {
  user: UserGamingRecord,
  team: TeamGamingRecord
}

export default ({ QueryTargetTab = null }) => {
  const location = useLocation()
  const { queryTarget = 'user' } = parse(location.search)
  const Component = maps[`${queryTarget}`]
  return <Component QueryTargetTab={QueryTargetTab} />
}
