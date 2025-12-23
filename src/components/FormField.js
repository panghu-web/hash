import React, { useEffect, useMemo, useState } from 'react'
import styled from 'styled-components'
import { Toast } from 'antd-mobile'
import { useTranslation } from 'react-i18next'
import {
  Field,
  ErrorMessage as FormikErrorMessage,
  useFormikContext
} from 'formik'
import withField from 'hoc/withField'
import { StartFlex, CenterFlex, Text, Img, ColumnFlex } from 'components/El'
import { containsHTMLTags } from 'utils'
import { useDispatch, useSelector } from 'react-redux'
import { SendCode } from 'slices/user'
import { useCountdown } from 'hooks/useCountdown'
import SplitInput from './SplitInput'
import { useFieldRegistry } from 'hooks/useFieldRegistry'
import { usePaste } from 'hooks/usePaste'

const IMAGES = {
  error: require('assets/form/error.png'),
  username: require('assets/form/username.png'),
  password: require('assets/form/password.png'),
  email: require('assets/form/email.png'),
  address: require('assets/form/address.png'),
  wp_password: require('assets/form/zjmm.png'),
  show: require('assets/icons/xsdz.png'),
  hide: require('assets/icons/ycdz.png'),
  copy: require('assets/icons/copy.png'),
  clear: require('assets/agent/clear.png')
}
const VerifyEnum = {
  phone: '手机号',
  email: '邮箱'
}
export const Input = styled.input`
  height: 40px;
  width: 100%;
  box-sizing: border-box;
  border-radius: 8px;
  font-size: 14px;
  padding: 15px ${p => (IMAGES[p.icon] ? '30px' : '15px')};
  color: #575e71;
  background-color: transparent;
  border: ${p => (p.isValid ? `1px solid #ff3636` : `1px solid #e7ebf9`)};
  &:focus {
    border: ${p => `1px solid ${p.theme.colors.active}`};
  }
  ::placeholder {
    color: #aab7cf;
    font-size: 12px;
  }
  ${p =>
    p.isValid &&
    `
          background-color:#ffe8e8;
          border:1px solid #ff3636;
          &:focus {
                border: 1px solid #ff3636;
            }
 
  `}
  ${p =>
    p.disabled &&
    `
    background-color: #f5f5f5;
    color: #aab7cf;
  `}
`
export const Textarea = styled.textarea`
  min-height: 100px;
  width: 100%;
  box-sizing: border-box;
  border-radius: 8px;
  font-size: 14px;
  padding: 15px ${p => (IMAGES[p.icon] ? '30px' : '15px')};
  color: #575e71;
  background-color: #f6f9fe;
  border: ${p => (p.isValid ? `1px solid #ff3636` : `1px solid #e7ebf9`)};
  &:focus {
    border: ${p => `1px solid ${p.theme.colors.active}`};
  }
  ::placeholder {
    color: #aab7cf;
    font-size: 12px;
  }
  ${p =>
    p.isValid &&
    `
          background-color:#ffe8e8;
          border:1px solid #ff3636;
          &:focus {
                border: 1px solid #ff3636;
            }
 
  `}
  ${p =>
    p.disabled &&
    `
    background-color: #f5f5f5;
    color: #aab7cf;
  `}
`
const ErrorText = styled.div`
  color: #ff8f9d;
  position: relative;
  margin-top: 5px;
  font-size: 12px;
  animation: slideInError 0.3s ease-out;

  @keyframes slideInError {
    0% {
      opacity: 0;
      transform: translateY(-10px);
      max-height: 0;
    }
    100% {
      opacity: 1;
      transform: translateY(0);
      max-height: 20px;
    }
  }
`
const ErrorMessageWithHTML = ({ children }) => {
  if (containsHTMLTags(children)) {
    return <ErrorText dangerouslySetInnerHTML={{ __html: children }} />
  }
  return <ErrorText>{children}</ErrorText>
}

export const ErrorMessage = ({ name }) => (
  <FormikErrorMessage component={ErrorText} name={name}>
    {msg => <ErrorMessageWithHTML>{msg}</ErrorMessageWithHTML>}
  </FormikErrorMessage>
)

export const InputField = withField(Input)
export const TextareaField = withField(Textarea)
const Components = {
  InputField,
  TextareaField
}
// 脱敏处理函数
const maskValue = (value, type) => {
  if (!value) return value

  const str = String(value)

  switch (type) {
    case 'phone':
      // 手机号脱敏：138****1234
      if (str.length >= 7) {
        return str.slice(0, 3) + '****' + str.slice(-4)
      }
      return str
    case 'email':
      // 邮箱脱敏：test***@example.com
      const emailParts = str.split('@')
      if (emailParts.length === 2) {
        const username = emailParts[0]
        const domain = emailParts[1]
        const maskedUsername =
          username.length > 2 ? username.slice(0, 2) + '***' : username + '***'
        return maskedUsername + '@' + domain
      }
      return str
    case 'bankCard':
      // 银行卡脱敏：1234 **** **** 5678
      if (str.length >= 8) {
        return str.slice(0, 4) + ' **** **** ' + str.slice(-4)
      }
      return str
    case 'idCard':
      // 身份证脱敏：123456********1234
      if (str.length >= 8) {
        return str.slice(0, 6) + '********' + str.slice(-4)
      }
      return str
    case 'address':
      return str.slice(0, 5) + '****' + str.slice(-5)
    default:
      // 默认脱敏：只显示前后几位
      if (str.length > 6) {
        return str.slice(0, 3) + '***' + str.slice(-3)
      }
      return str
  }
}

// 输入类型Map
const InputTypeMap = {
  // 正整数
  positiveInt: value => {
    return /^[1-9]\d*$/.test(value)
  },
  // 正浮点数
  positiveFloat: value => {
    return /^[1-9]\d*\.\d*$/.test(value)
  },
  // 正整数或正浮点数
  positiveIntOrFloat: value => {
    return /^[1-9]\d*\.\d*$/.test(value) || /^[1-9]\d*$/.test(value)
  }
}
const FormField = ({
  label = '账户',
  placeholder = '请输入用户名',
  name = 'username',
  type = 'text',
  tips = '',
  icon = '',
  errors,
  touched,
  onPaste,
  initPasswordVisible = false,
  padding = '',
  componentType = 'InputField',
  isLogin = false,
  event,
  onSendCodeLoading = () => {},
  phoneName = 'phone',
  emailName = 'email',
  showClearButton = true, // 新增：是否显示清空按钮
  onClear, // 新增：清空回调
  showMasked = false, // 新增：是否显示脱敏数据
  maskType = 'default', // 新增：脱敏类型
  verificationCodeNotReceived = false,
  step = 1,
  onChange,
  inputType = '',
  ...props
}) => {
  const Component = Components[componentType]
  const isValid = errors?.[name] && touched?.[name]
  const [passwordVisible, setPasswordVisible] = useState(initPasswordVisible)
  const { values, setFieldValue, setFieldTouched } = useFormikContext()
  const { t } = useTranslation()
  const { registerField = () => {}, unregisterField = () => {} } =
    useFieldRegistry() || {}

  // 数据处理
  useEffect(() => {
    // 最大值

    if (props.max && type === 'number' && values[name] > props.max) {
      setFieldValue(name, props.max)
    }
  }, [name, props.max, props.min, setFieldValue, type, values])
  useEffect(() => {
    registerField(name)
    return () => unregisterField(name)
  }, [name, registerField, unregisterField])

  const handlePaste = usePaste(onPaste)
  // 处理输入变更
  const handleChange = e => {
    const val = e.target.value

    // 没有传 inputType → 不限制
    if (!inputType) {
      setFieldValue(name, val)
      return
    }

    // 在映射表中 → 使用对应校验函数
    if (InputTypeMap[inputType]) {
      if (val === '' || InputTypeMap[inputType](val)) {
        setFieldValue(name, val)
      }
      return
    }

    // 不在映射表 → 当作自定义类型，直接使用传入的值
    setFieldValue(name, val)
  }
  const handleClear = e => {
    if (e) {
      e.preventDefault()
      e.stopPropagation()
    }

    try {
      // 清空字段值
      setFieldValue(name, '')

      // 触发字段为touched状态，这样验证会生效
      setTimeout(() => {
        setFieldTouched(name, true)
      }, 0)

      // 直接操作DOM元素，确保输入框显示被清空
      const inputElement = document.querySelector(`input[name="${name}"]`)
      if (inputElement) {
        inputElement.value = ''
        inputElement.dispatchEvent(new Event('input', { bubbles: true }))
        inputElement.dispatchEvent(new Event('change', { bubbles: true }))
      }
    } catch (error) {
      console.error('Error in handleClear:', error)
    }

    if (onClear) {
      onClear()
    }
  }

  const _type = useMemo(() => {
    if (type !== 'password') return type
    return passwordVisible ? 'text' : 'password'
  }, [type, passwordVisible])

  const suffixMenu = useMemo(() => {
    return {
      copy: (
        <CenterFlex
          width="30px"
          height="30px"
          bg="#e1f1ff"
          borderRadius="4px"
          style={{
            position: 'absolute',
            top: '10%',
            right: 5
          }}
          onClick={handlePaste}
        >
          <Text fontSize="10px" color="active">
            {t('粘贴')}
          </Text>
        </CenterFlex>
      ),
      code: (
        <SendCodeText
          phoneName={phoneName}
          emailName={emailName}
          sendCodeName={props.sendCodeName}
          onSendCodeLoading={onSendCodeLoading}
          type={VerifyEnum[props.sendType]}
          formValues={values}
          t={t}
          sendType={props.sendType}
          isLogin={isLogin}
          event={event}
        />
      ),
      custom: (
        <CenterFlex
          width="auto"
          height="30px"
          borderRadius="4px"
          padding="0 5px"
          style={{
            position: 'absolute',
            top: '10%',
            right: 5
          }}
          onClick={handlePaste}
        >
          <Text fontSize="12px" color="#575E71">
            {props?.suffixText}
          </Text>
        </CenterFlex>
      )
    }
  }, [
    emailName,
    event,
    handlePaste,
    isLogin,
    onSendCodeLoading,
    phoneName,
    props.sendCodeName,
    props.sendType,
    props.suffixText,
    t,
    values
  ])
  return (
    <StartFlex
      flexDirection="column"
      height="auto"
      style={{
        alignItems: 'flex-start',
        padding,
        position: 'relative'
      }}
    >
      {Boolean(props?.tipText) && (
        <CenterFlex
          width="70px"
          height="30px"
          color="active"
          fontSize="14px"
          style={{
            position: 'absolute',
            top: '10%',
            left: '28px'
          }}
        >
          {props?.tipText}
        </CenterFlex>
      )}

      <Field name={name}>
        {({ field }) => {
          // 创建一个合并的onBlur处理函数
          const handleBlur = e => {
            // 先调用formik的onBlur，确保验证正常
            if (field.onBlur) {
              field.onBlur(e)
            }

            // 然后处理最大值/最小值限制
            if (type === 'number') {
              // 最大值
              if (props.max && values[name] > props.max) {
                setFieldValue(name, props.max)
              }
              // 最小值
              if (props.min && values[name] < props.min) {
                setFieldValue(name, props.min)
              }
            }

            // 最后调用自定义的onBlur回调（如果有的话）
            if (props.onBlur) {
              props.onBlur(e)
            }
          }

          // 处理脱敏显示
          const displayValue =
            showMasked && field.value
              ? maskValue(field.value, maskType)
              : field.value

          // 从props中排除onBlur和onAddressCheck，避免传递到底层组件
          const { onBlur: _, ...restProps } = props

          return (
            <Component
              {...field}
              {...restProps}
              step={step} // 确保step参数不被restProps覆盖
              value={displayValue}
              onBlur={handleBlur}
              name={name}
              onChange={onChange ? onChange : handleChange}
              placeholder={placeholder}
              type={_type}
              isValid={isValid}
              icon={icon}
              readOnly={showMasked} // 脱敏时设为只读
            />
          )
        }}
      </Field>
      {/* 清空按钮 */}
      {showClearButton &&
        !props?.suffix &&
        !props?.disabled &&
        type !== 'password' &&
        values[name] && (
          <Img
            src={IMAGES.clear}
            width="14px"
            height="auto"
            onClick={handleClear}
            style={{
              position: 'absolute',
              top: '14px',
              right: '8px',
              cursor: 'pointer'
            }}
          />
        )}

      {IMAGES[icon] && (
        <Img
          src={IMAGES[icon]}
          width="12px"
          height="auto"
          style={{
            position: 'absolute',
            top: '12px',
            left: '10px'
          }}
        />
      )}
      {type === 'password' && (
        <Img
          src={passwordVisible ? IMAGES.hide : IMAGES.show}
          width="14px"
          height="auto"
          onClick={() => setPasswordVisible(!passwordVisible)}
          style={{
            position: 'absolute',
            top: '14px',
            right: '8px'
          }}
        />
      )}

      {props?.suffix && suffixMenu[props?.suffix]}
      <StartFlex margin="5px 0">
        <ErrorMessage name={name} />
      </StartFlex>
      {verificationCodeNotReceived && (
        <StartFlex height="auto">
          <ErrorText>如果收件箱没收到验证码，请查看垃圾信箱</ErrorText>
        </StartFlex>
      )}
    </StartFlex>
  )
}

const SplitInputField = ({ name = 'wp_password', ...props }) => {
  const { registerField = () => {}, unregisterField = () => {} } =
    useFieldRegistry() || {}

  useEffect(() => {
    registerField(name)
    return () => unregisterField(name)
  }, [name, registerField, unregisterField])

  return (
    <ColumnFlex
      margin="5px 0"
      style={{ position: 'relative' }}
      height="auto"
      {...props}
    >
      <Field name={name}>
        {({ form, field }) => {
          return (
            <ColumnFlex style={{ position: 'relative' }}>
              <SplitInput
                type="password"
                size={6}
                value={field.value || ''}
                onComplete={async v => {
                  await form.setFieldValue(name, v)
                  form.setFieldTouched(name, true)
                }}
                validateForm={form.validateForm}
                isValid={form.errors[name] && form.touched[name]}
              />
            </ColumnFlex>
          )
        }}
      </Field>
      <StartFlex height="auto">
        <ErrorMessage name={name} />
      </StartFlex>
    </ColumnFlex>
  )
}

function SendCodeText({
  t,
  type,
  formValues,
  sendType,
  onSendCodeLoading,
  phoneName = 'phone',
  emailName = 'email',
  isLogin,
  ...props
}) {
  const { count, start } = useCountdown(120)
  const [isLocalLoading, setIsLocalLoading] = useState(false)
  const { phone_confirmed, email_confirmed, id } = useSelector(
    state => state.user
  )
  const { validateField, errors } = useFormikContext()
  const logged_key = localStorage.getItem('logged_key') || undefined
  const newIsLogin = useMemo(() => {
    if (isLogin === undefined) {
      if (sendType === 'phone') {
        if (phone_confirmed) {
          return true
        } else {
          return false
        }
      }
      if (sendType === 'email') {
        if (email_confirmed) {
          return true
        } else {
          return false
        }
      }
    }
    return isLogin
  }, [sendType, phone_confirmed, email_confirmed, isLogin])
  const dispatch = useDispatch()

  const handleSend = async () => {
    if (sendType === 'phone') {
      if (!formValues[phoneName]) {
        Toast.fail(`请检查当前手机是否正确`)
        return
      }

      // 旧手机号（脱敏）不需要校验格式，只校验新手机号
      if (phoneName !== 'old_phone') {
        try {
          await validateField(phoneName)
          // 检查是否有错误
          if (errors[phoneName]) {
            Toast.fail(errors[phoneName])
            return
          }
        } catch (error) {
          Toast.fail('请输入正确的手机号')
          return
        }
      }
    }

    if (sendType === 'email') {
      if (!formValues[emailName]) {
        Toast.fail(`请检查当前邮箱是否正确`)
        return
      }

      // 先校验邮箱格式
      try {
        await validateField(emailName)
        // 检查是否有错误
        if (errors[emailName]) {
          Toast.fail(errors[emailName])
          return
        }
      } catch (error) {
        Toast.fail('请输入正确的邮箱')
        return
      }
    }

    if (count > 0 || isLocalLoading) return

    // 立即设置本地loading状态，提供即时反馈
    setIsLocalLoading(true)

    // 业务需求 同一个表单有多个可发送验证码的需求
    let phoneData = {
      phone: {
        phone: formValues[phoneName],
        country_code: formValues['country_code']
      },
      old_phone: {
        phone: formValues['old_phone'],
        country_code: formValues['old_sms_code']
      }
    }

    dispatch(
      SendCode({
        sendType,
        data: {
          ...(sendType === 'phone'
            ? phoneData[phoneName]
            : {
                ...formValues,
                email: formValues[emailName]
              }),
          event: props.event || 'verified',
          key: logged_key,
          ...(id ? { user_id: id } : {})
        },
        isLogin: newIsLogin
      })
    )
      .then(() => {
        onSendCodeLoading()
        start()
        Toast.success(t('验证码已发送'))
      })
      .catch(e => {
        Toast.fail(t(e.message) || t('发送失败'))
      })
      .finally(() => {
        setIsLocalLoading(false)
      })
  }

  const isButtonDisabled = count > 0 || isLocalLoading

  return (
    <CenterFlex
      width="auto"
      padding="0 5px"
      height="30px"
      borderRadius="4px"
      style={{
        position: 'absolute',
        top: '10%',
        right: 5,
        cursor: isButtonDisabled ? 'not-allowed' : 'pointer',
        transition: 'all 0.2s ease'
      }}
    >
      <Text
        style={{
          color: isButtonDisabled ? '#ccc' : '#4080FF',
          cursor: isButtonDisabled ? 'not-allowed' : 'pointer',
          transition: 'color 0.2s ease'
        }}
        onClick={handleSend}
      >
        {count > 0
          ? `${count}s后重发`
          : isLocalLoading
          ? '发送中...'
          : '获取验证码'}
      </Text>
    </CenterFlex>
  )
}

export { SplitInputField }
export default FormField
