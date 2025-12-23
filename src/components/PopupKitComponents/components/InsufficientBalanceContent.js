import React from 'react'
// import styled from 'styled-components'
import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { StartFlex, CenterFlex, BetweenFlex, Text } from 'components/El'
import { FAIT_INFO } from 'enum'
import { fetchBopayBuyUrl, fetchKkpayBuyUrl } from 'slices/recharge'

// 余额不足提醒
const InsufficientBalanceContent = ({ hideClick, extra }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { channel } = extra

  const handleComfirm = () => {
    let openWindow = undefined
    // refWindow = window.open()
    if (window.webkit?.messageHandlers?.TzSar) {
      openWindow = window.webkit.messageHandlers.TzSar
    } else if (window.AndroidWebView) {
      openWindow = window.AndroidWebView
    } else {
      openWindow = window.open()
    }
    const action =
      channel?.name === 'kkpay' ? fetchKkpayBuyUrl : fetchBopayBuyUrl
    dispatch(action())
      .then(res => {
        // openWindow.location.href = res?.url
        if (window.webkit?.messageHandlers?.TzSar) {
          openWindow.postMessage({
            body: res?.url
          })
        } else if (window.AndroidWebView) {
          openWindow.postMessage(
            JSON.stringify({
              type: 'pay',
              data: res?.url
            })
          )
        } else {
          openWindow.location.href = res?.url
        }
      })
      .catch(error => {
        openWindow && openWindow.close && openWindow.close()
      })
    hideClick && hideClick()
  }
  return (
    <StartFlex flexDirection="column" bg="#fff" padding="20px">
      <CenterFlex>
        <Text color="#575e71" fontSize="14px" lineHeight="22px">
          {t(
            `您的${FAIT_INFO[channel?.name]?.alias}余额不足，请前往购买${
              FAIT_INFO[channel?.name]?.alias
            }`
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
          onClick={handleComfirm}
        >
          {t(`购买${FAIT_INFO[channel?.name]?.alias}`)}
        </CenterFlex>
      </BetweenFlex>
    </StartFlex>
  )
}

export default InsufficientBalanceContent
