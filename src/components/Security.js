import React, { useState, useMemo, useCallback, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import FormField from 'components/FormField'
import { Text, Flex, StartFlex, CenterFlex } from 'components/El'
import MySelect from 'components/MySelect'
import { useDispatch, useSelector } from 'react-redux'
import { Toast } from 'antd-mobile'
import withForm from 'hoc/withForm'
import {
  changeSecurityStep1Schema,
  changeSecurityGoogleStep1Schema,
  changeSecurityStep2Schema
} from 'schema/user'
import {
  changeSecurityStep1,
  changeSecurityGoogleStep1,
  changeSecurityStep2
} from 'slices/user'
import { ListLoading } from 'components/Loading'
import { FadingCircle } from 'styled-spinkit'
import Service from 'components/Service'
import { navigate } from '@reach/router'
import { fetchSecurityQuestions } from 'slices/hash'

//验证
export const SecurityField = ({
  values,
  setFieldValue,
  errors = {},
  touched,
  formField={},
  _security_question = '',
  _security_reminder = '',
  _label_height = '30px',
  _showTip = true,
  security_code_field = 'security_code',
  ...propps
}) => {
  const { t } = useTranslation()
  const { security_question, security_reminder } = useSelector(
    state => state.user
  )
  useEffect(() => {
    const questionToUse = _security_question || security_question
    setFieldValue('security_question', questionToUse)
  }, [
    security_code_field,
    security_question,
    _security_question,
    setFieldValue,
    values
  ])
  return (
    <>
      <StartFlex height={_label_height}>
        <Text lineHeight={_label_height} color="#575e71" fontSize="14px">
          {t(formField?.security_question_label || '请输入密保答案')}
        </Text>
      </StartFlex>
      <StartFlex
        border="1px solid #E7EBF9"
        bg="#F6F9FE"
        borderRadius="8px"
        fontSize="14px"
        color="#575E71"
        padding="0 12px"
        height="40px"
        style={{
          minHeight: '40px'
        }}
        // mb="10px"
      >
        {security_question || values?.security_question || _security_question}
      </StartFlex>
      {_showTip && (
        <StartFlex height="auto">
          <Text lineHeight="30px" color="#575e71" fontSize="14px">
            {t(formField?.security_reminder_label ||'密保提示')}：
            {security_reminder ||
              values?.security_reminder ||
              _security_reminder}
          </Text>
        </StartFlex>
      )}
      <FormField
        label={t(formField?.security_code_label || '密保答案')}
        style={{
          background: '#fff',
          paddingLeft: '15px'
        }}
        placeholder={t(formField?.security_code_placeholder || '请输入答案')}
        name={security_code_field}
        type="text"
        errors={errors}
        touched={touched}
        icon={null}
        {...propps}
      />
    </>
  )
}

//绑定and重置
export const SetSecurity = ({
  values,
  setFieldValue,
  errors = {},
  touched,
  isReset = false,
  security_question_field = 'security_question',
  security_code_field = 'security_code',
  security_reminder_field = 'security_reminder',
  ...propps
}) => {
  const { t } = useTranslation()
  const { security_questions } = useSelector(state => state.hash)
  const dispatch = useDispatch()
  // 获取密保问题列表
  useEffect(() => {
    if (!security_questions || security_questions.length === 0) {
      dispatch(fetchSecurityQuestions())
    }
  }, [dispatch, security_questions])
  useEffect(() => {
    if (values[security_question_field]) {
      return
    }
    setFieldValue(security_question_field, security_questions[0])
  }, [
    dispatch,
    security_question_field,
    security_questions,
    setFieldValue,
    values
  ])
  return (
    <>
      <StartFlex height="auto">
        <Text lineHeight="30px" color="#575e71" fontSize="14px">
          {isReset ? t('请设置新的密保问题和答案') : t('请设置密保问题和答案')}
        </Text>
      </StartFlex>
      <MySelect
        options={security_questions?.map(s => ({
          label: s,
          value: s
        }))}
        value={values[security_question_field]}
        onChange={r => {
          setFieldValue(security_question_field, r.value)
        }}
        style={{ marginBottom: '10px' }}
      />
      <FormField
        label={t('密保答案')}
        style={{
          background: '#fff',
          paddingLeft: '15px'
        }}
        placeholder={t('请输入密保答案')}
        name={security_code_field}
        type="text"
        errors={errors}
        touched={touched}
        icon={null}
      />
      <StartFlex height="auto">
        <Text lineHeight="30px" color="#575e71" fontSize="14px">
          {isReset ? t('请设置密保答案提示') : t('请设置密保答案提示')}
        </Text>
      </StartFlex>

      <FormField
        label={t('密保答案提示')}
        style={{
          background: '#fff',
          paddingLeft: '15px'
        }}
        placeholder={t('请输入密保答案提示')}
        name={security_reminder_field}
        type="text"
        errors={errors}
        touched={touched}
        icon={null}
      />
    </>
  )
}

export const SecurityTips = () => {
  return (
    <Flex height="auto" flexDirection="column">
      <Text color="#FF3636" fontSize="12px" lineHeight="20px">
        温馨提示：
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        1.
        <Text color="#FF3636" fontSize="12px" lineHeight="20px">
          密保答案
        </Text>
        为重要个人信息，可通过多种途径进行验证。
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        2.
        <Text color="#FF3636" fontSize="12px" lineHeight="20px">
          密保答案
        </Text>
        与账号安全密切相关，请务必妥善保管，切勿透露给他人！
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        3.
        <Text color="#FF3636" fontSize="12px" lineHeight="20px">
          设置密保提示以防忘记密码，例：我的生日
        </Text>
      </Text>
    </Flex>
  )
}

//更换密保第一步
const FirstStepFormUi = ({
  handleSubmit,
  values,
  setFieldValue,
  validateForm,
  setFieldError,
  errors,
  touched,
  switchVerificationMethod,
  isGoogle,
  ...props
}) => {
  const { t } = useTranslation()
  const { two_factor_auth, loading } = useSelector(state => state.user)
  return (
    <>
      {loading && <ListLoading />}
      {two_factor_auth?.enabled_google && isGoogle ? (
        <CenterFlex height="auto" style={{ position: 'relative' }}>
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
        </CenterFlex>
      ) : (
        <SecurityField
          values={values}
          errors={errors}
          touched={touched}
          setFieldValue={setFieldValue}
        />
      )}

      <Text lineHeight="30px" color="#575e71" fontSize="14px">
        {t('资金密码')}
      </Text>
      <FormField
        label={t('资金密码')}
        placeholder={t('请输入资金密码')}
        name="wp_password"
        type="password"
        errors={errors}
        touched={touched}
        icon={null}
        style={{
          padding: '0 15px'
        }}
      />
      <StartFlex>
        {two_factor_auth?.enabled_google && (
          <Text
            color="active"
            fontSize="14px"
            style={{
              cursor: 'pointer'
            }}
            onClick={switchVerificationMethod}
          >
            {isGoogle ? '使用密保验证' : '使用谷歌验证'}
          </Text>
        )}
      </StartFlex>
      <CenterFlex height="auto" padding="10px 0 0">
        <CenterFlex
          height="40px"
          bg={true ? 'active' : '#c5cee0'}
          borderRadius="8px"
          style={{
            cursor: 'pointer'
          }}
          onClick={() => {
            if (loading) return
            validateForm().then(e => {
              const errorsText = Object.values(e).join(',')
              if (errorsText) {
                Toast.fail(errorsText, 1.5)
              } else {
                handleSubmit()
              }
            })
          }}
        >
          {loading ? (
            <>
              <CenterFlex width="18px" height="18px">
                <FadingCircle size={16} color={'white'} />
              </CenterFlex>
              <Text fontSize="14px" color="white" ml="5px">
                loading...
              </Text>
            </>
          ) : (
            <Text fontSize="14px" color={true ? 'white' : '#909fbb'}>
              {t('确定')}
            </Text>
          )}
        </CenterFlex>
      </CenterFlex>
      <Service />
    </>
  )
}
export const ChangeSecurityFirstStepContent = () => {
  const { two_factor_auth, security_question } = useSelector(
    state => state.user
  )
  const [isGoogle, setIsGoogle] = useState(two_factor_auth?.enabled_google)
  const initialValues = useMemo(
    () => ({
      ...(isGoogle
        ? {
            google_code: ''
          }
        : {
            security_question,
            security_code: ''
          }),
      wp_password: ''
    }),
    [isGoogle, security_question]
  )
  const action = useMemo(
    () => (isGoogle ? changeSecurityGoogleStep1 : changeSecurityStep1),
    [isGoogle]
  )
  const validationSchema = useMemo(
    () =>
      isGoogle ? changeSecurityGoogleStep1Schema : changeSecurityStep1Schema,
    [isGoogle]
  )
  const Component = useMemo(
    () =>
      withForm({
        initialValues,
        validationSchema,
        action,
        onSuccess: ({ props, values, data }) => {
          navigate('/user/changeSecuritySecondStep', { state: data })
        },
        onError: ({ error }) => {
          Toast.fail(error?.message, 2)
        }
      })(FirstStepFormUi),
    [action, initialValues, validationSchema]
  )
  const switchVerificationMethod = useCallback(() => {
    setIsGoogle(r => !r)
  }, [])
  return (
    <StartFlex
      flexDirection="column"
      alignItems="flex-start"
      height="auto"
      background="#fff"
    >
      <Component
        switchVerificationMethod={switchVerificationMethod}
        isGoogle={isGoogle}
      />
    </StartFlex>
  )
}

//更换密保第二步
const SecondStepFormUi = ({
  handleSubmit,
  values,
  setFieldValue,
  validateForm,
  setFieldError,
  errors,
  touched,
  ...props
}) => {
  const { t } = useTranslation()
  const { loading } = useSelector(state => state.user)
  return (
    <>
      {loading && <ListLoading />}
      <SetSecurity
        values={values}
        errors={errors}
        touched={touched}
        setFieldValue={setFieldValue}
      />
      <SecurityTips />
      <CenterFlex height="auto" padding="10px 0 0">
        <CenterFlex
          height="40px"
          bg={true ? 'active' : '#c5cee0'}
          borderRadius="8px"
          style={{
            cursor: 'pointer'
          }}
          onClick={() => {
            if (loading) return
            validateForm().then(e => {
              const errorsText = Object.values(e).join(',')
              if (errorsText) {
                Toast.fail(errorsText, 1.5)
              } else {
                handleSubmit()
              }
            })
          }}
        >
          {loading ? (
            <>
              <CenterFlex width="18px" height="18px">
                <FadingCircle size={16} color={'white'} />
              </CenterFlex>
              <Text fontSize="14px" color="white" ml="5px">
                loading...
              </Text>
            </>
          ) : (
            <Text fontSize="14px" color={true ? 'white' : '#909fbb'}>
              {t('确定')}
            </Text>
          )}
        </CenterFlex>
      </CenterFlex>
      <Service />
    </>
  )
}
export const ChangeSecuritySecondStepContent = ({ security_key }) => {
  const { security_question, security_reminder } = useSelector(
    state => state.user
  )
  const Component = useMemo(
    () =>
      withForm({
        initialValues: {
          security_key: security_key,
          security_question: security_question,
          security_reminder: security_reminder,
          security_code: ''
        },
        validationSchema: changeSecurityStep2Schema,
        validateOnChange: true,
        action: changeSecurityStep2,
        onSuccess: ({ props, values, data }) => {
          navigate('/user/safety')
          Toast.success('密保修改成功', 2)
        },
        onError: ({ error }) => {
          error && Toast.fail(error.message, 2)
        }
      })(SecondStepFormUi),
    [security_key, security_question, security_reminder]
  )

  return (
    <StartFlex
      flexDirection="column"
      alignItems="flex-start"
      height="auto"
      background="#fff"
    >
      <Component />
    </StartFlex>
  )
}
