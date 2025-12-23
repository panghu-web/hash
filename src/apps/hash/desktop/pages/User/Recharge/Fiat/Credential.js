import React from 'react'
import { useSelector } from 'react-redux'
import { navigate } from '@reach/router'
import { Formik } from 'formik'
import { completeFieldsSchema } from 'schema/deposit'
import { QRCodeCredential, RedirectCredential } from './Credentials'
import { BetweenFlex, Text } from 'components/El'
import CurrencyTab from 'components/CurrencyTab'
import UserHeader from '../../../../components/desktop/UserHeader'
import UserPageLayout from '../../../../components/desktop/UserPageLayout'
import Assets from '../Assets'
import PaymentChannel from '../FiatRefactor/PaymentChannel'

const renderCredential = ({ QRCodeCredential }) => props => {
  const { credential = {} } = props
  const v2 = {
    qrcode: QRCodeCredential,
    redirect: RedirectCredential
  }
  const Com = v2[credential.type] || QRCodeCredential
  return <Com {...props} />
}
const CredentialFactory = renderCredential({
  QRCodeCredential,
  RedirectCredential
})

const getInitialValues = ({ fields, meta }) =>
  meta && !meta.completed && fields?.length
    ? fields.reduce((acc, i) => ({ ...acc, [i.field]: '' }), {})
    : null

const StepCredential = props => {
  const { credential } = props
  return (
    <Formik
      initialValues={getInitialValues(credential)}
      validationSchema={completeFieldsSchema(credential)}
    >
      {formState => {
        return <CredentialFactory {...props} formState={formState} />
      }}
    </Formik>
  )
}

export default () => {
  const { channels = [] } = useSelector(state => state.channel)
  const { recharge = {} } = useSelector(state => state.recharge)
  const credential = recharge?.credential || {}
  const channel =
    channels.find(s => s.name === recharge?.channel_name) || channels[0]
  // const dispatch = useDispatch()
  return (
    <UserPageLayout>
      <UserHeader title="我的资产" />
      <Assets />
      <BetweenFlex height="40px">
        <Text fontSize="16px" color="#575e71" fontWeight="bold">
          充值中心
        </Text>
        <Text
          fontSize="14px"
          color="active"
          style={{ cursor: 'pointer' }}
          onClick={() => {
            navigate('/user/fund_details?tabIndex=withdrawal')
          }}
        >
          充值记录
        </Text>
      </BetweenFlex>
      <CurrencyTab
        customStyle={{
          padding: '10px 0',
          cursor: 'pointer'
        }}
      />
      <PaymentChannel
        options={channels}
        selected={channel?.name}
        onSelected={s => {
          // dispatch(setChannel(s))
        }}
      />
      <StepCredential
        recharge={recharge}
        credential={credential}
        channel={channel}
      />
    </UserPageLayout>
  )
}
