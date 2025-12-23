import React from 'react'
import { useDispatch } from 'react-redux'
import { useState } from 'react'

const withAction = ({ Loading }) => Component => ({
  action: { action, ...params },
  onSuccess,
  onError = console.warn,
  children,
  ...props
}) => {
  const dispatch = useDispatch()
  const [loading, setLoading] = useState(false)
  const callAction = () => {
    setLoading(true)
    dispatch(action(params))
      .then(({ data }) => onSuccess && onSuccess(data))
      .catch(onError)
      .finally(() => {
        setLoading(false)
      })
  }
  if (loading) return <Loading {...props} />
  return (
    <Component onClick={callAction} {...props}>
      {children}
    </Component>
  )
}

export default withAction
