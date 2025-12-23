import React from 'react'
import { useTranslation } from 'react-i18next'
import { Text } from 'components/El'

export const ADDRESS_BIND_CANCEL_CONTENT = () => {
  const { t } = useTranslation()
  return (
    <Text lineHeight="20px" color="white" fontSize="14px">
      {t('如需绑定TRC20地址，请前往')}“
      <Text lineHeight="20px" color="#ef9d23" fontSize="14px">
        {t('我的-安全中心')}
      </Text>
      “{t('绑定TRC20地址')}
    </Text>
  )
}

export const FUND_PASSWORD_BIND_CANCEL_CONTENT = () => {
  const { t } = useTranslation()
  return (
    <Text lineHeight="20px" color="white" fontSize="14px">
      {t('如需设置资金密码，请前往')}“
      <Text lineHeight="20px" color="#ef9d23" fontSize="14px">
        {t('我的-安全中心')}
      </Text>
      “{t('设置资金密码')}
    </Text>
  )
}

export const CARDS_BIND_CANCEL_CONTENT = () => {
  const { t } = useTranslation()
  return (
    <Text lineHeight="20px" color="white" fontSize="14px">
      {t('如需绑定钱包，请前往')}“
      <Text lineHeight="20px" color="#ef9d23" fontSize="14px">
        {t('我的-安全中心')}
      </Text>
      “{t('绑定钱包即可')}
    </Text>
  )
}

export const FUND_ACCOUNT_CANCEL_CONTENT = () => {
  const { t } = useTranslation()
  return (
    <Text lineHeight="20px" color="white" fontSize="14px">
      {t('如需找回账号，请前往')}“
      <Text lineHeight="20px" color="#ef9d23" fontSize="14px">
        {t('登录页面-点击忘记账号')}
      </Text>
      “{t('找回')}
    </Text>
  )
}
