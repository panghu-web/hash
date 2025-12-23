import React, { useMemo } from 'react'
import styled from 'styled-components'
import { Toast } from 'antd-mobile'
import { FadingCircle } from 'styled-spinkit'
import { useTranslation } from 'react-i18next'
import { Field, Form, ErrorMessage } from 'formik'
import { navigate } from '@reach/router'
import withIconField from 'hoc/withIconField'
import { CenterFlex, BetweenFlex, Text, Button } from 'components/El'
import withSecurity from 'hoc/withSecurity'
import { withSecurityPasswordSchema } from 'schema/cashier'
import { updateGoogleSwitch } from 'slices/security'

const Layout = styled(CenterFlex)`
  position: relative;
  height: auto;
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

const WpForm = ({ loading, handleSubmit, onClose }) => {
  const { t } = useTranslation()
  return (
    <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
      <CenterFlex flexDirection="column" bg="#fff" padding="15px">
        <BetweenFlex mb="5px">
          <Text color="#575e71" fontSize="12px">
            资金密码
          </Text>
          <Text
            fontSize="12px"
            color="active"
            onClick={() => {
              onClose && onClose()
              navigate('/user/reset_wp')
            }}
          >
            {t('忘记密码？')}
          </Text>
        </BetweenFlex>
        <CenterFlex style={{ position: 'relative' }}>
          <Field
            name="wp_password"
            component={TextField}
            placeholder={'请输入资金密码'}
            type="password"
          />

          <ErrorMessage component={ErrorText} name={'wp_password'} />
        </CenterFlex>

        <BetweenFlex height="auto" mt="20px">
          <Button
            color="white"
            width="48%"
            height="40px"
            type="submit"
            bg="#e1f1ff"
            borderRadius="8px"
          >
            <Text fontSize="14px" color={'active'}>
              {t('暂不开启')}
            </Text>
          </Button>
          <Button
            color="white"
            width="48%"
            height="40px"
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
                {t('开启')}
              </Text>
            )}
          </Button>
        </BetweenFlex>
      </CenterFlex>
    </Form>
  )
}

const SecurityCom = props => {
  const { hideClick } = props
  const Com = withSecurity({
    initialValues: {
      wp_password: ''
    },
    next: 'checkFundPassword',
    validationSchema: () => withSecurityPasswordSchema(),
    onSuccess: ({ props, data }) => {
      // eslint-disable-next-line no-unused-expressions
      props
        ?.dispatch(
          updateGoogleSwitch({
            enabled_google: true,
            tfa_key: data?.data?.tfa_key || ''
          })
        )
        .then(res => {
          if (res.code === 0 || res.code === '0') {
            Toast.success('谷歌验证器应用已开启', 2)
            hideClick && hideClick()
          }
        })
        .catch(error => {
          Toast.fail(error?.message, 2)
        })
    },
    onError: ({ error }) => {
      hideClick && hideClick()
      error && Toast.fail(error.message, 2)
    }
  })(WpForm)
  return useMemo(() => {
    return <Com {...props} />
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

const SecurityGooglePassword = props => {
  return (
    <Layout>
      <SecurityCom {...props} />
    </Layout>
  )
}
export default SecurityGooglePassword
