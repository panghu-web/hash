import React, { useMemo } from 'react'
// import styled from 'styled-components'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Form } from 'formik'
import { navigate } from '@reach/router'
import FormField from 'components/FormField'
import { CenterFlex, Text, Button } from 'components/El'
import HelpServer from 'components/HelpServer'

//旧密码or临时密码 重置密码
const ResetPwsWpForm = ({
  setStep,
  handleSubmit,
  values,
  errors,
  touched,
  setFieldValue,
  ...props
}) => {
  const { is_temp_pwd_user, two_factor_auth } = useSelector(state => state.user)
  const { t } = useTranslation()
  // const [active, setActive] = useState(false)
  const enabled_google = two_factor_auth?.enabled_google || false
  // useEffect(() => {
  //   if (enabled_google && Boolean(values.old_password) && Boolean(values.new_password) && Boolean(values.new_password2) && Boolean(values.google_code)) {
  //     setActive(true)
  //   } if (!enabled_google && Boolean(values.old_password) && Boolean(values.new_password) && Boolean(values.new_password2)) {
  //     setActive(true)
  //   } else {
  //     setActive(false)
  //   }
  // }, [enabled_google, values])
  const active = useMemo(() => {
    if (enabled_google) {
      return (
        Boolean(values.wp_password) &&
        Boolean(values.old_password) &&
        Boolean(values.new_password) &&
        Boolean(values.new_password2) &&
        Boolean(values.google_code)
      )
    } else {
      return (
        Boolean(values.wp_password) &&
        Boolean(values.old_password) &&
        Boolean(values.new_password) &&
        Boolean(values.new_password2)
      )
    }
  }, [enabled_google, values])
  return (
    <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
      <CenterFlex
        flexDirection="column"
        bg="#fff"
        boxShadow="0 0 12px 0 #cfdff0"
        borderRadius="8px"
        padding="15px 10px"
        style={{ position: 'relative' }}
      >
        <Text
          fontSize="12px"
          color="active"
          style={{
            position: 'absolute',
            right: '27px',
            top: '30px',
            zIndex: 2
          }}
          onClick={() => navigate('/user/reset_wp')}
        >
          {t('忘记密码？')}
        </Text>
        <FormField
          label={t('资金密码')}
          placeholder={t('请输入资金密码')}
          name="wp_password"
          type="password"
          errors={errors}
          touched={touched}
          icon="wp_password"
        />
        <Text
          fontSize="12px"
          color="active"
          style={{
            position: 'absolute',
            right: '27px',
            top: '90px',
            zIndex: 10
          }}
          onClick={() => navigate('/change_password')}
        >
          {t('忘记密码？')}
        </Text>
        {!is_temp_pwd_user && (
          <FormField
            label={t('旧密码')}
            placeholder={t('请输入旧密码')}
            name="old_password"
            type="password"
            errors={errors}
            touched={touched}
            icon="password"
          />
        )}
        <FormField
          label={t('新密码')}
          placeholder={t('请输入新密码')}
          name="new_password"
          type="password"
          errors={errors}
          touched={touched}
          icon="password"
        />
        <FormField
          label={t('确认密码')}
          placeholder={t('请再次输入新密码')}
          name="new_password2"
          type="password"
          errors={errors}
          touched={touched}
          icon="password"
        />
        {enabled_google && (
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
        )}

        <CenterFlex bg="active" height="40px" borderRadius="8px">
          <Button
            color="white"
            width="100%"
            height="100%"
            fontSize="14px"
            fontWeight="bold"
            type="submit"
            disabled={!active}
            bg={!active ? '#c5cee0' : 'active'}
          >
            {t('确认')}
          </Button>
        </CenterFlex>
      </CenterFlex>
      <HelpServer mt="10px" />
    </Form>
  )
}

export default ResetPwsWpForm
