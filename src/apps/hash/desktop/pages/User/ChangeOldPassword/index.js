import React, { useState, useEffect, useMemo } from 'react'
import styled from 'styled-components'
import { useSelector, useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
// import { Form } from 'formik'
import { Toast } from 'antd-mobile'
import { TitleTop } from 'components/Header'
import { Success, withForm } from 'components/ChangePassword'
// import { CenterFlex } from 'components/El'
// import FormField from 'components/FormField'
// import HelpServer from 'components/HelpServer'
import { logout } from 'slices/user'
import { deleteDomainCookies } from 'utils'
import { resetPwsPureSchema } from 'schema/user'
import useCheckBinding from 'hooks/useCheckBinding'
import MessageModel from 'components/MessageModel'
import { TimeRemind } from 'components/Custom'
import ResetPwsAddress from './components/ResetPwsAddress'
import ResetPwsPureForm from './components/ResetPwsPureForm'
import ResetPwsEmailForm from './components/ResetPwsEmailForm'
import ResetPwsWpForm from './components/ResetPwsWpForm'
import ResetPwsTab from './components/ResetPwsTab'
import SelectedModal from './components/SelectedModal'
import ResetPwsSecurityForm from './components/ResetPwsSecurityForm'
import { CenterFlex } from 'components/El'
import useStartBehavior from 'hooks/useStartBehavior'

const Layout = styled.div`
  position: relative;
  min-height: 750px;
  width: 100%;
  box-sizing: border-box;
  padding: 60px 10px;
  padding-top: ${({ status }) => (status === 'transfer' ? '80px' : '60px')};
  overflow: hidden;
`

const formMaps = {
  form: ResetPwsPureForm,
  em_form: ResetPwsEmailForm,
  wp_form: ResetPwsWpForm,
  security_form: ResetPwsSecurityForm
}
function getRequestPws(
  status,
  address,
  wp_confirmed,
  email_confirmed,
  is_temp_pwd_user
) {
  if (is_temp_pwd_user) {
    return 'resetPwsPure'
  } else {
    if (address && status === 'form') {
      return 'resetPwsPureBytransfer'
    } else if (email_confirmed && status === 'em_form') {
      return 'resetPwsPureByemail'
    } else if (wp_confirmed && status === 'wp_form') {
      return 'resetPwsPureBywp'
    } else if (status === 'security_form') {
      return 'securityChangePassword'
    }
  }
  return 'resetPwsPureByold'
}
const ResetPwsPure = ({ status, onSuccess, setStep, setMVisible }) => {
  const {
    is_temp_pwd_user,
    address,
    wp_confirmed,
    email_confirmed,
    security_question
  } = useSelector(state => state.user)
  const password = JSON.parse(window.sessionStorage.getItem('ap'))?.password

  const FormComponent = formMaps[status]
  const initValuse = useMemo(() => {
    if (status === 'security_form') {
      return {
        security_question
      }
    }
    return {}
  }, [security_question, status])
  const Component = withForm({
    initialValues: {
      ...initValuse,
      old_password: is_temp_pwd_user && password ? password : '',
      new_password: ''
    },
    validationSchema: resetPwsPureSchema,
    next: getRequestPws(
      status,
      address,
      wp_confirmed,
      email_confirmed,
      is_temp_pwd_user
    ),
    onSuccess: () => {
      onSuccess && onSuccess()
      window.sessionStorage.removeItem('ap')
    },
    onError: ({ error }) => {
      error && Toast.fail(error.message, 2)
    }
  })(FormComponent)
  return (
    <CenterFlex
      flexDirection="column"
      height="auto"
      width="400px"
      margin="0 auto"
    >
      <Component setStep={setStep} setMVisible={setMVisible} />
    </CenterFlex>
  )
}

const resetPwsMaps = {
  form: ResetPwsPure,
  wp_form: ResetPwsPure,
  em_form: ResetPwsPure,
  security_form: ResetPwsPure,
  transfer: ResetPwsAddress,
  resettab: ResetPwsTab,
  success: Success
}
export default () => {
  const [mVisible, setMVisible] = useState(false)
  const [status, setStatus] = useState('form')
  const [amountType, setAmountType] = useState('small')
  const [data2, setData2] = useState({})
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { startLogin } = useStartBehavior()
  /**
   * address_confirmed TRC20地址已绑定
   * cards_confirmed 钱包已绑定
   * wp_confirmed 资金密码已设置
   * email_confirmed 邮箱已绑定
   */
  const {
    email_confirmed,
    wp_confirmed,
    address,
    is_temp_pwd_user
  } = useSelector(state => state.user)
  const address_confirmed = Boolean(address)
  const { handleOpenBindingAddress } = useCheckBinding()
  // const { cards_confirmed } = useSelector(state => state.cards)
  const Component = resetPwsMaps[status]
  useEffect(() => {
    initStatus()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /**
   *
   */
  const initStatus = () => {
    if (is_temp_pwd_user) return
    if (address_confirmed && !wp_confirmed && !email_confirmed) {
      // 仅设置TRC20地址
      // setMVisible(true)
      handleOpenBindingAddress({ entrance: 'change_old_password' })
      // setStatus('transfer')
    } else if (!address_confirmed && wp_confirmed && !email_confirmed) {
      // 仅设置资金密码
      setStatus('wp_form')
    } else if (!address_confirmed && !wp_confirmed && email_confirmed) {
      // 仅设置邮箱
      setStatus('em_form')
    } else if (address_confirmed && wp_confirmed && !email_confirmed) {
      // 设置TRC20地址、资金密码已设置、邮箱未绑定
      setStatus('resettab')
    } else if (!address_confirmed && wp_confirmed && email_confirmed) {
      // 未设置TRC20地址、资金密码已设置、邮箱已绑定
      setStatus('resettab')
    } else if (address_confirmed && !wp_confirmed && email_confirmed) {
      // 设置TRC20地址、资金密码未设置、邮箱已绑定
      setStatus('resettab')
    } else if (address_confirmed && wp_confirmed && email_confirmed) {
      // 设置TRC20地址、资金密码已设置、邮箱已绑定
      setStatus('resettab')
    } else {
      setStatus('resettab')
    }
  }

  return (
    <Layout status={status}>
      <TitleTop title={'修改登录密码'} />
      {status === 'transfer' && data2?.ttl > 0 && (
        <TimeRemind countTime={data2?.ttl || 0} />
      )}
      <Component
        status={status}
        amountType={amountType}
        onSuccess={() => {
          setStatus('success')
        }}
        onData={data => setData2(data)}
        setStep={(tab = 'form') => {
          setStatus(tab)
        }}
        setStatus={setStatus}
        setMVisible={setMVisible}
        text="密码修改成功，请重新登录！"
        handleClick={() => {
          dispatch(logout())
            .then(() => {
              startLogin()
              deleteDomainCookies()
            })
            .catch(console.warn)
        }}
      />
      <MessageModel
        mask={mVisible}
        model={mVisible}
        title={t('温馨提示')}
        buttonShow={false}
        setStatus={setStatus}
        Contents={SelectedModal}
        hideMaskClick={() => {
          setMVisible(false)
        }}
        hideClick={type => {
          setMVisible(false)
          setStatus('transfer')
          setAmountType(type)
        }}
        style={{
          height: 'auto',
          width: '86%',
          background: 'none'
        }}
      />
    </Layout>
  )
}
