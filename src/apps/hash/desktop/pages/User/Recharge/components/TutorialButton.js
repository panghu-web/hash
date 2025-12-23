import React from 'react'
// import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { Text, CenterFlex, Img } from 'components/El'

const TutorialButton = ({ type, onPage }) => {
  const { t } = useTranslation()
  return (
    <>
      {type === 'recharge' && (
        <CenterFlex
          height="40px"
          mr="10px"
          bg="#f6f9fe"
          borderRadius="8px"
          onClick={() => onPage('buy')}
        >
          <Img
            src={require('assets/icons/tip.png')}
            width="12px"
            height="auto"
          />
          <Text color="active" fontSize="14px">
            &nbsp;{t('购买教程')}
          </Text>
        </CenterFlex>
      )}
      <CenterFlex
        height="40px"
        bg="#f6f9fe"
        borderRadius="8px"
        mr="10px"
        onClick={() => onPage(type || 'recharge')}
      >
        <Img src={require('assets/icons/tip.png')} width="12px" height="auto" />
        <Text color="active" fontSize="14px">
          &nbsp;{t('充值教程')}
        </Text>
      </CenterFlex>
    </>
  )
}
export default TutorialButton
