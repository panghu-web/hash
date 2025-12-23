import React, { useMemo } from 'react'
// import styled from 'styled-components'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Form } from 'formik'
import { navigate } from '@reach/router'
import FormField from 'components/FormField'
import { CenterFlex, Text, Button } from 'components/El'
import HelpServer from 'components/HelpServer'
import { SecurityField } from 'components/Security'

const ResetPwsSecurityForm = ({
  setStep,
  handleSubmit,
  values,
  errors,
  touched,
  setFieldValue,
  ...props
}) => {
  const { is_temp_pwd_user } = useSelector(state => state.user)
  const { t } = useTranslation()
  const active = useMemo(() => {
    return (
      Boolean(values.security_code) &&
      Boolean(values.security_question) &&
      Boolean(values.password) &&
      Boolean(values.new_password) &&
      Boolean(values.new_password2)
    )
  }, [values])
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
        <SecurityField
          values={values}
          errors={errors}
          touched={touched}
          setFieldValue={setFieldValue}
        />
        <Text
          fontSize="14px"
          color="active"
          style={{
            position: 'absolute',
            right: '27px',
            top: '200px',
            zIndex: 10
          }}
          onClick={() => navigate('/change_password')}
        >
          {t('忘记密码？')}
        </Text>
        <CenterFlex height="10px" />
        {!is_temp_pwd_user && (
          <FormField
            label={t('旧密码')}
            placeholder={t('请输入旧密码')}
            name="password"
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

export default ResetPwsSecurityForm
