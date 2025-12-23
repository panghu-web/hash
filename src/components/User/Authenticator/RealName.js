import React, { useMemo } from 'react'
import styled from 'styled-components'
import { Toast } from 'antd-mobile'
import { useTranslation } from 'react-i18next'
import { Header } from 'components/Header'
import { Form } from 'formik'
import { navigate } from '@reach/router'
import {
  CenterFlex,
  BetweenFlex,
  Text,
  ColumnFlex,
  StartFlex
} from 'components/El'
import withSecurity from 'hoc/withSecurity'
import FormField from 'components/FormField'
import { FormFooter } from 'components/Footer'
import * as Yup from 'yup'
import useStartBehavior from 'hooks/useStartBehavior'
import { shallowEqual, useSelector } from 'react-redux'
import { formatName } from 'utils'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  padding: 44px 0 0 0;
  overflow: hidden;
  background: #f6f9fe;
`

const SetRealNameFormUi = ({
  loading,
  handleSubmit,
  setFieldValue,
  errors,
  touched,
  values,
  isActived,
  ...props
}) => {
  const { t } = useTranslation()

  return (
    <Form
      onSubmit={handleSubmit}
      style={{ width: '100%', height: '100%', position: 'relative' }}
    >
      <ColumnFlex
        justifyContent="flex-start"
        flexDirection="column"
        bg="#fff"
        boxShadow="0 0 12px 0 #cfdff0"
        borderRadius="8px"
        padding="0 15px 15px 15px"
      >
        <BetweenFlex
          height="auto"
          color="#333"
          fontSize="12px"
          mb="10px"
          mt="15px"
        >
          <Text lineHeight="30px" color="#575e71" fontSize="14px">
            {t('真实姓名')}
          </Text>
        </BetweenFlex>

        <FormField
          label={t('真实姓名')}
          placeholder={t('请输入真实姓名，仅支持中文、英文和间隔符(·)')}
          name="real_name"
          type="text"
          errors={errors}
          touched={touched}
          icon="username"
        />

        <StartFlex height="auto" flexWrap="wrap" mt="10px">
          <Text color="#FF3636" fontSize="12px" lineHeight="20px">
            温馨提示：
          </Text>
          <Text color="#575e71" fontSize="12px" lineHeight="20px">
            1.
            按要求填写真实姓名，真实姓名必须与银行卡开户姓名一致，否则将不能提款。
          </Text>
          <Text color="#575e71" fontSize="12px" lineHeight="20px">
            2.
            <Text color="#FF3636" fontSize="12px" lineHeight="20px">
              姓名一旦填写，后续无法更改！
            </Text>
            请务必确认无误后提交。
          </Text>
          <Text color="#575e71" fontSize="12px" lineHeight="20px">
            3. 为了您的资金安全，请确保您姓名真实有效。
          </Text>
        </StartFlex>

        <FormFooter
          onSubmit={handleSubmit}
          loading={loading}
          isActived={isActived}
        />
      </ColumnFlex>
    </Form>
  )
}

const ViewRealNameFormUi = ({
  loading,
  handleSubmit,
  setFieldValue,
  errors,
  touched,
  values,
  isActived,
  ...props
}) => {
  const { t } = useTranslation()
  const { real_name } = useSelector(state => state.user)

  return (
    <ColumnFlex
      justifyContent="flex-start"
      flexDirection="column"
      bg="#fff"
      boxShadow="0 0 12px 0 #cfdff0"
      borderRadius="8px"
      padding="0 15px 15px 15px"
    >
      <BetweenFlex
        height="auto"
        color="#333"
        fontSize="12px"
        mb="10px"
        mt="15px"
      >
        <Text lineHeight="30px" color="#575e71" fontSize="14px">
          {t('已认证姓名')}
        </Text>
      </BetweenFlex>

      <StartFlex
        border="1px solid #E7EBF9"
        bg="#F6F9FE"
        borderRadius="8px"
        fontSize="14px"
        color="#575E71"
        padding="0 12px"
        height="40px"
        mb="10px"
      >
        {formatName(real_name)}
      </StartFlex>

      <StartFlex height="auto" flexWrap="wrap" mt="10px">
        <Text color="active" fontSize="12px" lineHeight="20px">
          ✓ 实名认证已完成
        </Text>
        <Text color="#575e71" fontSize="12px" lineHeight="20px">
          您的实名信息已通过认证，为保障账户安全，实名信息不支持修改。
        </Text>
      </StartFlex>

      <CenterFlex
        color="#fff"
        fontSize="14px"
        bg="active"
        borderRadius="8px"
        height="40px"
        mt="15px"
        onClick={() => navigate('/user/safety')}
      >
        {t('返回安全中心')}
      </CenterFlex>
    </ColumnFlex>
  )
}

const FormComponent = () => {
  const { t } = useTranslation()
  const { startSecurityCenter } = useStartBehavior()
  const { real_name } = useSelector(state => state.user, shallowEqual)

  // 实名认证schema
  const realNameSchema = Yup.object().shape({
    real_name: Yup.string()
      .required('姓名不能为空')
      .min(2, '最少输入两个2个字符')
      .max(20, '最多只能输入20个字符')
      .matches(/^[\u4e00-\u9fa5a-zA-Z·]+$/i, '姓名只能中文、英文和间隔符(·)')
  })

  const pageConfig = useMemo(() => {
    if (real_name) {
      // 已设置实名，只显示查看页面
      return {
        title: t('实名认证'),
        component: ViewRealNameFormUi,
        showForm: false
      }
    } else {
      // 未设置实名，显示设置页面
      return {
        title: t('实名认证'),
        next: 'setRealName',
        component: SetRealNameFormUi,
        validationSchema: realNameSchema,
        initialValues: {
          real_name: ''
        },
        showForm: true
      }
    }
  }, [t, real_name, realNameSchema])

  // 创建增强的表单组件
  const EnhancedForm = useMemo(() => {
    if (!pageConfig.showForm) {
      return pageConfig.component
    }

    return withSecurity({
      next: pageConfig.next,
      enableFormCache: true,
      onSuccess: ({ data }) => {
        startSecurityCenter()
        Toast.success(t('实名认证成功'), 2)
      },
      onError: ({ error }) => {
        if (error) {
          error && Toast.fail(error.message, 2)
        }
      }
    })(pageConfig.component)
  }, [pageConfig, startSecurityCenter, t])

  // 渲染页面
  return useMemo(() => {
    return (
      <Layout>
        <Header
          title={pageConfig.title}
          bgc={'white'}
          textColor={'#333'}
          serverColor={'#4080FF'}
        />
        <CenterFlex borderRadius="8px" flexDirection="column">
          <EnhancedForm />
        </CenterFlex>
      </Layout>
    )
  }, [pageConfig.title])
}

export default FormComponent
