import React from 'react'
import { useSelector } from 'react-redux'
import { useLocation } from '@reach/router'
import { Toast } from 'antd-mobile'
import { navigate } from '@reach/router'
import { Flex } from 'components/El'
import { renderDepositForm } from 'hoc/withRecharge'
import { DepositForm } from './DepositForms'
import { useDispatch } from 'react-redux'
import { setChannel } from 'slices/channel'
import PaymentChannel from './PaymentChannel'

const FormFactory = renderDepositForm({
  DepositForm
})

export default () => {
  const location = useLocation()
  const { channel = {}, channels = [] } = useSelector(state => state.channel)
  const { bindBankCards = [] } = useSelector((state) => state.cards)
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
      <Flex height="auto" flexDirection="column" width="500px" margin="0 auto">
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
      </Flex>
    </>
  )
}
