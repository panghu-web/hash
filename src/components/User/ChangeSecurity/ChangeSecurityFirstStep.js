import React from 'react'
import styled from 'styled-components'
import { StartFlex } from 'components/El'
import { Header } from 'components/Header'
import { useTranslation } from 'react-i18next'
import { ChangeSecurityFirstStepContent } from 'components/Security'
import withData from 'hoc/withData'
import { ListLoading } from 'components/Loading'
import { fetchMySecurityQuestion } from 'slices/user'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  padding: 44px 10px 60px;
  overflow: hidden;
  background: #f6f9fe;
`

const ChangeSecurityFirstStep = () => {
  const { t } = useTranslation()

  return (
    <Layout>
      <Header title={`${t('更换密保')}`} isCurrencyShow={false} right={true} />
      <StartFlex
        flexDirection="column"
        borderRadius="8px"
        padding="10px"
        boxShadow="0 0 12px 0 #cfdff0"
        bg="#fff"
        mt="10px"
      >
        <ChangeSecurityFirstStepContent />
      </StartFlex>
    </Layout>
  )
}

export default withData({
  action: fetchMySecurityQuestion,
  Loading: ListLoading
})(ChangeSecurityFirstStep)
