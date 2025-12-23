import React from 'react'
import styled from 'styled-components'
import { Header } from 'components/Header'
import { TransferVerify } from 'components/RetrievePassword'
import { navigate } from '@reach/router'
import { useTranslation } from 'react-i18next'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  padding: 60px 10px;
  overflow: hidden;
  background: #f6f9fe;
`
export default () => {
  const { t } = useTranslation()
  return (
    <Layout>
      <Header title={t('转账验证')} />
      <TransferVerify
        handleClick={data => {
          navigate(`/user/reset_password?vcode=${data.v_code}`)
        }}
      />
    </Layout>
  )
}
