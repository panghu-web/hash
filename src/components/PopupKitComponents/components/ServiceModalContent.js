import React from 'react'
// import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import useService from 'hooks/useService'
import { StartFlex, CenterFlex, BetweenFlex, Text, Img } from 'components/El'

const ServiceModalContent = ({ hideMaskClick }) => {
  const { t } = useTranslation()
  // const hash = useSelector(state => state.hash)
  const { handleOpenServiceLink, handleOpenEmbedIframe } = useService()
  return (
    <StartFlex flexDirection="column" bg="#fff">
      <CenterFlex height="40px" bg="#f6f9fe" style={{ position: 'relative' }}>
        <Text fontSize="14px" color="#333">
          {t('联系客服')}
        </Text>
      </CenterFlex>
      <StartFlex height="auto" padding="0 15px" flexDirection="column">
        <CenterFlex height="auto">
          <Img
            src={require('assets/service/csBg.png')}
            width="100%"
            height="auto"
          />
        </CenterFlex>
        <BetweenFlex height="48px">
          <StartFlex width="auto">
            <Img
              src={require('assets/service/tg.png')}
              width="24px"
              height="auto"
            />
            <Text color="#575e71" fontSize="14px" ml="10px">
              Telegram
            </Text>
            {/* <Text color="active" fontSize="14px" ml="5px">
                {hash?.telegram_kf.replace('https://t.me/', '@')}
              </Text>
              <Icon
                className="icon-copy"
                color="#aab7cf"
                ml="5px"
                style={{
                  fontSize: '14px'
                }}
                onClick={e => {
                  copyTextToClipboard(hash?.telegram_kf)
                  Toast.success('复制成功', 2)
                  e.stopPropagation()
                }}
              /> */}
          </StartFlex>
          <CenterFlex
            width="60px"
            height="20px"
            borderRadius="4px"
            bg="#e1f1ff"
            color="active"
            fontSize="12px"
            onClick={() => {
              handleOpenServiceLink('telegram_kf')
            }}
          >
            {t('点击跳转')}
          </CenterFlex>
        </BetweenFlex>
        <BetweenFlex height="48px" borderTop="1px solid #e7ebf9">
          <StartFlex width="auto">
            <Img
              src={require('assets/service/kf.jpg')}
              width="24px"
              height="auto"
              style={{
                borderRadius: '4px'
              }}
            />
            <Text color="#575e71" fontSize="12px" ml="10px">
              {t('在线客服(7x24小时)')}
            </Text>
          </StartFlex>
          <CenterFlex
            width="60px"
            height="20px"
            borderRadius="4px"
            bg="#e1f1ff"
            color="active"
            fontSize="12px"
            onClick={() => {
              handleOpenEmbedIframe('online_kf')
            }}
          >
            {t('点击跳转')}
          </CenterFlex>
        </BetweenFlex>
        <CenterFlex
          color="#ff3636"
          fontSize="14px"
          height="auto"
          pb="20px"
          pt="10px"
        >
          {t('如专员回复慢，请切换其他联系方式')}
        </CenterFlex>
      </StartFlex>
    </StartFlex>
  )
}

export default ServiceModalContent
