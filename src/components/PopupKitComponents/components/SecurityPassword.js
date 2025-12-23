import React, { useMemo } from 'react'
import styled from 'styled-components'
import { Toast } from 'antd-mobile'
import { FadingCircle } from 'styled-spinkit'
import { useTranslation } from 'react-i18next'
import { Form /*Field, /*, ErrorMessage*/ } from 'formik'
import { navigate } from '@reach/router'
// import withIconField from 'hoc/withIconField'
import { CenterFlex, Text, Button, BetweenFlex } from 'components/El'
import withSecurity from 'hoc/withSecurity'
import { SplitInputField } from 'components/FormField'
// import { setLocalCache } from 'utils'

const Layout = styled(CenterFlex)`
  position: relative;
  height: auto;
  margin-top: 15px;
`
// const Fields = styled(Field)`
//   border: 1px solid #e7ebf9;
//   background: #fff;
//   height: 40px;
//   width: 100%;
//   border-radius: 8px;
//   padding: 0 10px;
//   box-sizing: border-box;
//   font-size: 12px;
//   color: #333;
//   ::placeholder {
//     color: #aab7cf;
//     font-size: 12px;
//   }
// `
// const ErrorText = styled.div`
//   color: #ff3636;
//   position: absolute;
//   bottom: -16px;
//   left: 0;
//   font-size: 12px;
// `

// const TextField = withIconField(Fields)

const WpForm = ({
  loading,
  isCheckAddress,
  values,
  errors,
  touched,
  setFieldValue = () => {},
  handleSubmit,
  renderTabs,
  currentTab,
  isActived,
  onClose
}) => {
  const { t } = useTranslation()

  return (
    <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
      <CenterFlex flexDirection="column" bg="#fff" padding="0 15px 15px 15px">
        <BetweenFlex height="auto" color="#333" fontSize="12px" mb="10px">
          <Text lineHeight="30px" color="#575e71" fontSize="14px">
            {t('资金密码')}
          </Text>

          <Text
            fontSize="14px"
            color="active"
            onClick={() => {
              navigate('/user/reset_wp')
              onClose && onClose()
            }}
          >
            {t('忘记资金密码')}？
          </Text>
        </BetweenFlex>
        <SplitInputField name="wp_password" />
        {renderTabs({
          customStyle: {
            margin: '10px 0'
          }
        })}

        <CenterFlex
          bg={isActived ? 'active' : '#ccc'}
          height="40px"
          borderRadius="8px"
          mt="20px"
        >
          <Button
            color="white"
            width="100%"
            height="100%"
            type="submit"
            bg={isActived ? 'active' : '#ccc'}
            disabled={!isActived}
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
  const { isCheckAddress = false, onClose, extra = {} } = props

  const { onSuccess, next = 'checkFundPassword', cardId, type } = extra || {}

  const tabList = useMemo(() => {
    return [
      {
        label: '谷歌验证',
        value: 'google'
      }
    ]
  }, [])
  const Com = withSecurity({
    next: next || 'checkFundPassword',
    cardId,
    type,
    ...(next === 'checkFundPassword' && { tabList }),
    onSuccess: ({ data, values, ...props }) => {
      if (onSuccess) {
        onSuccess({ data, values, ...props })
        onClose && onClose()
        return
      }
      if (isCheckAddress) {
        onClose && onClose(values?.wp_password)
      } else {
        navigate(`/user/switch_auth`, { state: data })
        onClose && onClose()
      }
    },
    onError: ({ error }) => {
      if (error) {
        if (!isCheckAddress) {
          onClose && onClose()
        }
        error && Toast.fail(error.message, 2)
      }
    },
    ...( { isControlTab: next !== 'checkFundPassword' })
  })(WpForm)
  return useMemo(() => {
    return <Com {...props} />
  }, [props])
}

const SecurityPassword = props => {
  return (
    <Layout>
      <SecurityCom {...props} />
    </Layout>
  )
}

export default SecurityPassword
