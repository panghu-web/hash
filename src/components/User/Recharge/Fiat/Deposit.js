import React from 'react'
import { useSelector } from 'react-redux'
import { Toast } from 'antd-mobile'
import { navigate } from '@reach/router'
import { renderDepositForm } from 'hoc/withRecharge'
import { DepositForm } from './DepositForms'

const FormFactory = renderDepositForm({
  DepositForm
})

export default () => {
  const { channel = {} } = useSelector(state => state.channel)
  return (
    <FormFactory
      channel={channel}
      onReady={({ props, values }) => {}}
      onSuccess={({ props, data }) => {
        navigate('/user/fiat_credential')
      }}
      onError={({ props, error }) => {
        error && Toast.fail(error.message, 1.5)
      }}
    />
  )
}
