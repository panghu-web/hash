import React, { useCallback } from 'react'
import { Toast } from 'antd-mobile'
import { navigate } from '@reach/router'
import { useDispatch, useSelector } from 'react-redux'
import { setShowModal } from 'slices/ui'
import { useTranslation } from 'react-i18next'
import { StartFlex, CenterFlex, BetweenFlex, Text } from 'components/El'
import { checkTransferVerifyAddressPre } from 'slices/user'

const AuthenticationContent = ({ extra, hideClick }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { address } = useSelector(state => state.user)
  const { values } = extra
  const handleBack = useCallback(() => {
    dispatch(checkTransferVerifyAddressPre({ address: values.address.trim() }))
      .then(res => {
        dispatch(
          setShowModal({
            type: 'UnBindingAddress',
            extra: { ...extra, activeTab: '验证地址' }
          })
        )
      })
      .catch(error => {
        if (error?.code === 40039) {
          dispatch(
            setShowModal({
              type: 'Code40039Modal',
              extra: { address: values.address }
            })
          )
        } else if (error?.code === 40038) {
          dispatch(
            setShowModal({
              type: 'Code40038Modal',
              extra: { address: values.address }
            })
          )
        } else {
          error && Toast.fail(error.message, 2)
        }
      })
  }, [dispatch, extra, values.address])

  return (
    <StartFlex flexDirection="column" bg="#fff" padding="20px">
      <CenterFlex>
        <Text color="#575e71" fontSize="14px" lineHeight="20px">
          {t(
            '验证地址是唯一找回资金密码/登录密码以及证明账号归属权的唯一方式，'
          )}
          <Text color="#ff3636" fontSize="14px" lineHeight="20px">
            {t('跳过验证，后续则无法使用地址找回、无法更换地址验证。')}
          </Text>
        </Text>
      </CenterFlex>
      <BetweenFlex mt="20px" height="40px">
        <CenterFlex
          color="#fff"
          fontSize="14px"
          bg="active"
          borderRadius="8px"
          width="100%"
          onClick={handleBack}
        >
          {t('返回验证')}
        </CenterFlex>
      </BetweenFlex>
      <BetweenFlex height="auto" mt="20px">
        {address && (
          <CenterFlex
            color="#aab7cf"
            fontSize="12px"
            onClick={() => {
              navigate('/user/accountForm', {
                state: { accountName: 'TRC20' },
                replace: true
              })
              hideClick && hideClick()
            }}
          >
            {t('暂不验证')}
          </CenterFlex>
        )}
        {!address && (
          <CenterFlex
            color="#aab7cf"
            fontSize="12px"
            onClick={() => {
              dispatch(
                setShowModal({
                  type: 'PreBindingAddress',
                  extra: {
                    ...extra,
                    isDirectBinding: true // 直接绑定地址
                  }
                })
              )
            }}
          >
            {t('继续跳过验证，直接绑定地址')}
          </CenterFlex>
        )}
      </BetweenFlex>
    </StartFlex>
  )
}

export default AuthenticationContent
