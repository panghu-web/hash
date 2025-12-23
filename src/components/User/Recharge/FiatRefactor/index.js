import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useLocation } from '@reach/router'
import { Toast } from 'antd-mobile'
import { navigate } from '@reach/router'
import { renderDepositForm } from 'hoc/withRecharge'
import { DepositForm } from './DepositForms'
import { setChannel } from 'slices/channel'
import PaymentChannel from './PaymentChannel'

const FormFactory = renderDepositForm({
  DepositForm
})

export default () => {
  const location = useLocation()
  const { channel = {}, channels } = useSelector(state => state.channel)
  const { bindBankCards = [] } = useSelector(state => state.cards)
  const kkpaybillNo = location?.state?.kkpaybillNo || ''
  const dispatch = useDispatch()
  return (
    <>
      <PaymentChannel
        options={channels}
        selected={channel?.name === 'bank' ? 'rgalipay' : channel?.name}
        // selected={channel?.name}
        onSelected={s => {
          dispatch(setChannel(s))
        }}
      />
      <FormFactory
        channel={channel}
        bindBankCards={bindBankCards}
        kkpaybillNo={kkpaybillNo}
        onReady={({ props, values }) => {}}
        onSuccess={({ props, data }) => {
          navigate('/user/fiat_credential')
        }}
        onError={({ props, error }) => {
          error && Toast.fail(error.message, 1.5)
        }}
      />
    </>
  )
}
