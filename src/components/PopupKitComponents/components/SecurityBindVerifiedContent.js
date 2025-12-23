import React, { useEffect } from 'react'
import styled from 'styled-components'
import { Toast } from 'antd-mobile'
import { FadingCircle } from 'styled-spinkit'
import { useTranslation } from 'react-i18next'
import { Form } from 'formik'
import useService from 'hooks/useService'
import useSecurityForm from 'hooks/useSecurityForm'
import { CenterFlex, BetweenFlex, Button, Text } from 'components/El'
import SecurityBoundVerifiedFormContent from 'components/ModalKitComponents/SecurityBoundVerifiedFormContent'

const Layout = styled(CenterFlex)`
  position: relative;
  flex-direction: column;
  height: auto;
`

const FormContent = (props) => {
  const { t } = useTranslation()
  const { handleOpenServiceModel } = useService()
  const { handleSubmit, validateForm, values, loading, onFormValuesChange } = props
  useEffect(() => { 
    onFormValuesChange && onFormValuesChange({ wp_password: values.wp_password })
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [values])
  return (
     <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
      <CenterFlex
        flexDirection="column"
        height="auto"
        padding="10px 20px"
      >
        <SecurityBoundVerifiedFormContent {...props} />
        <BetweenFlex height="auto" pt="10px">
          <Button
            width="48%"
            height="40px"
            bg="#e1f1ff"
            color="#5180f6"
            fontSize="14px" 
            onClick={() => {
              handleOpenServiceModel()
            }}
          >{t('联系客服')}</Button>
          <Button
            width="48%"
            height="40px"
            bg="#5180f6"
            color="#fff"
            fontSize="14px" 
            onClick={() => {
              if (loading) return
              validateForm().then((e) => {
                const errorsText = Object.values(e).join(',')
                if (errorsText) {
                  Toast.info(errorsText || '校验失败')
                } else {
                  handleSubmit()
                }
              }).catch((error) => {
                console.log(error)
              })
            }}
          >
            {loading ? (
              <>
                <CenterFlex width="18px" height="18px">
                  <FadingCircle size={16} color="#fff" />
                </CenterFlex>
                <Text fontSize="14px" color="#fff" ml="5px">
                  {t('提交中')}...
                </Text>
              </>
            ) : (
              <Text fontSize="14px" color="#fff">
                {t('确定')}
              </Text>
            )}
          </Button>
        </BetweenFlex>
      </CenterFlex>
    </Form>   
  )
}

const SecurityComponent = props => { 
  const { hideClick, extra = {} } = props
  const { showWpPassword = true, onFinished } = extra
  let initialValues = {}
  if (showWpPassword) {
    initialValues.wp_password = ''
  }
  if (extra?.initialValues) {
    initialValues = {...initialValues, ...extra.initialValues}
  }
  return useSecurityForm({
    ...props,
    ...extra,
    initialValues: initialValues,
    WrappedForm: FormContent,
    onSuccess: ({ props, values }) => {
      if (onFinished) {
        onFinished({ values, hideClick })
      } else {
        hideClick && hideClick()
      }     
    },
    onError: ({ error }) => {
      hideClick && hideClick()
      error && Toast.fail(error.message, 2)
    }
  })
}

const SecuritySecurityBindVerified = props => {
  return (
    <Layout>
      <SecurityComponent {...props} />
    </Layout>
  )
}
export default SecuritySecurityBindVerified
