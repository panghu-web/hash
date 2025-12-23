import React, { useState } from 'react'
import styled from 'styled-components'
import { Toast } from 'antd-mobile'
import { Form } from 'formik'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import { FormHeader } from 'components/Header'
import FormField from 'components/FormField'
import HelpServer from 'components/HelpServer'
import { withForm } from 'components/ChangePassword'
import { bindAddressSchema } from 'schema/user'
import { CenterFlex, Button } from 'components/El'
// import { setShowModal } from 'slices/ui'
import useCheckBinding from 'hooks/useCheckBinding'
import RetrieveAccountSuccess from './components/RetrieveAccountSuccess'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  padding: 44px 10px 60px;
  overflow: hidden;
  background: #f6f9fe;
`

const RetrieveAccountForm = ({
  setExtra,
  setVisible,
  handleSubmit,
  setFieldValue,
  values,
  errors,
  touched,
  ...props
}) => {
  const { t } = useTranslation()
  // const dispatch = useDispatch()
  const user = useSelector(state => state.user)
  const isLogin = Boolean(user?.id)
  const active = Boolean(values.address)
  const { handleOpenBindingAddress } = useCheckBinding()
  return (
    <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
      <CenterFlex
        flexDirection="column"
        bg="#fff"
        boxShadow="0 0 12px 0 #cfdff0"
        borderRadius="8px"
        padding="15px 10px"
      >
        <CenterFlex height="auto" style={{ position: 'relative' }}>
          <FormField
            label={t('TRC20地址')}
            placeholder={t('请输入TRC20地址')}
            name="address"
            type="text"
            errors={errors}
            touched={touched}
            icon="address"
          />
          {!values.address && (
            <CenterFlex
              width="auto"
              height="auto"
              fontSize="14px"
              color="active"
              onClick={() => {
                navigator.clipboard
                  .readText()
                  .then(v => {
                    setFieldValue('address', v)
                  })
                  .catch(v => {
                    Toast.fail('粘贴失败', 1.5)
                  })
              }}
              style={{
                position: 'absolute',
                right: '22px',
                top: '11px',
                zIndex: 1
              }}
            >
              {t('粘贴')}
            </CenterFlex>
          )}
        </CenterFlex>
        <CenterFlex bg="active" height="40px" borderRadius="8px">
          <Button
            color="white"
            width="100%"
            height="100%"
            fontSize="14px"
            type="button"
            fontWeight="bold"
            bg={!active ? '#c5cee0' : 'active'}
            onClick={() => {
              if (active) {
                // dispatch(
                //   setShowModal({
                //     type: 'RegisterVerificationAddress',
                //     extra: { values, trans_type: 'find_user' }
                //   })
                // )
                const _extra = {
                  entrance: 'find_user',
                  isLogin: isLogin,
                  hideTab: true,
                  hideTitleTag: true,
                  noSecurityPassword: true,
                  isCallback: true,
                  title: '验证地址',
                  activeTab: '验证地址',
                  values: values
                }
                handleOpenBindingAddress({ ..._extra }, data => {
                  setVisible(true)
                  setExtra(data)
                })
              } else {
                Toast.fail('请输入或粘贴要找回账号已绑定的钱包地址')
              }
            }}
          >
            {t('确定')}
          </Button>
        </CenterFlex>
      </CenterFlex>
      <HelpServer mt="10px" />
    </Form>
  )
}
const RetrieveAccount = props => {
  const Component = withForm({
    initialValues: {
      address: ''
    },
    next: '',
    validationSchema: bindAddressSchema
  })(RetrieveAccountForm)
  return <Component {...props} />
}
export default () => {
  const { t } = useTranslation()
  const [visible, setVisible] = useState(false)
  const [extra, setExtra] = useState({})
  return (
    <Layout>
      <FormHeader title={t('找回账号')} />
      <RetrieveAccount setVisible={setVisible} setExtra={setExtra} />
      <RetrieveAccountSuccess
        visible={visible}
        extra={extra}
        setVisible={setVisible}
      />
    </Layout>
  )
}
