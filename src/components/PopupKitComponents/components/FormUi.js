/*
 * Copyright (c) 2025.
 * Author: ph
 * Team: front engineer
 * License: private
 *
 */
/**
 * @description 表单 字段抽离
 * @param {}
 * @returns {}
 */

import React, { useEffect, useState } from 'react'
import {
  ColumnFlex,
  StartFlex,
  Text,
  CenterFlex,
  BetweenFlex,
  Button
} from 'components/El'
import { navigate } from '@reach/router'
import { useTranslation } from 'react-i18next'
import FormField, { SplitInputField } from 'components/FormField'
import AreaCodeSelect from 'components/AreaCodeSelect'
import { useDispatch, useSelector } from 'react-redux'
import { useMemo } from 'react'
import { setShowModal } from 'slices/ui'
import useService from 'hooks/useService'

// 邮箱表单
const EmailFormUi = ({
  t,
  errors,
  touched,
  isSubmitting,
  loading,
  active,
  values,
  setFieldValue,
  setConfirmTab,
  codeName = 'email_code',
  disabled = false,
  email,
  entrancePage,
  ...props
}) => {
  const { email_confirmed } = useSelector(state => state.user)
  const reduxEmail = useSelector(state => state.user.email)
  const emailValue = email || reduxEmail
  const { handleOpenServiceModel } = useService()
  const dispatch = useDispatch()
  const [
    verificationCodeNotReceived,
    setVerificationCodeNotReceived
  ] = useState(false)
  useEffect(() => {
    if (disabled) {
      setFieldValue('email', emailValue)
    }
  }, [disabled, emailValue, setFieldValue])
  const isLogin = useMemo(() => {
    return email_confirmed
  }, [email_confirmed])
  return (
    <ColumnFlex borderRadius="8px" height="auto">
      <BetweenFlex margin="5px 0">
        <Text color="#6476a0" fontSize="14px">
          {t('邮箱')}
        </Text>
        {setConfirmTab && (
          <Text
            color="#5180f6"
            fontSize="14px"
            onClick={() => {
              setConfirmTab('phone')
            }}
            style={{
              cursor: 'pointer'
            }}
          >
            切换手机验证
          </Text>
        )}
      </BetweenFlex>
      <CenterFlex
        style={{ display: 'flex', gap: 8, alignItems: 'center', width: '100%' }}
      >
        <FormField
          label={t('邮箱')}
          placeholder={t('请输入邮箱地址')}
          name="email"
          type="email"
          errors={errors}
          touched={touched}
          icon="email"
          disabled={disabled}
          value={disabled ? emailValue : undefined}
        />
      </CenterFlex>
      <BetweenFlex margin="5px 0">
        <Text color="#6476a0" fontSize="14px">
          验证码
        </Text>
        {verificationCodeNotReceived && (
          <Text
            color="#5180f6"
            fontSize="14px"
            onClick={() => {
              dispatch(
                setShowModal({
                  type: 'Message',
                  extra: {
                    maxWidth: '500px',
                    message: `如果您在收件箱中未找到我们的验证码邮件，请留意查收"垃圾邮箱"或"广告邮件"文件夹，以防邮件被误拦。如需帮助，请联系客服处理。`,
                    confirmText: t('联系客服'),
                    onConfirm: a => {
                      handleOpenServiceModel()
                    },
                    cancelText: t('我知道了'),
                    onCancel: a => {}
                  }
                })
              )
            }}
          >
            未收到验证码？
          </Text>
        )}
      </BetweenFlex>
      <FormField
        label={t('邮箱验证码')}
        placeholder={t('请输入邮箱验证码')}
        name={codeName}
        type="text"
        errors={errors}
        touched={touched}
        icon="code"
        sendType="email"
        isLogin={isLogin}
        suffix="code"
        event="register_email"
        verificationCodeNotReceived={verificationCodeNotReceived}
        onSendCodeLoading={() => {
          setVerificationCodeNotReceived(true)
        }}
      />
      {/** 注册的时候需输入登录密码 */}
      {entrancePage === 'Register' && (
        <>
          <StartFlex margin="5px 0" color="#6476a0" fontSize="14px">
            登录密码
          </StartFlex>
          <FormField
            label={t('登录密码')}
            placeholder={t('请输入密码')}
            name="password"
            type="password"
            errors={errors}
            touched={touched}
            icon="password"
          />
          <StartFlex margin="5px 0" color="#6476a0" fontSize="14px">
            确认密码
          </StartFlex>
          <FormField
            label={t('确认密码')}
            placeholder={t('请再次输入密码')}
            name="password1"
            type="password"
            errors={errors}
            touched={touched}
            icon="password"
          />
        </>
      )}
    </ColumnFlex>
  )
}
// 手机表单
const PhoneFormUi = ({
  t,
  errors,
  touched,
  isSubmitting,
  loading,
  active,
  values,
  setFieldValue,
  setConfirmTab,
  event,
  disabled = false,
  phoneTitle = t('手机'),
  phoneName = 'phone',
  codeTitle = t('验证码'),
  codeName = 'phone_code',
  countryCodeName = 'country_code',
  phone,
  isLogin,
  entrancePage,
  ...props
}) => {
  const { phone_confirmed } = useSelector(state => state.user)
  const reduxPhone = useSelector(state => state.user.phone)
  const phonValue = phone || reduxPhone
  const { handleOpenServiceModel } = useService()
  const dispatch = useDispatch()
  const [
    verificationCodeNotReceived,
    setVerificationCodeNotReceived
  ] = useState(false)
  useEffect(() => {
    if (disabled) {
      setFieldValue(phoneName, phonValue)
    }
  }, [disabled, phonValue, phoneName, setFieldValue])
  const newIsLogin = useMemo(() => {
    return isLogin === undefined ? phone_confirmed : isLogin
  }, [isLogin, phone_confirmed])
  return (
    <ColumnFlex borderRadius="8px" height="auto">
      <BetweenFlex margin="5px 0" height="auto">
        <Text color="#6476a0" fontSize="14px">
          {phoneTitle}
        </Text>
        {setConfirmTab && (
          <Text
            color="#5180f6"
            fontSize="14px"
            style={{
              cursor: 'pointer'
            }}
            onClick={() => {
              setConfirmTab('email')
            }}
          >
            {t('切换邮箱验证')}
          </Text>
        )}
      </BetweenFlex>
      <CenterFlex
        style={{
          display: 'flex',
          gap: 8,
          alignItems: 'center',
          width: '100%'
        }}
      >
        <AreaCodeSelect
          disabled={disabled}
          values={values}
          setFieldValue={setFieldValue}
          name={countryCodeName}
        />
        <FormField
          label={t('手机号')}
          placeholder={t('请输入手机号')}
          name={phoneName}
          type="text"
          errors={errors}
          touched={touched}
          icon="phone"
          disabled={disabled}
          value={disabled ? phonValue : undefined}
        />
      </CenterFlex>
      <BetweenFlex margin="5px 0">
        <Text color="#6476a0" fontSize="14px">
          {codeTitle}
        </Text>
        {verificationCodeNotReceived && (
          <Text
            color="#5180f6"
            fontSize="14px"
            onClick={() => {
              dispatch(
                setShowModal({
                  type: 'Message',
                  extra: {
                    maxWidth: '500px',
                    message: t(
                      '如果您在收件箱中未找到我们的验证码邮件，请留意查收"垃圾邮箱"或"广告邮件"文件夹，以防邮件被误拦。如需帮助，请联系客服处理。'
                    ),
                    confirmText: t('联系客服'),
                    onConfirm: a => {
                      handleOpenServiceModel()
                    },
                    cancelText: t('我知道了'),
                    onCancel: a => {}
                  }
                })
              )
            }}
          >
            未收到验证码？
          </Text>
        )}
      </BetweenFlex>
      <FormField
        event={event}
        isLogin={newIsLogin}
        label={t('验证码')}
        placeholder={t('请输入验证码')}
        name={codeName}
        type="text"
        errors={errors}
        touched={touched}
        icon="code"
        suffix="code"
        fieldName={phoneName}
        sendType="phone"
        phoneName={phoneName}
        onSendCodeLoading={() => {
          setVerificationCodeNotReceived(true)
        }}
      />
      {/** 注册的时候需输入登录密码 */}
      {entrancePage === 'Register' && (
        <>
          <StartFlex margin="5px 0" color="#6476a0" fontSize="14px">
            登录密码
          </StartFlex>
          <FormField
            label={t('登录密码')}
            placeholder={t('请输入密码')}
            name="password"
            type="password"
            errors={errors}
            touched={touched}
            icon="password"
          />
          <StartFlex margin="5px 0" color="#6476a0" fontSize="14px">
            确认密码
          </StartFlex>
          <FormField
            label={t('确认密码')}
            placeholder={t('请再次输入密码')}
            name="password1"
            type="password"
            errors={errors}
            touched={touched}
            icon="password"
          />
        </>
      )}
    </ColumnFlex>
  )
}

const WpPasswordFormUi = (props) => {
  const { t } = useTranslation()
  return ( 
    <StartFlex flexDirection="column" height="auto">
      <BetweenFlex height="auto" color="#333" fontSize="12px">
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
      <SplitInputField {...props} />
    </StartFlex>
  )
          
}
const RenderTabs = ({
  tabList = [],
  currentTab = '',
  onTabChange,
  customStyle = {}
}) => {
  if (tabList.length <= 1) return null
  return (
    <CenterFlex {...customStyle} bg="#E7EBF9" borderRadius="8px">
      {tabList.map((item, index) => (
        <Button
          key={item.value}
          width={`${100 / tabList.length}%`}
          padding="8px 0"
          borderRadius={
            index === 0
              ? '8px 0 0 8px'
              : index === tabList.length - 1
              ? '0 8px 8px 0'
              : '0'
          }
          onClick={() => onTabChange(item)}
          bg={currentTab === item.value ? 'active' : 'transparent'}
        >
          <Text color={currentTab === item.value ? '#fff' : '#575E71'}>
            {item.label}
          </Text>
        </Button>
      ))}
    </CenterFlex>
  )
}

export { EmailFormUi, PhoneFormUi, WpPasswordFormUi, RenderTabs }
