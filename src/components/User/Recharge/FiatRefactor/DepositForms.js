import React, { Fragment, useImperativeHandle } from 'react'
// import styled from 'styled-components'
import DepositAmount from './DepositAmount'
import PaymentDesc from './PaymentDesc'
import PaymentButtons from './PaymentButtons'
import WalletDetail from './WalletDetail'
import useEmbeddedManualPayment from 'hooks/useEmbeddedManualPayment'
import useUnfinishedOrder from 'hooks/useUnfinishedOrder'
// import { navigate } from '@reach/router'

export const DepositForm = props => {
  const { channel, formRef } = props

  const { openEmbeddedManualPayment } = useEmbeddedManualPayment()
  const { checkUnfinishedOrder } = useUnfinishedOrder({
    reCreateOrderCallback: ({ data, isFixedInline }) => {
      if (isFixedInline) {
        openEmbeddedManualPayment({
          data,
          isFixedInline,
        })
        return 
      }
      // navigate('/user/fiat_credential')
    },
  })
  useImperativeHandle(formRef, () => ({
    openEmbeddedManualPayment,
    checkUnfinishedOrder,
  }))
  return (
    <Fragment>
      {['kkpay', 'bopay'].includes(channel?.name) && (
        <WalletDetail {...props} />
      )}
      <DepositAmount {...props} />
      <PaymentDesc {...props} />
      <PaymentButtons {...props} checkUnfinishedOrder={checkUnfinishedOrder}/>
    </Fragment>
  )
}
