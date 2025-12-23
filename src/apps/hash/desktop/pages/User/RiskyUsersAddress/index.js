import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { navigate, useLocation } from '@reach/router'
import { useSelector, useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
// import { Form } from 'formik'
import { Toast } from 'antd-mobile'
import { Header } from 'components/Header'
import { CenterFlex } from 'components/El'
import MessageModel from 'components/MessageModel'
import { TimeRemind } from 'components/Custom'
import HelpServer from 'components/HelpServer'
import { featchTransferVucher, featchTransferVerifyAddress } from 'slices/user'
import { setLocalCache } from 'utils'
import CheckAddress from './components/CheckAddress'
import Success from './components/Success'
import Fail from './components/Fail'
import CheckSuccess from './components/CheckSuccess'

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
  const amountType = location?.state?.type || ''
  const withdrawal = location?.state?.withdrawal || false
  const isAuthenticator = location?.state?.isAuthenticator || false
  const trcAddress = location?.state?.trcAddress || ''
  const wp_password = location?.state?.wp_password || ''
  const isNewRegisterAndNoAddress =
    location?.state?.isNewRegisterAndNoAddress || false
  const isBindAddressCheck = location?.state?.isBindAddressCheck || false
  /**
   * address_confirmed TRC20地址已绑定
   * cards_confirmed 钱包已绑定
   * wp_confirmed 资金密码已设置
   * email_confirmed 邮箱已绑定
   */
  const { username, two_factor_auth, address } = useSelector(
    state => state.user
  )
  const address_confirmed = Boolean(address)
  const [data, setData] = useState({
    address: '',
    amount: '',
    ttl: 0
  })
  const [visible, setVisible] = useState(false)
  const [failVisible, setFailVisible] = useState(false)
  const [postVisible, setPostVisible] = useState(false)
  const [type, setType] = useState('transfer')

  useEffect(() => {
    const request = !isBindAddressCheck
      ? featchTransferVucher
      : featchTransferVerifyAddress
    let params = {}
    if (!isBindAddressCheck) {
      params.username = username
      params.p_type = type
      params.amount_type = amountType
      params.trans_type = withdrawal ? 'withdrawal_cny' : 'dangerous'
    } else {
      params.address = trcAddress || address
      params.amount_type = amountType
      params.wp_password = wp_password
      params.trans_type = 'verify_address'
    }
    dispatch(request(params))
      .then(res => {
        setData(res)
      })
      .catch(err => {
        Toast.fail(err.message, 2)
      })
  }, [
    address,
    address_confirmed,
    amountType,
    dispatch,
    isBindAddressCheck,
    trcAddress,
    type,
    username,
    withdrawal,
    wp_password
  ])

  return (
    <Layout>
      <Header
        title={t(amountType === 'small' ? '小额转账验证' : '大额转账验证')}
        right={<CenterFlex width="20px" />}
      />
      {data?.ttl > 0 && <TimeRemind countTime={data?.ttl || 0} />}
      <CheckAddress
        type={type}
        data={data}
        amountType={amountType}
        withdrawal={withdrawal}
        trcAddress={trcAddress}
        password={wp_password}
        isBindAddressCheck={isBindAddressCheck}
        isNewRegisterAndNoAddress={isNewRegisterAndNoAddress}
        onChange={(s, key = '') => {
          if (withdrawal) {
            // 提款页面过来的返回提款页
            navigate(-1)
          } else {
            if (s === 'success') {
              if (isAuthenticator) {
                // 未绑定谷歌验证器过来的跳转安全验证页面
                setLocalCache('transaction_key', key)
                navigate(`/user/security`)
              } else {
                setFailVisible(false)
                setVisible(true)
              }
            } else if (s === 'checkedSuccess') {
              setPostVisible(true)
            } else {
              setVisible(false)
              setFailVisible(true)
            }
          }
        }}
      />
      <MessageModel
        mask={visible}
        model={visible}
        title={t('温馨提示4')}
        buttonShow={false}
        data={data}
        amountType={amountType}
        isAuthenticator={isAuthenticator}
        Contents={Success}
        hideMaskClick={() => {
          setVisible(false)
        }}
        hideClick={() => {
          navigate('/user/change_old_password')
          setVisible(false)
        }}
      />
      <MessageModel
        mask={failVisible}
        model={failVisible}
        title={t('温馨提示')}
        buttonShow={false}
        type={type}
        text={isAuthenticator ? '验证失败！无法验证地址归属权!' : ''}
        isAuthenticator={isAuthenticator}
        setType={() => {
          setType(type === 'transfer' ? 'recharge' : 'transfer')
          setFailVisible(false)
        }}
        setPageChange={path => {
          setFailVisible(false)
          if (two_factor_auth?.verified_google) {
            // 已绑定谷歌验证器过来的返回user/switch_auth页
            navigate(-1)
          } else {
            navigate(path, { replace: true })
          }
        }}
        Contents={Fail}
        hideMaskClick={() => {
          setFailVisible(false)
        }}
        hideClick={() => {
          setFailVisible(false)
        }}
      />
      <CheckSuccess
        visible={postVisible}
        trcAddress={trcAddress}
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
