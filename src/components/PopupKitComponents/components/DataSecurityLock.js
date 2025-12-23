import React, { useEffect, useMemo, useState } from 'react'
import styled from 'styled-components'
import { Toast } from 'antd-mobile'
import { FadingCircle } from 'styled-spinkit'
import { useTranslation } from 'react-i18next'
import { Form } from 'formik'
import { navigate } from '@reach/router'
import {
  CenterFlex,
  Text,
  Button,
  StartFlex,
  ColumnFlex,
  BetweenFlex
} from 'components/El'
import withSecurity from 'hoc/withSecurity'
import { getSecurityPasswordSchema } from 'schema/cashier'
import { shallowEqual, useDispatch, useSelector } from 'react-redux'
import FormField, { SplitInputField } from 'components/FormField'
import { SecurityField } from 'components/Security'
import Select from 'components/Select'
import useStartBehavior from 'hooks/useStartBehavior'
import * as Yup from 'yup'
import { setSecurityLock } from 'slices/user'
const Layout = styled(CenterFlex)`
  position: relative;
  height: auto;
  margin-top: 15px;
`

const WpForm = ({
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
  const {
    loading,
    security_question,
    security_reminder,
    data_security_lock
  } = useSelector(state => state.user, shallowEqual)
  const { locked } = data_security_lock || {}
  useEffect(() => {
    setFieldValue('security_question', security_question)
  }, [security_question, setFieldValue])
  return (
    <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
      <CenterFlex flexDirection="column" bg="#fff" padding="0 15px 15px 15px">
        <SecurityField
          values={values}
          errors={errors}
          touched={touched}
          setFieldValue={setFieldValue}
          _security_question={security_question}
          _security_reminder={security_reminder}
          security_code_field="security_code"
        />

        {renderTabs({
          customStyle: {
            margin: '10px 0'
          }
        })}

        {['wh_password'].includes(currentTab) && (
          <>
            <BetweenFlex height="auto" color="#333" fontSize="12px" mb="10px">
              <Text lineHeight="30px" color="#575e71" fontSize="14px">
                {t('资金密码')}
              </Text>

              <Text
                fontSize="14px"
                color="active"
                onClick={() => navigate('/user/reset_wp')}
              >
                {t('忘记资金密码')}？
              </Text>
            </BetweenFlex>
            <SplitInputField name="wp_password" />
          </>
        )}
        {['google'].includes(currentTab) && (
          <ColumnFlex height="auto">
            <StartFlex margin="5px 0">
              <Text color="#6476a0" fontSize="14px">
                谷歌验证码
              </Text>
            </StartFlex>
            <FormField
              label={t('谷歌验证码')}
              placeholder={t('请输入谷歌验证码')}
              name="google_code"
              type="text"
              errors={errors}
              touched={touched}
              icon="username"
              suffix="copy"
              onPaste={text => setFieldValue('google_code', text)}
            />
          </ColumnFlex>
        )}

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
                {!locked ? t('关闭') : t('下一步,设置开启时间')}
              </Text>
            )}
          </Button>
        </CenterFlex>
      </CenterFlex>
    </Form>
  )
}
const SetTimeForm = ({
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
  const { loading } = useSelector(state => state.user, shallowEqual)
  return (
    <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
      <CenterFlex
        flexDirection="column"
        bg="#fff"
        padding="0 15px 15px 15px"
        style={{
          gap: '10px'
        }}
      >
        <Select
          options={[
            { label: '30分钟', value: 1800 },
            { label: '2小时', value: 7200 },
            { label: '12小时', value: 43200 },
            { label: '24小时', value: 86400 }
          ]}
          value={values.ttl}
          onChange={value => {
            setFieldValue('ttl', value)
          }}
          style={{ marginBottom: 0 }}
          placeholder="请选择开启时间"
        />
        <StartFlex>
          <Text
            color="#FF3636"
            style={{
              textAlign: 'left'
            }}
          >
            注意：账号退出系统默认关闭我的推广，登陆后需重新设置开启
          </Text>
        </StartFlex>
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
                {t('确定')}
              </Text>
            )}
          </Button>
        </CenterFlex>
      </CenterFlex>
    </Form>
  )
}
const SecurityCom = props => {
  const { onClose, setStep, setTftKey } = props
  const { t } = useTranslation()
  const { data_security_lock } = useSelector(state => state.user)
  const { locked } = data_security_lock || {}
  const dispatch = useDispatch()
  const initialValues = {
    security_code: '',
    security_question: ''
  }
  const tabList = [
    {
      label: t('资金密码'),
      value: 'wh_password',
      schemaList: {
        wp_password: '',
        ...initialValues
      }
    },

    {
      label: t('谷歌验证码'),
      value: 'google',
      schemaList: {
        google_code: '',
        ...initialValues
      }
    }
  ]
  const Com = withSecurity({
    initialValues,
    next: 'checkSecurityLock',
    validationSchema: values => {
      const schemaList = Object.keys(
        tabList?.find(tab => tab.value === values?.currentTab)?.schemaList || {}
      )
      return getSecurityPasswordSchema(schemaList)
    },
    onSuccess: ({ data, values }) => {
      setTftKey(data?.tfa_key)
      if (!locked) {
        dispatch(setSecurityLock({ ttl: 0, tfa_key: data?.tfa_key }))
          .then(() => {
            onClose && onClose()
            Toast.success('设置成功', 2)
          })
          .catch(error => {
            error && Toast.fail(error.message, 2)
          })
      } else {
        setStep(1)
      }
    },
    onError: ({ error }) => {},
    tabList,
    isControlTab: true
  })(WpForm)
  return useMemo(() => {
    return <Com {...props} />
  }, [props])
}
// 时间 设置
const SetTimeCom = props => {
  const { isCheckAddress = false, onClose, tftKey } = props

  const { startSecurityCenter } = useStartBehavior()
  const initialValues = {
    ttl: 1800,
    tfa_key: tftKey
  }

  const Com = withSecurity({
    initialValues,
    next: 'setSecurityLock',
    validationSchema: Yup.object().shape({
      ttl: Yup.number().required('请选择开启时间')
    }),
    onSuccess: ({ data, values }) => {
      Toast.success('设置成功', 2)
      onClose && onClose()
      startSecurityCenter()
    },
    onError: ({ error }) => {
      if (!isCheckAddress) {
        onClose && onClose()
      }
      error && Toast.fail(error.message, 2)
    }
  })(SetTimeForm)
  return useMemo(() => {
    return <Com {...props} />
  }, [props])
}

const SecurityPassword = props => {
  const [step, setStep] = useState(0)
  const [tfa_key, setTftKey] = useState('')

  return useMemo(
    () => (
      <Layout>
        {step === 0 && (
          <SecurityCom {...props} setStep={setStep} setTftKey={setTftKey} />
        )}
        {step === 1 && (
          <SetTimeCom {...props} setStep={setStep} tftKey={tfa_key} />
        )}
      </Layout>
    ),
    [props, step, tfa_key]
  )
}

export default SecurityPassword
