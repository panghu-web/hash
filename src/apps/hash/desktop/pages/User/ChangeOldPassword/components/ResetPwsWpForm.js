import React, { useMemo } from 'react'
// import styled from 'styled-components'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Form } from 'formik'
import { navigate } from '@reach/router'
import FormField from 'components/FormField'
import { CenterFlex, Text, Button, BetweenFlex } from 'components/El'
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
        borderRadius="8px"
        padding="15px 10px"
        style={{ position: 'relative' }}
      >
        <BetweenFlex padding="0 0 10px">
          <Text color={'#575e71'} style={{ textAlign: 'left' }}>
            资金密码
          </Text>
          <Text
            fontSize="12px"
            color="active"
            onClick={() => navigate('/user/reset_wp')}
          >
            {t('忘记密码？')}
          </Text>
        </BetweenFlex>

        <FormField
          label={t('资金密码')}
          placeholder={t('请输入资金密码')}
          name="wp_password"
          type="password"
          errors={errors}
          touched={touched}
          icon="wp_password"
        />

        {!is_temp_pwd_user && (
          <>
            <BetweenFlex padding="0 0 10px">
              <Text color={'#575e71'}>旧登录密码</Text>
              <Text
                color="active"
                fontSize="12px"
                onClick={() => navigate('/user/change_password')}
              >
                {t('忘记密码？')}
              </Text>
            </BetweenFlex>
            <FormField
              label={t('旧密码')}
              placeholder={t('请输入旧密码')}
              name="old_password"
              type="password"
              errors={errors}
              touched={touched}
              icon="password"
            />
          </>
        )}
        <Text
          color={'#575e71'}
          style={{ margin: '10px', textAlign: 'left', width: '100%' }}
        >
          新登录密码
        </Text>

        <FormField
          label={t('新密码')}
          placeholder={t('请输入新密码')}
          name="new_password"
          type="password"
          errors={errors}
          touched={touched}
          icon="password"
        />
        <Text
          color={'#575e71'}
          style={{ margin: '10px', textAlign: 'left', width: '100%' }}
        >
          确认新登录密码
        </Text>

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
