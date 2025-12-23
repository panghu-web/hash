import React, { useMemo } from 'react'
import styled from 'styled-components'
import { navigate } from '@reach/router'
import { useSelector } from 'react-redux'
import { Toast } from 'antd-mobile'
import { useTranslation } from 'react-i18next'
import { Form } from 'formik'
import {
  CenterFlex,
  StartFlex,
  Text,
  Button,
  Img,
  BetweenFlex
} from 'components/El'
import FormField, { SplitInputField } from 'components/FormField'
import HelpServer from 'components/HelpServer'
import { AccountTypeField } from './CommonForm'
import { withForm } from 'components/ChangePassword'
import { formatName } from 'utils'

const NameText = styled(StartFlex)`
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 40px;
  font-size: 12px;
  color: #999;
  text-indent: 30px;
  border-radius: 8px;
  border: 1px solid #e7ebf9;
  background-color: #f6f9fe;
`

const BindFormContent = ({
  setStep,
  handleSubmit,
  validateForm,
  setFieldValue,
  values,
  errors,
  touched,
  isSubmitting,
  isActived,
  ...props
}) => {
  const { t } = useTranslation()
  const { real_name = '' } = useSelector(state => state.user)

  return (
    <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
      <CenterFlex
        flexDirection="column"
      >
        <AccountTypeField value="K-Plus钱包" type="kkpay" />
        <StartFlex height="auto" mb="10px">
          <Text color="#575e71" fontSize="14px">{t('姓名')}</Text>
        </StartFlex>
        
        <CenterFlex height="auto" style={{ position: 'relative' }}>
          <FormField
            label={t('真实姓名')}
            placeholder={t('请输入真实姓名')}
            name="real_name"
            type="text"
            errors={errors}
            touched={touched}
            icon="username"
            disabled={Boolean(real_name)}
          />
          {Boolean(real_name) && (
            <NameText>
              <Img
                src={require('assets/form/username.png')}
                width="12px"
                height="auto"
                style={{
                  position: 'absolute',
                  top: '12px',
                  left: '10px'
                }}
              />
              {formatName(real_name)}
            </NameText>
          )}
        </CenterFlex>
        <BetweenFlex margin="10px 0">
          <Text>{t('资金密码')}</Text>
          <Text
            color="#1890ff"
            fontSize="12px"
            onClick={() => navigate('/user/reset_wp')}
            style={{ cursor: 'pointer' }}
          >
            {t('忘记密码')}?
          </Text>
        </BetweenFlex>
        <SplitInputField />
        <CenterFlex
          mt="10px"
          bg={!isActived ? '#c5cee0' : 'active'}
          height="40px"
          borderRadius="8px"
        >
          <Button
            color="white"
            width="100%"
            height="100%"
            fontSize="14px"
            fontWeight="bold"
            type="submit"
            disabled={!isActived}
            bg={!isActived ? '#c5cee0' : 'active'}
          >
            {isSubmitting ? t('获取中...') : t('获取K-Plus钱包')}
          </Button>
        </CenterFlex>
        <Text mt="10px" color="#ff3636" fontSize="12px" lineHeight="20px">
          {t('温馨提示：为了您的资金安全，请确保您姓名真实有效。')}
        </Text>
      </CenterFlex>
      <HelpServer mt="10px" />
    </Form>
  )
}
const FormCom = ({ onSuccess, item }) => {
  //   const dispatch = useDispatch()
  const { real_name = '', two_factor_auth } = useSelector(
    state => state.user
  )
  const enabled_google = two_factor_auth?.enabled_google || false
  const initialValues = {
    real_name: real_name || '',
    type: item.name || '',
    alias: item.alias || '',
    wp_password: ''
  }
  if (enabled_google) {
    initialValues.google_code = ''
  }
  const Component = withForm({
    initialValues: initialValues,
    next: 'addCard',
    onSuccess: ({ values }) => {
      onSuccess && onSuccess(item.name)
      Toast.success('绑定成功', 1.5)
    },
    onError: ({ error }) => {
      error && Toast.fail(error.message || '绑定失败')
    }
  })(BindFormContent)
  return useMemo(() => {
    return <Component />
  }, [])
}
export default props => {
  return <FormCom {...props} />
}
