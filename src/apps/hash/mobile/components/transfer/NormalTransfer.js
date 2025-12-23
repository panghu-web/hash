/**
 * 传统转账
 */

import React from 'react'
import { useSelector } from 'react-redux'
import styled from 'styled-components'
import { Form, ErrorMessage } from 'formik'
import { myWallet } from 'slices/wallet'
import { GameTransferSchema } from 'schema/gameTransfer'
import {
  GameTransferSrcField,
  GameTransferDstField,
  GameTransferAmountField
} from '../form/GameTransfer'
import { AroundFlex, BetweenFlex } from '../Flex'
import { ErrorText } from '../Input'
import Button from '../Button'
import { PrimaryLoading } from '../Loading'
import Toast from '../Toast'
import withTransfer from 'hoc/withTransfer'
const Layout = styled.div`
  width: 100%;
  padding-bottom: 10px;
`
const ContentLayout = styled.div`
  margin: auto;
`

const TransferBtn = ({ isSubmitting, loading }) => (
  <BetweenFlex height="40px" mt="10px">
    <Button
      disabled={isSubmitting}
      type={'submit'}
      style={{ border: 'none' }}
      variant="primary"
    >
      {loading ? '转账中...' : '提交'}
    </Button>
  </BetweenFlex>
)

const Content = ({
  values,
  handleSubmit,
  setFieldValue,
  loading,
  isSubmitting,
  p2p,
  setFieldError
}) => {
  const allData = myWallet(useSelector(state => state.wallet))
  const { balance } = useSelector(state => state.wallet)
  const data = [{ name: '中心钱包', balance, platform: '' }].concat(allData)
  return (
    <Form onSubmit={handleSubmit}>
      <ContentLayout>
        <AroundFlex flexDirection="column">
          <GameTransferSrcField
            values={values}
            handleChange={value => {
              setFieldValue('src', value)
            }}
            data={data}
            flag={'src'}
          />
          <ErrorMessage name={'src'} component={ErrorText} />
          <GameTransferDstField
            values={values}
            handleChange={value => {
              setFieldValue('dst', value)
            }}
            data={data}
            flag={'dst'}
          />
          <ErrorMessage name={'dst'} component={ErrorText} />
          <GameTransferAmountField
            setFieldError={setFieldError}
            values={values}
            loading={loading}
            setFieldValue={setFieldValue}
            p2p={p2p}
          />
          <ErrorMessage name={'amount'} component={ErrorText} />
          <TransferBtn isSubmitting={isSubmitting} loading={loading} />
        </AroundFlex>
      </ContentLayout>
    </Form>
  )
}

const NormalTransfer = ({ loading, ...props }) => {
  return (
    <Layout>
      {loading && <PrimaryLoading />}
      <Content {...props} loading={loading} />
    </Layout>
  )
}

export default withTransfer({
  validationSchema: GameTransferSchema,
  onSuccess: () => {
    Toast.success('转账成功')
  },
  onError: ({ error }) => {
    Toast.offline(String(error))
  }
})(NormalTransfer)
