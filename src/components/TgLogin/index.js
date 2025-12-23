import React, { useCallback, useEffect, useState } from 'react'
import styled from 'styled-components'
import { navigate } from '@reach/router'
import { useDispatch, useSelector } from 'react-redux'
import { Toast } from 'antd-mobile'
import { Header } from 'components/Header'
import { tgLogin } from 'slices/login'
import Loading from 'components/Loading'
import * as queryString from 'query-string'
import { CenterFlex, Text, Img, StartFlex } from 'components/El'
import { setShowModal } from 'slices/ui'
import CONFIG from 'config'

const IMAGE = {
  loadingImg: require('assets/activationLoading/v6.gif'),
  fail1: require('assets/tg-login-fail/1.jpg'),
  fail2: require('assets/tg-login-fail/2.jpg'),
  fail3: require('assets/tg-login-fail/3.jpg'),
  fail4: require('assets/tg-login-fail/4.jpg'),
  fail5: require('assets/tg-login-fail/5.jpg')
}

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  padding: 44px 10px 60px;
  overflow: hidden;
  background: #f6f9fe;
`

const Mask = styled.div`
  width: 100%;
  height: 100%;
  max-width: 500px;
  position: fixed;
  top: 0;
  z-index: 10;
  display: ${props => (props.visible ? 'flex' : 'none')};
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  box-sizing: border-box;
  background: rgba(0, 0, 0, 0.45);
  animation: show 0.3s ease-in-out;
  @keyframes show {
    from {
      background: rgba(0, 0, 0, 0);
    }
    to {
      background: rgba(0, 0, 0, 0.2);
    }
  }
`

const LoginFail = () => {
  const { bot_username } = useSelector(state => state.hash)
  return (
    <StartFlex flexDirection="column" padding="10px 10px 100px">
      <Img src={CONFIG?.logo} width="58px" height="auto" />
      <Text color="#575e71" fontSize="14px" mt="8px">
        登录失败!
      </Text>
      <CenterFlex
        width="auto"
        height="auto"
        padding="0 30px"
        mt="20px"
        borderLeft="3px solid #4080ff"
        borderRight="3px solid #4080ff"
      >
        <Text color="#575e71" fontSize="14px" fontWeight="bold">
          登录失败，请根据以下步骤重新登录
        </Text>
      </CenterFlex>
      <Img
        src={IMAGE.fail1}
        width="100%"
        height="auto"
        mt="10px"
        borderRadius="10px"
      />
      <Img
        src={IMAGE.fail2}
        width="100%"
        height="auto"
        mt="10px"
        borderRadius="10px"
      />
      <Img
        src={IMAGE.fail3}
        width="100%"
        height="auto"
        mt="10px"
        borderRadius="10px"
      />
      <Img
        src={IMAGE.fail4}
        width="100%"
        height="auto"
        mt="10px"
        borderRadius="10px"
      />
      <Img
        src={IMAGE.fail5}
        width="100%"
        height="auto"
        mt="10px"
        borderRadius="10px"
      />
      <CenterFlex
        height="60px"
        bg="#fff"
        maxWidth="500px"
        style={{ position: 'fixed', bottom: '48px', zIndex: 4 }}
        boxShadow="0 0 12px 0 #cfdff0"
        padding="0 10px"
      >
        <CenterFlex
          height="40px"
          borderRadius="8px"
          bg="active"
          color="white"
          fontSize="14px"
          onClick={() => {
            window.location.href = `tg://resolve?domain=${bot_username}`
          }}
        >
          返回Telegram重新登录
        </CenterFlex>
      </CenterFlex>
    </StartFlex>
  )
}

export default () => {
  const {
    id,
    first_name,
    username,
    photo_url,
    auth_date,
    hash,
    last_name
  } = queryString.parse(window.location.search)
  const { loading } = useSelector(state => state.login)
  const dispatch = useDispatch()
  const [error, setError] = useState(null)
  const telegramLogin = useCallback(() => {
    if (!id || !hash) {
      const e = new Error('参数错误')
      Toast.fail(e?.message, 2)
      setError(e)
      return
    }
    dispatch(
      tgLogin({
        id,
        first_name,
        username,
        photo_url,
        auth_date,
        hash,
        last_name
      })
    )
      .then(res => {
        Toast.success('登录成功', 2)
        setTimeout(() => {
          navigate('/user/home', { state: { isTgLogin: true } })
        }, 500)
      })
      .catch(error => {
        if (error?.code === 40045) {
          dispatch(
            setShowModal({
              type: 'securityAuthenticator',
              extra: {
                values: {
                  id,
                  first_name,
                  username,
                  photo_url,
                  auth_date,
                  hash,
                  last_name
                }
              }
            })
          )
        } else {
          setError(error)
          Toast.fail(error?.message, 2)
        }
      })
  }, [
    dispatch,
    id,
    first_name,
    username,
    photo_url,
    auth_date,
    hash,
    last_name
  ])

  useEffect(() => {
    telegramLogin()
  }, [telegramLogin])

  return (
    <Layout>
      <Header title="telegram登录" hideBack={true} />
      {loading ? (
        <Mask visible={loading}>
          <CenterFlex flexDirection="column" height="80vh">
            <Loading />
            <Text color="#fff" fontSize="14px">
              登录中...
            </Text>
          </CenterFlex>
        </Mask>
      ) : error?.message ? (
        <LoginFail />
      ) : (
        <CenterFlex flexDirection="column" height="80vh">
          <Img src={IMAGE.loadingImg} width="48px" height="62px" />
          <Text color="#575e71" fontSize="14px" mt="5px">
            跳转中...
          </Text>
        </CenterFlex>
      )}
    </Layout>
  )
}
