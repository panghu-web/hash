import { useCallback, useEffect } from 'react'
import queryString from 'query-string'
import { useDispatch } from 'react-redux'
import { setToken } from 'slices/user'

const useLoginByToken = () => {
  const params = queryString.parse(window.location.search)
  const { token } = params || {}
  const dispatch = useDispatch()
  const start = useCallback(() => {
    if (!token) return
    dispatch(setToken({ token }))
  }, [token, dispatch])
  useEffect(() => {
    start()
  }, [start])
  return null
}

export default useLoginByToken
