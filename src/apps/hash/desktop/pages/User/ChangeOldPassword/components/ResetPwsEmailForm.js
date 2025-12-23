import React, { useEffect, useState, useMemo } from 'react'
// import styled from 'styled-components'
import { useSelector, useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Form } from 'formik'
import { navigate } from '@reach/router'
import FormField from 'components/FormField'
import MessageModel from 'components/MessageModel'
import { CenterFlex, StartFlex, BetweenFlex, Text, Button } from 'components/El'
import HelpServer from 'components/HelpServer'
import { sendEmailCode } from 'slices/user'
import useService from 'hooks/useService'

//旧密码or临时密码 重置密码
const ResetPwsEmailForm = ({
  setStep,
  setMVisible,
  handleSubmit,
  values,
  errors,
  touched,
  setFieldValue,
  ...props
}) => {
  const {
    is_temp_pwd_user,
    email,
    wp_confirmed,
    address,
    two_factor_auth
  } = useSelector(state => state.user)
  const address_confirmed = Boolean(address)
  const enabled_google = two_factor_auth?.enabled_google || false
  const { t } = useTranslation()
  const dispatch = useDispatch()
  // const [active, setActive] = useState(false)
  const [visible, setVisible] = useState(false)
  const [singleVisible, setSingleVisible] = useState(false)
  const [tabVisible, setTabVisible] = useState(false)

  // useEffect(() => {
  //   if (values.old_password && values.new_password && values.new_password2) {
  //     setActive(true)
  //   } else {
  //     setActive(false)
  //   }
  // }, [values])

  const active = useMemo(() => {
    if (enabled_google) {
      return (
        Boolean(values.code) &&
        Boolean(values.old_password) &&
        Boolean(values.new_password) &&
        Boolean(values.new_password2) &&
        Boolean(values.google_code)
      )
    } else {
      return (
        Boolean(values.code) &&
        Boolean(values.old_password) &&
        Boolean(values.new_password) &&
        Boolean(values.new_password2)
      )
    }
  }, [enabled_google, values])

  useEffect(() => {
    dispatch(
      sendEmailCode({
        email: email,
        event: 'bind_email'
      })
    )
      .then(res => {})
      .catch(console.warn)
  }, [dispatch, email])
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
        <StartFlex mt="10px" mb="10px">
          <Text fontSize="12px" color="#7f7f7f" lineHeight="20px">
            {t('验证码已发送至您的')}
            <Text fontSize="12px" color="active" lineHeight="20px">
              {email}
            </Text>
            ，{t('15分钟内有效')}。
          </Text>
        </StartFlex>
        <Text
          fontSize="12px"
          color="active"
          style={{
            position: 'absolute',
            right: '27px',
            top: '90px',
            zIndex: 1
          }}
          onClick={() => {
            if (!address_confirmed && !wp_confirmed) {
              setSingleVisible(true)
            } else {
              setVisible(true)
            }
          }}
        >
          {t('未收到验证码？')}
        </Text>
        <FormField
          label={t('验证码')}
          placeholder={t('请输入验证码')}
          name="code"
          type="text"
          errors={errors}
          touched={touched}
          icon="username"
        />
        <Text
          fontSize="12px"
          color="active"
          style={{
            position: 'absolute',
            right: '27px',
            top: '150px',
            zIndex: 1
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
      <MessageModel
        mask={visible}
        model={visible}
        title={t('未收到验证码？')}
        buttonShow={false}
        Contents={EmailFormModal}
        hideMaskClick={() => {
          setVisible(false)
        }}
        hideClick={() => {
          setVisible(false)
          setTabVisible(true)
        }}
        style={{
          height: 'auto',
          width: '86%',
          background: 'none'
        }}
      />
      <MessageModel
        mask={singleVisible}
        model={singleVisible}
        title={t('未收到验证码？')}
        buttonShow={false}
        Contents={SingleEmailFormModal}
        hideMaskClick={() => {
          setVisible(false)
          setSingleVisible(false)
        }}
        hideClick={() => {
          setSingleVisible(false)
          setVisible(false)
        }}
        style={{
          height: 'auto',
          width: '86%',
          background: 'none'
        }}
      />
      <MessageModel
        mask={tabVisible}
        model={tabVisible}
        title={t('验证方式')}
        buttonShow={false}
        setStep={setStep}
        setMVisible={setMVisible}
        Contents={TabModal}
        hideMaskClick={() => {
          setTabVisible(false)
        }}
        hideClick={() => {
          setTabVisible(false)
        }}
        style={{
          height: 'auto',
          width: '86%',
          background: 'none'
        }}
      />
    </Form>
  )
}

const EmailFormModal = ({ hideClick }) => {
  const { t } = useTranslation()
  return (
    <StartFlex flexDirection="column" bg="#fff" padding="20px">
      <CenterFlex>
        <Text color="#575e71" fontSize="14px">
          {t(
            `1、如果收件箱无验证码邮件，请查看是否在垃圾邮件里；2、如果垃圾邮件里仍然没有验证码邮件，请更换其他验证方式。`
          )}
        </Text>
      </CenterFlex>
      <BetweenFlex height="40px" mt="20px">
        <CenterFlex
          color="active"
          fontSize="14px"
          bg="#e1f1ff"
          borderRadius="8px"
          width="48%"
          onClick={hideClick}
        >
          {t('我知道了')}
        </CenterFlex>
        <CenterFlex
          color="white"
          fontSize="14px"
          bg="active"
          borderRadius="8px"
          width="48%"
          onClick={() => {
            hideClick()
          }}
        >
          {t('更换验证方式')}
        </CenterFlex>
      </BetweenFlex>
      <HelpServer mt="10px" />
    </StartFlex>
  )
}

const SingleEmailFormModal = ({ hideClick }) => {
  const { t } = useTranslation()
  const { handleOpenServiceModel } = useService()
  return (
    <StartFlex flexDirection="column" bg="#fff" padding="20px">
      <CenterFlex>
        <Text color="#575e71" fontSize="14px">
          {t(
            `1、如果收件箱无验证码邮件，请查看是否在垃圾邮件里；2、如果垃圾邮件里仍然没有验证码邮件，请联系客服。`
          )}
        </Text>
      </CenterFlex>
      <BetweenFlex height="40px" mt="20px">
        <CenterFlex
          color="active"
          fontSize="14px"
          bg="#e1f1ff"
          borderRadius="8px"
          width="48%"
          onClick={hideClick}
        >
          {t('我知道了')}
        </CenterFlex>
        <CenterFlex
          color="white"
          fontSize="14px"
          bg="active"
          borderRadius="8px"
          width="48%"
          onClick={() => {
            hideClick()
            handleOpenServiceModel()
          }}
        >
          {t('联系客服')}
        </CenterFlex>
      </BetweenFlex>
    </StartFlex>
  )
}

const TabModal = ({ hideClick, setStep, setMVisible }) => {
  const { t } = useTranslation()
  /**
   * address_confirmed TRC20地址已绑定
   * cards_confirmed 钱包已绑定
   * wp_confirmed 资金密码已设置
   * email_confirmed 邮箱已绑定
   */
  const { email_confirmed, wp_confirmed, address } = useSelector(
    state => state.user
  )
  const address_confirmed = Boolean(address)
  return (
    <StartFlex flexDirection="column" bg="#fff" padding="20px">
      {wp_confirmed && (
        <CenterFlex height="40px" mt="20px" bg="#e1f1ff" borderRadius="8px">
          <Text
            color="active"
            height="40px"
            lineHeight="40px"
            width="100%"
            textAlign="center"
            fontSize="14px"
            onClick={() => {
              setStep('wp_form')
            }}
          >
            {t('资金密码验证')}
          </Text>
        </CenterFlex>
      )}
      {address_confirmed && (
        <CenterFlex height="40px" mt="20px" bg="#e1f1ff" borderRadius="8px">
          <Text
            color="active"
            height="40px"
            lineHeight="40px"
            width="100%"
            textAlign="center"
            fontSize="14px"
            onClick={() => {
              // setStep('transfer')
              setMVisible(true)
            }}
          >
            {t('TRC20地址验证')}
          </Text>
        </CenterFlex>
      )}
      {email_confirmed && (
        <CenterFlex height="40px" mt="20px" bg="#e1f1ff" borderRadius="8px">
          <Text
            color="active"
            height="40px"
            lineHeight="40px"
            width="100%"
            textAlign="center"
            fontSize="14px"
            onClick={() => {
              hideClick()
            }}
          >
            {t('电子邮箱验证')}
          </Text>
        </CenterFlex>
      )}

      <HelpServer mt="10px" />
    </StartFlex>
  )
}

export default ResetPwsEmailForm
