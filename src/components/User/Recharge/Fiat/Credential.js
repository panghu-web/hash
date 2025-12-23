import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import { navigate } from '@reach/router'
import { Formik } from 'formik'
import { completeFieldsSchema } from 'schema/deposit'
import { Header } from 'components/Header'
import { CenterFlex } from 'components/El'
import { QRCodeCredential, RedirectCredential } from './Credentials'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 44px 10px 60px;
  overflow: hidden;
  background: #f3f6fe;
`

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
  const { t } = useTranslation()
  const { channels = [] } = useSelector(state => state.channel)
  const { recharge = {} } = useSelector(state => state.recharge)
  const credential = recharge?.credential || {}
  const channel = channels.find(s => s.name === recharge?.channel_name) || {}
  return (
    <Layout>
      <Header
        title={t('充值')}
        bgc={'white'}
        right={
          <CenterFlex
            width="auto"
            height="24px"
            color="active"
            fontSize="12px"
            onClick={() => {
              navigate('/user/fund_details?tabIndex=withdrawal')
            }}
          >
            {t('充值记录')}
          </CenterFlex>
        }
      />
      <StepCredential
        recharge={recharge}
        credential={credential}
        channel={channel}
      />
    </Layout>
  )
}
