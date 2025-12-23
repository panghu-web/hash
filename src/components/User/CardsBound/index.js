import React, { useState, useEffect, useCallback, useRef } from 'react'
import styled from 'styled-components'
import { navigate, useLocation } from '@reach/router'
import { Toast } from 'antd-mobile'
import { useTranslation } from 'react-i18next'
import { Form } from 'formik'
import { Header } from 'components/Header'
import {
  CenterFlex,
  StartFlex,
  Img,
  Text,
  Button,
  BetweenFlex
} from 'components/El'
import { withForm } from 'components/ChangePassword'
import FormField from 'components/FormField'
import HelpServer from 'components/HelpServer'
import { bindCardSchema } from 'schema/user'
import { useSelector, useDispatch } from 'react-redux'
import CurrencyIcon from 'components/CurrencyIcon'
import { fetchBopayInfo, fetchPostBopayBuyUrl } from 'slices/recharge'
import { getCards } from 'slices/cards'
import { TENANT_ID } from '../../../constants'

const IMAGES = {
  v6: require('assets/activationLoading/v6.gif'),
  v8: require('assets/activationLoading/v6.gif'),
  laochen: require('assets/activationLoading/laochen.gif'),
  g8: require('assets/activationLoading/g8.gif'),
  m8: require('assets/activationLoading/m8.gif'),
  m9: require('assets/activationLoading/m9.gif')
}

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  padding: 98px 10px;
  overflow: hidden;
  background: #f6f9fe;
`
const AddCardForm = ({
  item,
  handleSubmit,
  setFieldValue,
  values,
  errors,
  touched,
  ...props
}) => {
  const { t } = useTranslation()
  const [active, setActive] = useState(false)
  useEffect(() => {
    if (values.wp_password && values.account) {
      setActive(true)
    } else {
      setActive(false)
    }
  }, [values])
  return (
    <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
      <CenterFlex
        flexDirection="column"
        bg="#fff"
        boxShadow="0 0 12px 0 #cfdff0"
        borderRadius="8px"
        padding="15px 10px"
      >
        <StartFlex
          height="40px"
          borderRadius="8px"
          bg="#fff"
          border="1px solid #e7ebf9"
          padding="0 10px"
          mb="20px"
        >
          <CurrencyIcon type={item.name} width="14px" height="auto" />
          <Text color="#575e71" fontSize="14px" ml="5px">
            {item.alias}
            {t('钱包')}
          </Text>
        </StartFlex>
        <CenterFlex height="auto" style={{ position: 'relative' }}>
          <FormField
            label={`${item.alias}${t('钱包')}`}
            placeholder={`${t('请输入')}${item.alias}${t('钱包地址')}`}
            name="account"
            type="text"
            errors={errors}
            touched={touched}
            icon="address"
          />
          {!values.account && (
            <CenterFlex
              width="auto"
              height="auto"
              fontSize="14px"
              color="active"
              onClick={() => {
                navigator.clipboard
                  .readText()
                  .then(v => {
                    setFieldValue('account', v)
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

        <CenterFlex height="auto" style={{ position: 'relative' }}>
          <FormField
            label={t('资金密码')}
            placeholder={t('请输入资金密码')}
            name="wp_password"
            type="password"
            errors={errors}
            style={{ fontSize: '12px' }}
            touched={touched}
            icon="wp_password"
          />
          <CenterFlex
            width="auto"
            height="auto"
            fontSize="14px"
            color="active"
            onClick={() => {
              navigate('/user/reset_wp')
            }}
            style={{
              position: 'absolute',
              right: '22px',
              top: '11px',
              zIndex: 1
            }}
          >
            {t('忘记密码')}?
          </CenterFlex>
        </CenterFlex>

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
        <Text mt="10px" color="#ff8f9d" fontSize="12px" lineHeight="20px">
          {t(
            '温馨提示：为了您的资金安全，请确保您添加的地址与所选协议一致，否则您将会丢失这笔资金'
          )}
          。
        </Text>
      </CenterFlex>
      <HelpServer mt="10px" />
    </Form>
  )
}
const AddCard = ({ item, onSuccess, account }) => {
  const Component = withForm({
    initialValues: {
      type: item.name,
      alias: item.alias,
      account: account || '',
      wp_password: ''
    },
    validationSchema: bindCardSchema,
    next: 'addCard',
    onSuccess: ({ data }) => {
      Toast.success(data?.message, 2)
      onSuccess && onSuccess()
    },
    onError: ({ error }) => {
      error && Toast.fail(error.message, 2)
    }
  })(AddCardForm)
  return <Component item={item} />
}
const useActivationBopay = () => {
  const dispatch = useDispatch()
  const [loading, setLoading] = useState(false)
  const { bopayData } = useSelector(state => state.recharge)
  const pollRef = useRef(null)

  useEffect(() => {
    dispatch(fetchPostBopayBuyUrl()).catch(error =>
      error && Toast.fail(error.message, 1.5)
    )
  }, [dispatch])

  const renewCards = useCallback(async () => {
    try {
      await dispatch(getCards())
      Toast.success('BOAPY钱包注册成功', 1.5)
    } catch (error) {
      error && Toast.fail(error.message, 1.5)
    }
  }, [dispatch])

  useEffect(() => {
    if (bopayData.address && loading) {
      renewCards()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bopayData.address])

  const pollTick = useCallback(async () => {
    dispatch(fetchBopayInfo()).catch(error => error && Toast.fail(error.message, 1.5))
  }, [dispatch])
  const polling = useCallback(() => {
    pollTick()
    pollRef.current = setTimeout(() => {
      pollTick()
    }, 2000)
  }, [pollTick])
  const handleActivationBopay = useCallback(() => {
    if (loading) return
    if (!bopayData.url) return
    setLoading(true)
    polling()
  }, [bopayData.url, loading, polling])

  useEffect(() => {
    return () => {
      clearTimeout(pollRef.current)
      pollRef.current = null
    }
  }, [])

  return {
    loading,
    bopayData,
    handleActivationBopay
  }
}
const IframeWindow = styled.iframe`
  border: 0;
  min-width: 100%;
  min-height: 100%;
  height: auto;
  opacity: 0;
  position: absolute;
  top: 0;
  left: 0;
`
const ActivationBoPayLoading = ({ url }) => {
  const { t } = useTranslation()
  return (
    <CenterFlex
      bg="#fff"
      style={{
        position: 'fixed',
        maxWidth: '500px',
        top: 0,
        zIndex: 199,
        left: '50%',
        transform: 'translateX(-50%)'
      }}
    >
      <CenterFlex height="auto" flexDirection="column">
        <Img src={IMAGES[TENANT_ID]} width="15%" height="auto" />
        <Text color="#575e71" fontSize="14px" mt="10px">
          {t('请稍后')}...
        </Text>
      </CenterFlex>
      <IframeWindow src={url} frameBorder="0" allowFullScreen={true} />
    </CenterFlex>
  )
}
const ActivationBoPay = ({ item, onSuccess, account }) => {
  const { t } = useTranslation()
  const active = true
  const { handleActivationBopay, loading, bopayData } = useActivationBopay({
    onSuccess: () => {}
  })
  return (
    <>
      <CenterFlex
        flexDirection="column"
        bg="#fff"
        boxShadow="0 0 12px 0 #cfdff0"
        borderRadius="8px"
        padding="15px 10px"
      >
        <StartFlex
          height="40px"
          borderRadius="8px"
          bg="#fff"
          border="1px solid #e7ebf9"
          padding="0 10px"
          mb="20px"
        >
          <CurrencyIcon type={item.name} width="14px" height="auto" />
          <Text color="#575e71" fontSize="14px" ml="5px">
            {item.alias}
            {t('钱包')}
          </Text>
        </StartFlex>
        <CenterFlex bg="active" height="40px" borderRadius="8px">
          <Button
            color="white"
            width="100%"
            height="100%"
            fontSize="14px"
            fontWeight="bold"
            type="button"
            disabled={!active}
            bg={!active ? '#c5cee0' : 'active'}
            onClick={handleActivationBopay}
          >
            {t('生成账号')}
          </Button>
        </CenterFlex>
        <Text mt="10px" color="#ff8f9d" fontSize="12px" lineHeight="20px">
          {t('温馨提示：为了您的资金安全，我们将为您生成专属于您的BOPAY账号')}。
        </Text>
      </CenterFlex>
      {loading && <ActivationBoPayLoading url={bopayData.url} />}
    </>
  )
}

const bindingMap = {
  bopay: ActivationBoPay,
  gopay: AddCard,
  topay: AddCard,
  okpay: AddCard
}

const CardBound = ({ item }) => {
  const { t } = useTranslation()
  return (
    <CenterFlex
      bg="#fff"
      boxShadow="0 0 12px 0 #cfdff0"
      height="auto"
      borderRadius="8px"
      flexDirection="column"
      padding="20px 0"
    >
      <Img
        src={require('assets/user/address_bound.png')}
        width="123px"
        height="auto"
        flexDirection="column"
      />
      <Text color="#333" fontSize="14px" mt="20px">
        {t('已绑定')}
        {item.alias}
        {t('钱包地址')}
      </Text>
      <Text color="#1c9cea" fontSize="14px" mt="5px">
        {item.account}
      </Text>
    </CenterFlex>
  )
}
const Tab = ({ cards = [], tabItem, setTabItem }) => {
  return (
    <CenterFlex
      height="40px"
      padding="0 10px"
      bg="#fff"
      style={{
        position: 'fixed',
        top: '44px',
        maxWidth: '500px',
        left: '50%',
        transform: 'translateX(-50%)'
      }}
    >
      <BetweenFlex>
        {cards.map((s, i) => {
          const active = s.name === tabItem.name
          return (
            <CenterFlex
              width="auto"
              borderBottom={
                active ? '3px solid #4080ff' : '3px solid transparent'
              }
              key={s.name}
              onClick={() => setTabItem(s)}
            >
              <CurrencyIcon type={s.name} />
              <Text
                ml="4px"
                color={active ? 'active' : '#909fbb'}
                fontSize={active ? '16px' : '14px'}
                fontWeight={'normal'}
              >
                {s.alias}
              </Text>
              {s.confirmed && (
                <Img
                  ml="3px"
                  src={require('assets/icons/wanchen.png')}
                  width="14px"
                  height="auto"
                />
              )}
            </CenterFlex>
          )
        })}
      </BetweenFlex>
    </CenterFlex>
  )
}

export default () => {
  const { t } = useTranslation()
  const title = t('绑定钱包')
  const { cards = [] } = useSelector(state => state.cards)
  const location = useLocation()
  const accountName = location?.state?.accountName || ''
  const [tabItem, setTabItem] = useState(
    cards.find(s => s.name === accountName) ||
      cards.find(s => !s.confirmed) ||
      cards[0]
  )
  const Binding = bindingMap[tabItem.name]
  const Component = tabItem?.confirmed ? CardBound : Binding
  useEffect(() => {
    setTabItem(cards.find(s => s.name === tabItem.name))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cards])
  // useEffect(()=>{
  //   navigate('/user/cards_bound', {
  //     state: { accountName: 'bopay' }
  //   })
  // },[])
  return (
    <Layout>
      <Header title={title} right={<CenterFlex width="20px" />} />
      <Tab cards={cards} tabItem={tabItem} setTabItem={setTabItem} />
      <Component
        item={tabItem}
        onSuccess={() => {
          // navigate('/user/safety')
        }}
      />
    </Layout>
  )
}
