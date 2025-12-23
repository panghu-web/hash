import React, { useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Toast } from 'antd-mobile'
import { CenterFlex, Text, ColumnFlex, Button, StartFlex } from 'components/El'
import { useDispatch } from 'react-redux'
import { navigate } from '@reach/router'
import { setShowModal } from 'slices/ui'
import useService from 'hooks/useService'
import withSecurity from 'hoc/withSecurity'
import { Form } from 'formik'
import { SplitInputField } from 'components/FormField'

const FormUi = ({
  handleSubmit,
  setFieldValue,
  validateForm,
  setFieldError,
  errors,
  touched,
  odds = [],
  _security_question = '',
  _showTip = true,
  _security_reminder = '',

  isMin = true,
  _label_height = '30px',
  extra = {},
  security_code_field = 'security_code',
  hideClick,
  renderTabs,
  isActived,
  loading,
  ...props
}) => {
  const { t } = useTranslation()
  const { handleOpenServiceModel } = useService()

  console.log('extra', extra)
  const { values } = extra || {}
  const { username = '', password = '' } = values || {}

  useEffect(() => {
    setFieldValue('username', username)
  }, [username, password, setFieldValue])
  useEffect(() => {
    setFieldValue('password', password)
  }, [password, setFieldValue])
  return useMemo(() => {
    return (
      <ColumnFlex padding="10px">
        <Form style={{ width: '100%' }} onSubmit={handleSubmit}>
          <ColumnFlex style={{ gap: '10px' }}>
            {/* <ColumnFlex>
              <Text color="#FF3636">
                您的账号信息存在泄漏风险,需进行安全认证
              </Text>
              <ColumnFlex
                padding="10px"
                bg="#F6F9FE"
                style={{
                  alignItems: 'flex-start',
                  gap: '5px'
                }}
              >
                <Text color="#333333" fontSize="12px">
                  登录信息
                </Text>
                <StartFlex style={{ gap: '10px' }}>
                  <Text color="#909fbb" fontSize="12px">
                    上次
                  </Text>
                  <Text color="#909fbb" fontSize="12px">
                    {lastLoginArea}
                  </Text>
                  <Text color="#909fbb" fontSize="12px">
                    {addEllipsis(last_login_ip)}
                  </Text>
                </StartFlex>
                <StartFlex style={{ gap: '10px' }}>
                  <Text color="#909fbb" fontSize="12px">
                    当前
                  </Text>
                  <Text color="#909fbb" fontSize="12px">
                    {currentLoginArea}
                  </Text>
                  <Text color="#909fbb" fontSize="12px">
                    {addEllipsis(current_login_ip)}
                  </Text>
                </StartFlex>
              </ColumnFlex>
            </ColumnFlex> */}
            <StartFlex>
              <Text lineHeight="30px" color="#575e71" fontSize="14px">
                {t('资金密码')}
              </Text>
            </StartFlex>

            <SplitInputField />
            <StartFlex>
              <Text lineHeight="30px" color="#575e71" fontSize="14px">
                {t('确认资金密码')}
              </Text>
            </StartFlex>
            <SplitInputField name="wp_password2" />
            {renderTabs()}
            <CenterFlex
              height="auto"
              padding="10px 10px 0"
              style={{ gap: '10px' }}
            >
              <CenterFlex
                bg="#e1f1ff"
                color="active"
                fontSize="14px"
                height="40px"
                width="100%"
                borderRadius="8px"
                onClick={() => {
                  handleOpenServiceModel()
                }}
                style={{
                  cursor: 'pointer'
                }}
              >
                {t('联系客服')}
              </CenterFlex>
              <Button
                height="40px"
                bg={isActived ? 'active' : '#c5cee0'}
                borderRadius="8px"
                disabled={!isActived}
                type="submit"
                style={{
                  cursor: 'pointer'
                }}
              >
                {loading ? (
                  <>
                    <Text fontSize="14px" color="white" ml="5px">
                      loading...
                    </Text>
                  </>
                ) : (
                  <Text fontSize="14px" color={true ? 'white' : '#909fbb'}>
                    {t('确定')}
                  </Text>
                )}
              </Button>
            </CenterFlex>
            {/* <Service /> */}
          </ColumnFlex>
        </Form>
      </ColumnFlex>
    )
  }, [renderTabs, t, isActived, loading, handleOpenServiceModel, handleSubmit])
}

//初始绑定资金密码 密保问题 重置密码
const SaveConfirm = ({ extra, hideClick }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()

  const Component = useMemo(
    () =>
      withSecurity({
        next: 'securityLogin',
        isControlTab: false,
        tabList: [
          {
            label: t('手机验证'),
            value: 'phone'
          },
          {
            label: t('邮箱验证'),
            value: 'email'
          }
        ],
        onSuccess: ({ props, values, formState }) => {
          hideClick()
          navigate('/')
          Toast.success('修改成功', 2)
          dispatch(setShowModal({ type: 'OpenGoogleAuthenticatorHint' }))
        },
        onError: ({ error }) => {
          error && Toast.fail(error.message, 2)
        }
      })(FormUi),
    [t, hideClick, dispatch]
  )
  return useMemo(() => {
    return <Component extra={extra} hideClick={hideClick} />
  }, [extra, hideClick])
}

export default SaveConfirm
