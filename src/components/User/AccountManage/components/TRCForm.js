import React, { useMemo } from 'react'
import styled from 'styled-components'
import { Toast } from 'antd-mobile'
import { useTranslation } from 'react-i18next'
import { Form } from 'formik'
import { navigate } from '@reach/router'
import {
  CenterFlex,
  BetweenFlex,
  Text,
  ColumnFlex,
  StartFlex,
  Img
} from 'components/El'
import withSecurity from 'hoc/withSecurity'
import FormField, { SplitInputField } from 'components/FormField'
import { FormFooter } from 'components/Footer'

import { shallowEqual, useSelector, useDispatch } from 'react-redux'
import { getCards } from 'slices/cards'
import { setShowModal } from 'slices/ui'
import { Header } from 'components/Header'
import useSecurityLockTips from 'hooks/useSecurityLockTips'
import { TipsConfirm } from 'components/TipsConfirm'
const Layout = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  overflow: hidden;
  padding-bottom: 80px;
`

const BindFormUi = ({
  loading,
  handleSubmit,
  setFieldValue,
  errors,
  touched,
  renderTabs,
  values,
  currentTab,
  isActived,
  ...props
}) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  return (
    <Form
      onSubmit={handleSubmit}
      style={{ width: '100%', height: '100%', position: 'relative' }}
    >
      <ColumnFlex
        justifyContent="flex-start"
        flexDirection="column"
        borderRadius="8px"
        padding="0 15px 15px 15px"
      >
        <BetweenFlex height="auto" color="#333" fontSize="12px">
          <Text lineHeight="30px" color="#575e71" fontSize="14px">
            {t('地址类型')}
          </Text>
        </BetweenFlex>
        <StartFlex
          height="40px"
          borderRadius="8px"
          bg="#F6F9FE"
          border="1px solid #e7ebf9"
          padding="0 12px"
          mb="10px"
        >
          <Img
            src={require('assets/currency/TRX.png')}
            width="14px"
            height="auto"
          />
          <Text color="#575e71" fontSize="14px" ml="5px">
            TRC20{t('协议')}
          </Text>
        </StartFlex>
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
        <SplitInputField />
        {renderTabs({
          customStyle: {
            margin: '10px 0'
          }
        })}

        <BetweenFlex height="auto" color="#333" fontSize="12px">
          <Text lineHeight="30px" color="#575e71" fontSize="14px">
            USDT-{t('TRC20地址')}
          </Text>
        </BetweenFlex>
        <CenterFlex height="auto" style={{ position: 'relative' }}>
          <FormField
            label={t('TRC20地址')}
            placeholder={t('请输入TRC20地址')}
            name="address"
            type="text"
            errors={errors}
            touched={touched}
            icon="address"
          />
          {!values.address && (
            <CenterFlex
              width="auto"
              height="auto"
              fontSize="14px"
              color="active"
              onClick={() => {
                navigator.clipboard
                  .readText()
                  .then(v => {
                    setFieldValue('address', v)
                  })
                  .catch(v => {
                    Toast.fail('粘贴失败', 1.5)
                  })
              }}
              style={{
                position: 'absolute',
                right: '22px',
                top: '11px',
                zIndex: 1
              }}
            >
              {t('粘贴')}
            </CenterFlex>
          )}
        </CenterFlex>

        <StartFlex
          height="auto"
          flexWrap="wrap"
          mt="10px"
          flexDirection="column"
          alignItems="flex-start"
        >
          <Text color="active" fontSize="12px" lineHeight="20px">
            温馨提示：
          </Text>
          <Text color="#575e71" fontSize="12px" lineHeight="20px">
            1.充值提款支持交易所地址
          </Text>
          <Text color="#575e71" fontSize="12px" lineHeight="20px">
            2.转账
            <Text
              color="active"
              fontSize="12px"
              lineHeight="20px"
              onClick={() => {
                dispatch(
                  setShowModal({
                    type: 'HashGameList'
                  })
                )
              }}
              style={{
                textDecoration: 'underline',
                textUnderlineOffset: '5px'
              }}
            >
              哈希游戏
            </Text>
            <Text color="#575e71" fontSize="12px" lineHeight="20px">
              去绑定
            </Text>
            <Text
              onClick={() => {
                dispatch(
                  setShowModal({
                    type: 'PreBindingAddress',
                    extra: {
                      entrance: 'mine',
                      title: '验证地址',
                      activeTab: '验证地址',
                      hideTab: true,
                      directClose: true,
                      values: { address: values.address }
                    } // mine(个人中心)、register(注册)
                  })
                )
              }}
              color="active"
              fontSize="12px"
              lineHeight="20px"
              style={{
                textDecoration: 'underline',
                textUnderlineOffset: '5px'
              }}
            >
              去中心化钱包地址
            </Text>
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

const UpdateFormUi = ({
  loading,
  handleSubmit,
  setFieldValue,
  errors,
  touched,
  renderTabs,
  values,
  currentTab,
  isActived,
  isSubmitting,
  ...props
}) => {
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const currentAddress = useSelector(state => state.user.address, shallowEqual)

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
        height="auto"
      >
        <BetweenFlex height="auto" color="#333" fontSize="12px">
          <Text lineHeight="30px" color="#575e71" fontSize="14px">
            {t('协议类型')}
          </Text>
        </BetweenFlex>
        <StartFlex
          height="40px"
          borderRadius="8px"
          bg="#F6F9FE"
          border="1px solid #e7ebf9"
          padding="0 12px"
        >
          <Img
            src={require('assets/currency/TRX.png')}
            width="14px"
            height="auto"
          />
          <Text color="#575e71" fontSize="14px" ml="5px">
            TRC20{t('协议')}
          </Text>
        </StartFlex>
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
        <SplitInputField />
        {renderTabs({
          customStyle: {
            margin: '10px 0'
          }
        })}

        <BetweenFlex height="auto" color="#333" fontSize="12px">
          <Text lineHeight="30px" color="#575e71" fontSize="14px">
            {t('当前地址')}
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
        >
          {currentAddress || '未设置'}
        </StartFlex>

        <BetweenFlex height="auto" color="#333" fontSize="12px">
          <Text lineHeight="30px" color="#575e71" fontSize="14px">
            {t('新TRC20地址')}
          </Text>
        </BetweenFlex>
        <CenterFlex height="auto" style={{ position: 'relative' }}>
          <FormField
            label={t('新TRC20地址')}
            placeholder={t('请输入新TRC20地址')}
            name="address"
            type="text"
            errors={errors}
            touched={touched}
            icon="address"
          />
          {!values.address && (
            <CenterFlex
              width="auto"
              height="auto"
              fontSize="14px"
              color="active"
              onClick={() => {
                navigator.clipboard
                  .readText()
                  .then(v => {
                    setFieldValue('address', v)
                  })
                  .catch(v => {
                    Toast.fail('粘贴失败', 1.5)
                  })
              }}
              style={{
                position: 'absolute',
                right: '22px',
                top: '11px',
                zIndex: 1
              }}
            >
              {t('粘贴')}
            </CenterFlex>
          )}
        </CenterFlex>

        <StartFlex height="auto" flexWrap="wrap" mt="10px">
          <Text color="#FF3636" fontSize="12px" lineHeight="20px">
            温馨提示：
          </Text>
          <Text
            onClick={() => {
              dispatch(
                setShowModal({
                  type: 'PreBindingAddress',
                  extra: {
                    entrance: 'mine',
                    title: '绑定前必读',
                    activeTab: '绑定前必读',
                    hideTab: true,
                    directClose: true,
                    values: { address: values.address }
                  } // mine(个人中心)、register(注册)
                })
              )
            }}
            color="#575e71"
            fontSize="12px"
            lineHeight="20px"
          >
            为了您的资金安全，请确保您添加的地址是
            <Text color="#ff3636" fontSize="12px" lineHeight="20px">
              去中心化钱包地址
            </Text>
            （Tron），且与所选协议一致，否则您将会丢失这笔资金。
          </Text>
        </StartFlex>

        <FormFooter
          onSubmit={handleSubmit}
          loading={isSubmitting}
          isActived={isActived}
        />
      </ColumnFlex>
    </Form>
  )
}

const FormComponent = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { address } = useSelector(state => state.user)
  const type = address ? 'update' : 'bind'
  const current = type === 'bind' ? '绑定TRC20地址' : '修改TRC20地址'

  const pageList = useMemo(() => {
    return {
      bind: {
        title: t('绑定TRC20地址'),
        next: 'bindAddress',
        component: BindFormUi,
        initialValues: {
          wp_password: '',
          address: ''
        }
      },
      update: {
        title: t('修改TRC20地址'),
        next: 'updateAddress',
        component: UpdateFormUi
      }
    }
  }, [t])

  const currentPage = pageList[type]
  const EnhancedForm = withSecurity({
    next: currentPage.next,
    isControlTab: true,
    enableFormCache: true,
    tabList: [
      {
        label: t('手机验证'),
        value: 'phone'
      },
      {
        label: t('邮箱验证'),
        value: 'email'
      },
      {
        label: t('谷歌验证'),
        value: 'google'
      }
    ],
    onSuccess: ({ data }) => {
      dispatch(getCards())
        .then(res => {
          Toast.success(type === 'bind' ? '绑定成功' : '修改成功', 2)
          navigate('/user/safety', {
            replace: true,
            state: {
              state: { accountName: 'TRC20' },
              backPath: '/user/home'
            }
          })
        })
        .catch(error => {
          error && Toast.fail(error.message, 2)
        })
    },
    onError: ({ error }) => {
      if (error?.code === 40039) {
        dispatch(
          setShowModal({
            type: 'Code40039Modal'
          })
        )
      } else if (error?.code === 40038) {
        dispatch(
          setShowModal({
            type: 'Code40038Modal'
          })
        )
      } else {
        error && Toast.fail(error.message, 2)
      }
    }
  })(currentPage.component)

  const { isPassed } = useSecurityLockTips({ current })
  return useMemo(
    () => (
      <Layout>
        <Header
          title={currentPage.title}
          bgc={'white'}
          textColor={'#333'}
          serverColor={'#CE1C0D'}
        />
        <CenterFlex maxWidth="500px" borderRadius="8px" flexDirection="column">
          {isPassed ? <EnhancedForm /> : <TipsConfirm current={current} />}
        </CenterFlex>
      </Layout>
    ),
    [current, currentPage.title, isPassed]
  )
}

export default FormComponent
