import React, { useMemo } from 'react'
import styled from 'styled-components'
// import * as queryString from 'query-string'
import { Switch, Toast } from 'antd-mobile'
import { useLocation, useNavigate } from '@reach/router'
import { useSelector, useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Header } from 'components/Header'
import { CenterFlex, BetweenFlex, Text, Img } from 'components/El'
import Icon from 'components/IconFont'
import { unbindGoogleqr, updateGoogleSwitch } from 'slices/security'

const authenticatorLogo = require('assets/user/authenticator/logo.png')

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  padding: 44px 0 0 0;
  overflow: hidden;
  background: #f6f9fe;
  .am-switch {
    transform: scale(0.75);
  }
`

const SwitchForm = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const location = useLocation()
  const navigate = useNavigate()
  const tfa_key = location.state?.tfa_key
  const { two_factor_auth } = useSelector(state => state.user)
  const enabled_google = two_factor_auth?.enabled_google || false
  const verified_google = two_factor_auth?.verified_google || false
  const text = useMemo(() => {
    return `谷歌验证器应用已${enabled_google ? '开启' : '关闭'}`
  }, [enabled_google])
  const saveGoogleSwitch = async () => {
    try {
      Toast.loading(t(enabled_google ? '关闭中...' : '开启中...'))
      const res = await dispatch(
        updateGoogleSwitch({
          enabled_google: !enabled_google,
          tfa_key: tfa_key
        })
      )
      if (res.code === 0 || res.code === '0') {
        Toast.success(`谷歌验证器应用已${!enabled_google ? '开启' : '关闭'}`, 2)
      }
    } catch (error) {
      error && Toast.fail(error.message, 2)
    }
  }
  return (
    <Layout>
      <Header
        title={t('谷歌验证器')}
        bgc={'white'}
        textColor={'#333'}
        serverColor={'#CE1C0DÏ'}
        handleClick={() => navigate('/user/home', { replace: true })}
      />
      <CenterFlex flexDirection="column" padding="15px">
        <CenterFlex
          flexDirection="column"
          bg="#fff"
          borderRadius="8px"
          padding="15px"
          boxShadow="0 0 12px 0 #cfdff0"
        >
          <Img src={authenticatorLogo} width="80px" height="80px" mb="10px" />
          <Text
            color={enabled_google ? '#24b3a2' : '#909fbb'}
            fontSize="14px"
            fontWeight="600"
            mt="10px"
          >
            {t(text)}
          </Text>
          <Text color="#ff3636" fontSize="14px" lineHeight="22px" mt="10px">
            {t(
              `启用谷歌验证后您的账户将会在网页登录、提佣、提款、修改邮箱、发送红包时需要使用谷歌验证码。`
            )}
          </Text>
        </CenterFlex>
        <BetweenFlex
          height="auto"
          bg="#fff"
          borderRadius="8px"
          padding="5px 5px 5px 15px"
          boxShadow="0 0 12px 0 #cfdff0"
          mt="15px"
          onClick={saveGoogleSwitch}
        >
          <Text color="#575e71" fontSize="14px">
            {t('谷歌验证器应用')}
          </Text>
          <Switch
            checked={enabled_google}
            // onChange={saveGoogleSwitch}
          />
        </BetweenFlex>
        <BetweenFlex
          height="auto"
          bg="#fff"
          borderRadius="8px"
          padding="12px 15px"
          boxShadow="0 0 12px 0 #cfdff0"
          mt="15px"
          onClick={() => {
            if (enabled_google) {
              navigate('/user/authenticator', {
                state: {
                  type: 'update',
                  tfa_key
                }
              })
            } else {
              Toast.fail('请开启谷歌验证器应用', 2)
            }
          }}
        >
          <Text color="#575e71" fontSize="14px">
            {t('修改谷歌验证器应用')}
          </Text>
          <Icon
            className={'icon-fanhui'}
            color="#aab7cf"
            style={{ fontSize: '12px', transform: 'rotate(180deg)' }}
          />
        </BetweenFlex>
        {verified_google && (
          <CenterFlex
            height="auto"
            bg="#fff"
            borderRadius="8px"
            padding="12px 15px"
            boxShadow="0 0 12px 0 #cfdff0"
            mt="15px"
            onClick={() => {
              dispatch(unbindGoogleqr({ tfa_key: tfa_key })).then(() => {
                navigate('/user/safety')
                Toast.success(t('解绑谷歌验证器应用成功'), 2)
              })
            }}
          >
            <Text color="#C5CEE0" fontSize="14px">
              {t('解绑谷歌验证器应用')}
            </Text>
          </CenterFlex>
        )}
      </CenterFlex>
    </Layout>
  )
}

export default SwitchForm
