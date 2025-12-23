import React, { useCallback, useState } from 'react'
import styled from 'styled-components'
import { navigate } from '@reach/router'
import { useLocation } from '@reach/router'
import { Toast } from 'antd-mobile'
import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Header } from 'components/Header'
import { TimeRemind } from 'components/Custom'
import { CenterFlex } from 'components/El'
import HelpServer from 'components/HelpServer'
import { register } from 'slices/register'
import CheckAddress from './components/CheckAddress'
import RetrieveAccountSuccess from './components/RetrieveAccountSuccess'
import CheckSuccess from 'components/User/RiskyUsersAddress/components/CheckSuccess'
import { setShowModal } from 'slices/ui'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  padding: 80px 10px 60px 10px;
  overflow: hidden;
  background: #f6f9fe;
`

export default () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const location = useLocation()
  const extra = location?.state?.extra || {}
  const { values = {}, trans_type, amount_type, address, data } = extra
  const [postVisible, setPostVisible] = useState(false)
  const handleRegisterVerificationSuccess = useCallback(
    checkSuccessData => {
      dispatch(register(values))
        .then(res => {
          // values?.amount_type === 'large' &&
          //   Toast.success(
          //     <CenterFlex flexDirection="column" padding="10px">
          //       <Text fontSize="14px" color="#fff">
          //         绑定成功！
          //       </Text>
          //       <Text fontSize="14px" color="#ef9d23">
          //         {data?.amount}
          //         <Text fontSize="14px" color="#fff">
          //           TRX已存入您的钱包余额
          //         </Text>
          //       </Text>
          //     </CenterFlex>,
          //     1
          //   )
          // setTimeout(() => {
          //   navigate('/user/home')
          // }, 1000)
          setPostVisible(true)
        })
        .catch(error => {
          Toast.fail(error?.message, 2)
        })
    },
    [values, dispatch]
  )
  const handleRetrieveAccountVerificationSuccess = useCallback(
    checkSuccessData => {
      dispatch(
        setShowModal({
          type: 'RetrieveAccountSuccess',
          extra: { ...extra, checkSuccessData }
        })
      )
    },
    [extra, dispatch]
  )
  return (
    <Layout>
      <Header
        title={t(amount_type === 'small' ? '小额转账验证' : '大额转账验证')}
        right={<CenterFlex width="20px" />}
      />
      {data?.ttl > 0 && <TimeRemind countTime={data?.ttl || 0} />}
      <CheckAddress
        extra={extra}
        fetchCallback={(s, res) => {
          if (s === 'success') {
            if (trans_type === 'new_address') {
              handleRegisterVerificationSuccess(res)
            } else if (trans_type === 'find_user') {
              handleRetrieveAccountVerificationSuccess(res)
            }
          }
        }}
      />
      <RetrieveAccountSuccess />
      <CheckSuccess
        visible={postVisible}
        trcAddress={address}
        onClose={path => {
          setPostVisible(false)
          if (path) {
            navigate(path, { replace: true })
          }
        }}
      />
      <HelpServer mt="10px" />
    </Layout>
  )
}
