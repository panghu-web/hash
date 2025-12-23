import React, { useEffect, useMemo, useState } from 'react'
import { Toast } from 'antd-mobile'
import { Form } from 'formik'
import { useTranslation } from 'react-i18next'
import { useDispatch } from 'react-redux'
import { QRCodeSVG } from 'qrcode.react'
import { copyTextToClipboard } from 'utils'
import FormField from 'components/FormField'
import HelpServer from 'components/HelpServer'
import { withForm } from 'components/ChangePassword'
import { CenterFlex, BetweenFlex, Text, Button, Img } from 'components/El'
import { transferResetUsernameSchema } from 'schema/user'
import { featchTransferVucher, checkTransferAdress } from 'slices/user'
import RetrievePassword from './Password'
import RetrieveAccount from './Account'

//转账验证
export const TransferVerify = ({
  amountType,
  tab,
  username,
  data,
  setStep,
  setData
}) => {
  const { t } = useTranslation()

  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(
      featchTransferVucher({
        username: username,
        p_type: tab,
        amount_type: amountType
      })
    )
      .then(res => {
        setData(res)
      })
      .catch(console.warn)
  }, [amountType, dispatch, setData, tab, username])
  return (
    <CenterFlex flexDirection="column" mt="10px">
      <Text color="#ff3636" fontSize="12px" mt="15px">
        {t(
          tab === 'recharge'
            ? '请使用您首次充值的TRC20地址'
            : '请使用您绑定的地址'
        )}
      </Text>
      <Text color="#ff3636" fontSize="12px" mt="15px">
        <Text color="active" fontSize="12px">
          {data.user_address}
        </Text>
        {t('向以下地址转账')}
      </Text>
      <CenterFlex mt="10px" height="auto">
        <Text color="active" fontSize="20px">
          {data.amount}
        </Text>
        <Text color="#575e71" fontSize="20px" ml="5px">
          TRX
        </Text>
        <Img
          src={require('assets/icons/copy.png')}
          width="12px"
          height="auto"
          style={{ marginLeft: 8 }}
          onClick={() => {
            copyTextToClipboard(data.amount)
            Toast.success(t('复制成功'), 5)
          }}
        />
      </CenterFlex>
      <CenterFlex mt="10px" height="160px">
        {data?.address && <QRCodeSVG value={data?.address} size={160} />}
      </CenterFlex>
      <BetweenFlex
        bg="#f6f9fe"
        borderRadius="8px"
        height="38px"
        padding="0 10px"
        mt="15px"
      >
        <Text color="#6476a0" fontSize="12px">
          {data.address}
        </Text>
        <Img
          src={require('assets/icons/copy.png')}
          width="12px"
          height="auto"
          onClick={() => {
            copyTextToClipboard(data.address)
            Toast.success(t('复制成功，只支持TRX，请不要转账USDT'), 5)
          }}
        />
      </BetweenFlex>

      <CenterFlex
        bg="active"
        height="40px"
        borderRadius="8px"
        mt="15px"
        width="109px"
      >
        <Button
          color="white"
          width="100%"
          height="100%"
          fontSize="14px"
          fontWeight="bold"
          type="button"
          onClick={() => {
            // handleClick && handleClick({...data, tab, username})
            dispatch(
              checkTransferAdress({
                p_type: tab,
                username,
                amount_type: amountType
              })
            )
              .then(res => {
                setStep && setStep('reset')
              })
              .catch(err => {
                Toast.fail(err.message, 2)
              })
          }}
        >
          {t('我已转账')}
        </Button>
      </CenterFlex>
      <HelpServer mt="10px" />
    </CenterFlex>
  )
}

//转账验证账号找回重置密码
export const TransferReset = ({ v_code, username, setStep }) => {
  const { t } = useTranslation()
  const Component = withForm({
    initialValues: {
      v_code,
      username: username,
      new_password: '',
      new_password2: ''
    },
    validationSchema: transferResetUsernameSchema,
    next: 'resetPwsUsername',
    onSuccess: () => {
      setStep('success')
    },
    onError: ({ error }) => {
      error && Toast.fail(error.message, 2)
    }
  })(({ setStep, handleSubmit, values, errors, touched, ...props }) => {
    return (
      <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
        <CenterFlex
          flexDirection="column"
          borderRadius="8px"
          padding="10px"
          mt="10px"
        >
          <FormField
            label={t('新密码')}
            placeholder={t('请输入密码')}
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
          <CenterFlex
            bg="active"
            height="40px"
            borderRadius="8px"
            width="110px"
          >
            <Button
              color="white"
              width="100%"
              height="100%"
              fontSize="14px"
              fontWeight="bold"
              type="submit"
            >
              {t('下一步')}
            </Button>
          </CenterFlex>
          <HelpServer mt="10px" />
        </CenterFlex>
      </Form>
    )
  })
  return <Component />
}

export const Retrieve = ({ hideClick, setTitle }) => {
  const tabList = [
    {
      label: '找回密码',
      value: 'retrievePassword',
      component: RetrievePassword
    },
    {
      label: '找回账号',
      value: 'retrieveAccount',
      component: RetrieveAccount
    }
  ]
  const [tab, setTab] = useState('retrievePassword')
  const Component = useMemo(
    () => tabList.find(item => item.value === tab).component,
    [tab, tabList]
  )
  useEffect(() => {
    setTitle(tabList.find(item => item.value === tab).label)
  }, [tab, setTitle, tabList])
  return (
    <Component
      hideClick={hideClick}
      tab={tab}
      setTab={setTab}
      tabList={tabList}
      setTitle={setTitle}
    />
  )
}
