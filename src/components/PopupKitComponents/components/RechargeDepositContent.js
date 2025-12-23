import React from 'react'
// import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { StartFlex, CenterFlex, BetweenFlex, Text } from 'components/El'
import { FAIT_INFO } from 'enum'

// 充值余额提醒
const RechargeDepositContent = ({ hideClick, extra }) => {
  const { t } = useTranslation()
  const { channel, balance, onComfirm } = extra
  return (
    <StartFlex flexDirection="column" bg="#fff" padding="20px">
      <CenterFlex>
        <Text color="#575e71" fontSize="14px" lineHeight="22px">
          {t(`您当前${channel?.name}可用余额为`)}
          <Text color="#ff3636" fontSize="14px" lineHeight="22px">
            {balance}
          </Text>
          {t(`${FAIT_INFO[channel?.name]?.unit}，是否确定全部转入CNY钱包余额`)}
        </Text>
      </CenterFlex>
      <BetweenFlex height="40px" mt="15px">
        <CenterFlex
          color="active"
          fontSize="14px"
          bg="#e1f1ff"
          borderRadius="8px"
          width="48%"
          onClick={() => hideClick && hideClick()}
        >
          {t('取消')}
        </CenterFlex>
        <CenterFlex
          color="active"
          fontSize="14px"
          bg="#e1f1ff"
          borderRadius="8px"
          width="48%"
          onClick={() => {
            onComfirm && onComfirm(extra)
            hideClick && hideClick()
          }}
        >
          {t('确定')}
        </CenterFlex>
      </BetweenFlex>
    </StartFlex>
  )
}

export default RechargeDepositContent
