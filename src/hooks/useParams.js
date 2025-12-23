import { useParams, useLocation } from '@reach/router'
// import { useSelector } from 'react-redux'
import queryString from 'query-string'

export default () => {
  const params = useParams()
  const location = useLocation()
  const state = location.state || {}
  const searchParams = queryString.parse(location.search)
  return {
    params,
    state,
    searchParams,
    location,
  }
}
