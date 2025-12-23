import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { Header } from 'components/Header'
import StatusWithdrawal from '../components/StatusWithdrawal'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  padding: 54px 12px 60px 12px;
  overflow: hidden;
  background: #f6f9fe;
`

const WithdrawalDetail = () => {
  const { t } = useTranslation()
  return (
    <Layout>
      <Header title={t('提现详情')} />
      <StatusWithdrawal />
    </Layout>
  )
}
export default WithdrawalDetail
