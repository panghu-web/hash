import React, { useEffect } from 'react'
import styled from 'styled-components'
import { FadingCircle } from 'styled-spinkit'
import { useSelector } from 'react-redux'
import { Toast } from 'antd-mobile'
import { useTranslation } from 'react-i18next'
import { Form } from 'formik'
import { Flex, CenterFlex, StartFlex, Text, Button, Img } from 'components/El'
import FormField from 'components/FormField'
import HelpServer from 'components/HelpServer'
import SecurityBoundVerifiedFormContent from 'components/ModalKitComponents/SecurityBoundVerifiedFormContent'
import { AccountTypeField } from './CommonForm'
import { formatName } from 'utils'
import useSecurityForm from 'hooks/useSecurityForm'
import { addCard, editCard } from 'slices/cards'
// import { setShowModal } from 'slices/ui'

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

// 支付宝
const BindFormContent = props => {
  const { t } = useTranslation()
  const {
    handleSubmit,
    loading,
    values,
    errors,
    touched,
    onFormValuesChange
  } = props
  const { real_name = '' } = useSelector(state => state.user)
  const active =
    Boolean(values.real_name) &&
    Boolean(values.account) &&
    Boolean(values.wp_password)

  useEffect(() => {
    onFormValuesChange && onFormValuesChange(values)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [values])
  return (
    <Form onSubmit={handleSubmit} style={{ width: '361px', margin: '0 auto' }}>
      <CenterFlex flexDirection="column">
        <AccountTypeField label="账户类型" value={'支付宝'} type="alipay" />
        <Flex flexDirection="column">
          <Text
            color={'#575e71'}
            fontSize={'14px'}
            style={{ textAlign: 'left', width: '100%' }}
            mb={'10px'}
          >
            姓名
          </Text>
          <CenterFlex position="relative" height="auto">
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
                  width="16px"
                  height="auto"
                  style={{
                    position: 'absolute',
                    top: '16px',
                    left: '10px'
                  }}
                />
                {formatName(real_name)}
              </NameText>
            )}
          </CenterFlex>
        </Flex>
        <Flex flexDirection="column">
          <Text
            color={'#575e71'}
            fontSize={'14px'}
            style={{ textAlign: 'left', width: '100%' }}
            mb={'10px'}
          >
            支付宝帐号
          </Text>
          <FormField
            label={t('支付宝账号')}
            placeholder={t('请输入支付宝账号')}
            name="account"
            type="text"
            errors={errors}
            touched={touched}
            icon="username"
            // disabled={Boolean(accountItem?.id)}
          />
        </Flex>

        {/* 安全验证 */}
        <SecurityBoundVerifiedFormContent {...props} />

        <CenterFlex bg="active" height="40px" borderRadius="8px">
          <Button
            color="white"
            width="100%"
            height="100%"
            fontSize="16px"
            fontWeight="bold"
            type="submit"
            disabled={!active}
            bg={!active ? '#c5cee0' : 'active'}
          >
            {loading ? (
              <>
                <CenterFlex width="18px" height="18px">
                  <FadingCircle size={16} color="#fff" />
                </CenterFlex>
                <Text fontSize="14px" color="#fff" ml="5px">
                  {t('提交中')}...
                </Text>
              </>
            ) : (
              <Text fontSize="14px" color="#fff">
                {t('确定')}
              </Text>
            )}
          </Button>
        </CenterFlex>
        <Text mt="10px" color="#ff3636" fontSize="16px" lineHeight="20px">
          {t('温馨提示：为了您的资金安全，请确保您真实姓名与支付宝姓名一致')}
        </Text>
      </CenterFlex>
      <HelpServer mt="10px" />
    </Form>
  )
}
const BindForm = props => {
  const { onSuccess, item, accountItem } = props
  const { real_name = '' } = useSelector(state => state.user)
  const isUpdate = Boolean(accountItem?.id)
  const describeText = isUpdate ? '修改' : '绑定'
  const initialValues = {
    real_name: real_name || '',
    type: item.name || '',
    alias: item.alias || '',
    account: accountItem?.account || '',
    image_data: accountItem?.image_data || '',
    wp_password: ''
  }
  if (accountItem?.id) {
    initialValues.card_id = accountItem?.id
  }
  return useSecurityForm({
    ...props,
    initialValues: initialValues,
    action: isUpdate ? editCard : addCard,
    WrappedForm: BindFormContent,
    onSuccess: ({ props, values }) => {
      Toast.success(`${describeText}支付宝成功`)
      onSuccess && onSuccess(item.name)
    },
    onError: ({ error }) => {
      Toast.fail(error?.message || '绑定失败')
    }
  })
}
export default props => {
  return <BindForm {...props} />
}
