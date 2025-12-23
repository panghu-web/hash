import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { navigate, useLocation } from '@reach/router'
import { useDispatch, useSelector } from 'react-redux'
import { FormHeader } from 'components/Header'
import { CenterFlex } from 'components/El'
import { TransferReset } from '../RetrievePassword'
import { setShowModal } from 'slices/ui'
import RetrieveAccountResetPwsSuccess from './components/RetrieveAccountResetPwsSuccess'
import useStartBehavior from 'hooks/useStartBehavior'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  padding: 44px 10px 60px;
  overflow: hidden;
  background: #f6f9fe;
`

export default () => {
  const { t } = useTranslation()
  const { isAuthenticated } = useSelector(state => state.user)
  const dispatch = useDispatch()
  const { startLogin } = useStartBehavior()
  const handleCancel = () => {
    isAuthenticated ? navigate('/user/home') : startLogin()
  }
  const location = useLocation()
  const extra = location?.state?.extra || {}
  const { checkSuccessData } = extra
  return (
    <Layout>
      <FormHeader title={t('重置密码')} handleClick={handleCancel} />
      <CenterFlex
        flexDirection="column"
        borderRadius="8px"
        padding="10px"
        boxShadow="0 0 12px 0 #cfdff0"
        bg="#fff"
        mt="10px"
      >
        <TransferReset
          username={checkSuccessData?.username}
          setStep={e => {
            dispatch(
              setShowModal({
                type: 'RetrieveAccountResetPwsSuccess'
              })
            )
          }}
        />
      </CenterFlex>
      <RetrieveAccountResetPwsSuccess handleCancel={handleCancel} />
    </Layout>
  )
}
