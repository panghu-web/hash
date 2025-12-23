import React, { useMemo } from 'react'
import styled from 'styled-components'
import { Toast } from 'antd-mobile'
import { FadingCircle } from 'styled-spinkit'
import { useTranslation } from 'react-i18next'
import { Field, Form, ErrorMessage } from 'formik'
import { navigate } from '@reach/router'
import withIconField from 'hoc/withIconField'
import { CenterFlex, Text, Button } from 'components/El'
import withSecurity from 'hoc/withSecurity'
import { withSecurityAuthenticatorSchema } from 'schema/cashier'

const Layout = styled(CenterFlex)`
  position: relative;
  height: auto;
  margin-top: 15px;
`
const Fields = styled(Field)`
  border: 1px solid #e7ebf9;
  background: #fff;
  height: 40px;
  width: 100%;
  border-radius: 8px;
  padding: 0 10px;
  box-sizing: border-box;
  font-size: 12px;
  color: #333;
  ::placeholder {
    color: #aab7cf;
    font-size: 12px;
  }
`
const ErrorText = styled.div`
  color: #ff3636;
  position: absolute;
  bottom: -16px;
  left: 0;
  font-size: 12px;
`

const TextField = withIconField(Fields)

const CodeForm = ({ loading, handleSubmit, setFieldValue }) => {
  const { t } = useTranslation()
  return (
    <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
      <CenterFlex flexDirection="column" bg="#fff" padding="0 15px 15px 15px">
        <CenterFlex style={{ position: 'relative' }}>
          <Field
            name="google_code"
            component={TextField}
            placeholder={'请输入谷歌验证码'}
            type="text"
            icon="copy"
            onPaste={text => setFieldValue('google_code', text)}
          />

          <ErrorMessage component={ErrorText} name={'google_code'} />
        </CenterFlex>

        <CenterFlex bg="active" height="40px" borderRadius="8px" mt="20px">
          <Button
            color="white"
            width="100%"
            height="100%"
            type="submit"
            bg="active"
            disabled={loading}
          >
            {loading ? (
              <>
                <CenterFlex height="auto">
                  <CenterFlex width="18px" height="18px">
                    <FadingCircle size={16} color={'white'} />
                  </CenterFlex>
                  <Text fontSize="14px" color="white" ml="5px">
                    {t('校验中')}...
                  </Text>
                </CenterFlex>
              </>
            ) : (
              <Text fontSize="14px" color={'white'}>
                {t('继续')}
              </Text>
            )}
          </Button>
        </CenterFlex>
      </CenterFlex>
    </Form>
  )
}

const SecurityCom = props => {
  const { onClose, values } = props
  const Com = withSecurity({
    initialValues: {
      ...values,
      google_code: ''
    },
    next: 'tgLogin',
    validationSchema: () => withSecurityAuthenticatorSchema(),
    onSuccess: ({ data }) => {
      onClose && onClose()
      setTimeout(() => {
        navigate('/user/home')
      }, 500)
    },
    onError: ({ error }) => {
      error && Toast.fail(error.message, 2)
    }
  })(CodeForm)
  return useMemo(() => {
    return <Com {...props} />
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

const SecurityAuthenticator = props => {
  return (
    <Layout>
      <SecurityCom {...props} />
    </Layout>
  )
}
export default SecurityAuthenticator
