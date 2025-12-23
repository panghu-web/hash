import React, { Fragment, useImperativeHandle } from 'react'
import styled from 'styled-components'
import DepositAmount from './DepositAmount'
import PaymentDesc from './PaymentDesc'
import PaymentButtons from './PaymentButtons'
import WalletDetail from './WalletDetail'
import { CenterFlex, StartFlex } from 'components/El'
import Icon from 'components/IconFont'
import { navigate } from '@reach/router'
import TutorialButton from '../components/TutorialButton'
import useEmbeddedManualPayment from 'hooks/useEmbeddedManualPayment'
import useUnfinishedOrder from 'hooks/useUnfinishedOrder'
// import { navigate } from '@reach/router'

const List = styled(StartFlex)`
  margin-bottom: 10px;
`

export const DepositForm = props => {
  const { channel, formRef } = props
  const handleToPage = type => {
    navigate(
      `/help/fiat_tutorial?channelName=${
        channel?.name === 'rgalipay' ? 'alipay' : channel?.name
      }&type=${type}`
    )
  }

  const {     
    visible,
    data,
    openEmbeddedManualPayment,
    closeEmbeddedManualPayment
  } = useEmbeddedManualPayment()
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

  return !visible ? (
    <Fragment>
      {['kkpay', 'bopay'].includes(channel?.name) && (
        <WalletDetail {...props} />
      )}
      <DepositAmount {...props} />
      <List>
        {!['bank'].includes(channel?.name) && (
          <TutorialButton
            type={
              ['kkpay', 'bopay', 'gopay', 'okpay', 'topay'].includes(
                channel?.name
              )
                ? 'recharge'
                : 'inside'
            }
            onPage={type => handleToPage(type)}
          />
        )}

        <PaymentButtons {...props} checkUnfinishedOrder={checkUnfinishedOrder}/>
      </List>
      <PaymentDesc {...props} />
    </Fragment>
  ) : (
    <StartFlex
      width="450px"
      height="550px"
      borderRadius="10px"
      boxShadow="0 0 5px 0 #cfdff0"
      bg="#fff"
      style={{
        overflow: 'hidden',
        margin: '10px auto 50px',
        position: 'relative'
      }}
    >
      <iframe
        src={data?.credential?.url}
        width="100%"
        height="100%"
        style={{ border: 'none' }}
        title="zfkf"
      />
      <CenterFlex
        width="40px"
        height="40px"
        style={{
          position: 'absolute',
          right: '0',
          top: '0',
          cursor: 'pointer'
        }}
        onClick={closeEmbeddedManualPayment}
      >
        <Icon
          className="icon-guanbi"
          color="#6476a0"
          style={{ fontSize: '24px' }}
        />
      </CenterFlex>
    </StartFlex>
  )
}
