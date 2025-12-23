import React from 'react'
// import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { StartFlex, CenterFlex, BetweenFlex, Text } from 'components/El'

// 渠道切换提醒
const ChangeChannelContent = ({ hideClick, extra }) => {
  const { t } = useTranslation()
  const { onComfirm, onCancel } = extra

  return (
    <StartFlex flexDirection="column" bg="#fff" padding="10px 12px">
      <CenterFlex height="auto">
        <Text color="#575e71" fontSize="14px" lineHeight="22px">
          {t('由于监管问题，充提人民币可能存在1-5小时延迟到账，')}
          <Text color="#ff3636" fontSize="14px" lineHeight="22px">
            {t('推荐你使用USDT渠道充提，安全稳定，快人一步！')}
          </Text>
        </Text>
      </CenterFlex>
      <BetweenFlex height="40px" mt="10px">
        <CenterFlex
          color="active"
          fontSize="14px"
          bg="#e1f1ff"
          borderRadius="8px"
          width="48%"
          onClick={() => {
            onCancel && onCancel()
            hideClick && hideClick()
          }}
        >
          {t('继续使用当前渠道')}
        </CenterFlex>
        <CenterFlex
          color="#fff"
          fontSize="14px"
          bg="active"
          borderRadius="8px"
          width="48%"
          onClick={()  => {
            onComfirm && onComfirm()
            hideClick && hideClick()
          }}
        >
          {t('立即切换USDT充值')}
        </CenterFlex>
      </BetweenFlex>
    </StartFlex>
  )
}

export default ChangeChannelContent
