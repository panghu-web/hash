import React from 'react'
import {
  BetweenFlex,
  Button,
  CenterFlex,
  ColumnFlex,
  Text
} from 'components/El'
import { addEllipsis, formatArea } from 'utils/utils'
import Icon from 'components/IconFont2'
import useService from 'hooks/useService'
import { useDispatch } from 'react-redux'
import { setShowModal } from 'slices/ui'
import { navigate } from '@reach/router'
import { loginUser } from 'slices/user'

const ExceptionTipsContent = ({ extra = {} }) => {
  const { handleOpenServiceModel } = useService()
  const dispatch = useDispatch()
  const {
    extra: extraData = {},
    code,
    hideClick = () => {},
    options = {}
  } = extra

  // 获取表单数据
  const { username, password } = JSON.parse(options.body || '{}') || {}

  const {
    last_login_country = '',
    last_login_province = '',
    last_login_city = '',
    last_login_ip = '',
    current_login_country = '',
    current_login_province = '',
    current_login_city = '',
    current_login_ip = '',
    security_question = '',
    security_reminder = '',
    phone = '',
    email = ''
  } = extraData
  const lastLoginArea = formatArea(
    last_login_country,
    last_login_province,
    last_login_city
  )
  const currentLoginArea = formatArea(
    current_login_country,
    current_login_province,
    current_login_city
  )
  // 判断 去设置/去修改
  const isUpdate = phone || email || security_question

  console.log(isUpdate, 'isUpdate')

  const userData = {
    token: extraData?.token,
    username: extraData?.username,
    token_type: extraData?.token_type,
    is_temp_pwd_user: extraData?.is_temp_pwd_user,
    refresh_token: extraData?.refresh_token
  }

  console.log(userData, 'userData')

  const strategies = {
    40067: {
      text: (
        <CenterFlex>
          <Text color="#ff3636" fontSize="14px">
            您的账户信息存在泄漏风险，
          </Text>
          <Text color="#575e71" fontSize="14px">
            请联系客服处理。
          </Text>
        </CenterFlex>
      ),
      buttonList: [
        <Button
          key="1"
          color="active"
          bg="#e1f1ff"
          onClick={() => {
            hideClick()
          }}
        >
          我知道了
        </Button>,
        <Button
          key="2"
          color="#fff"
          bg="active"
          onClick={() => {
            hideClick()
            handleOpenServiceModel()
          }}
        >
          联系客服
        </Button>
      ]
    },
    40068: {
      text: (
        <CenterFlex>
          <Text color="#ff3636" fontSize="14px">
            您的账户信息存在泄漏风险，
          </Text>
          <Text color="#575e71" fontSize="14px">
            请联系上级处理。
          </Text>
        </CenterFlex>
      ),
      buttonList: [
        <Button
          key="1"
          width="50%"
          color="active"
          bg="#e1f1ff"
          onClick={() => {
            hideClick()
          }}
        >
          我知道了
        </Button>
      ]
    },
    40069: {
      text: (
        <CenterFlex>
          <Text color="#ff3636" fontSize="14px">
            您的账户信息存在泄漏风险，请及时修改您的账户安全信息。
          </Text>
        </CenterFlex>
      ),
      buttonList: [
        <Button
          key="1"
          color="active"
          width="50%"
          bg="#e1f1ff"
          onClick={() => {
            hideClick()
            isUpdate
              ? dispatch(
                  setShowModal({
                    type: 'hasConfirmSave',
                    extra: {
                      values: {
                        ...extraData,
                        security_question,
                        security_reminder,
                        username,
                        password
                      }
                    }
                  })
                )
              : dispatch(
                  setShowModal({
                    type: 'SecurityVerification',
                    extra: {
                      values: {
                        ...extraData,
                        security_question,
                        security_reminder,
                        username,
                        password
                      }
                    }
                  })
                )
          }}
        >
          {isUpdate ? '立即修改' : '立即设置'}
        </Button>
      ]
    },
    40070: {
      text: (
        <CenterFlex>
          <Text color="#ff3636" fontSize="14px">
            您的账户信息存在泄漏风险，请及时修改您的账户安全信息。
          </Text>
        </CenterFlex>
      ),
      buttonList: [
        <Button
          key="1"
          color="active"
          width="50%"
          bg="#e1f1ff"
          onClick={() => {
            hideClick()
            dispatch(
              loginUser({
                data: userData
              })
            )
            navigate('/')
          }}
        >
          我知道了
        </Button>
      ]
    }
  }

  return (
    <ColumnFlex style={{ gap: '15px', padding: '10px' }}>
      <Icon
        color="#ff3636"
        className="icon-sb"
        style={{
          fontSize: '40px'
        }}
      />
      {strategies[code]?.text}
      <BetweenFlex>
        <ColumnFlex>
          <Text color="#575e71">上次登录地区</Text>
          <Text color="#909fbb">{lastLoginArea}</Text>
        </ColumnFlex>
        <ColumnFlex>
          <Text color="#575e71">上次登录IP</Text>
          <Text color="#909fbb">{addEllipsis(last_login_ip)}</Text>
        </ColumnFlex>
      </BetweenFlex>
      <BetweenFlex>
        <ColumnFlex>
          <Text color="#575e71">本次登录地区</Text>
          <Text color="#909fbb">{currentLoginArea}</Text>
        </ColumnFlex>
        <ColumnFlex>
          <Text color="#575e71">本次登录IP</Text>
          <Text color="#909fbb">{current_login_ip || '未知'}</Text>
        </ColumnFlex>
      </BetweenFlex>
      <CenterFlex style={{ gap: '10px' }}>
        {strategies[code]?.buttonList}
      </CenterFlex>
    </ColumnFlex>
  )
}

export default ExceptionTipsContent
