import React from 'react'
// import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { StartFlex, CenterFlex, BetweenFlex, Text, Button } from 'components/El'

const CancelWithdrawalContent = ({ extra, hideClick }) => {
  const { t } = useTranslation()
  const { onComfirm } = extra
  return (
    <StartFlex flexDirection="column" bg="#fff" padding="10px 20px">
      <CenterFlex height="auto">
       <Text color="#575e71" fontSize="14px" lineHeight="20px">{t('确定取消该笔提款订单？')}</Text>
      </CenterFlex>
      <BetweenFlex height="auto">
        <Button
          mt="20px"
          height="40px"
          color="active"
          fontSize="14px"
          bg="#e1f1ff"
          borderRadius="8px"
          width="48%"
          onClick={() => {
            hideClick && hideClick()
          }}
        >
          {t('取消')}
        </Button>
        <Button
          mt="20px"
          height="40px"
          color="active"
          fontSize="14px"
          bg="#e1f1ff"
          borderRadius="8px"
          width="48%"
          onClick={() => {
            onComfirm && onComfirm()
            hideClick && hideClick()
          }}
        >
          {t('确定')}
        </Button>
      </BetweenFlex>
    </StartFlex>
  )
}

export default CancelWithdrawalContent
