import React from 'react'
// import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { StartFlex, CenterFlex, BetweenFlex, Text } from 'components/El'
import useCheckBinding from 'hooks/useCheckBinding'
import { FAIT_INFO } from 'enum'

// 绑定钱包地址提醒
const BindBalanceContent = ({ hideClick, extra }) => {
  const { t } = useTranslation()
  const { handleCheckBindingWp } = useCheckBinding()
  const { channel, onComfirm } = extra
  const desc = channel?.name === 'alipay' ? '账户' : '地址'
  return (
    <StartFlex flexDirection="column" bg="#fff" padding="20px">
      <CenterFlex>
        <Text color="#575e71" fontSize="14px" lineHeight="22px">
          {t(
            `您的${FAIT_INFO[channel?.name]?.alias}${desc}还未绑定，请前往绑定${
              FAIT_INFO[channel?.name]?.alias
            }${desc}`
          )}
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
          {t('更换充值渠道')}
        </CenterFlex>
        <CenterFlex
          color="#fff"
          fontSize="14px"
          bg="active"
          borderRadius="8px"
          width="48%"
          onClick={() => {
            handleCheckBindingWp(() => {
              onComfirm && onComfirm(channel)
              hideClick && hideClick()
            })
          }}
        >
          {t(`绑定${FAIT_INFO[channel?.name]?.alias}${desc}`)}
        </CenterFlex>
      </BetweenFlex>
    </StartFlex>
  )
}

export default BindBalanceContent
