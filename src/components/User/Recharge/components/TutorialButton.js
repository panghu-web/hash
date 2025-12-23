import React from 'react'
// import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { BetweenFlex, Text, CenterFlex, Img } from 'components/El'

const TutorialButton = ({ type, onPage }) => {
  const { t } = useTranslation()
  return (
    <BetweenFlex height="auto" mt="5px">
      {type === 'recharge' && (
        <CenterFlex
          flex="1"
          height="40px"
          mr="6px"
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
        flex="1"
        height="40px"
        ml="6px"
        bg="#f6f9fe"
        borderRadius="8px"
        onClick={() => onPage(type || 'recharge')}
      >
        <Img src={require('assets/icons/tip.png')} width="12px" height="auto" />
        <Text color="active" fontSize="14px">
          &nbsp;{t('充值教程')}
        </Text>
      </CenterFlex>
    </BetweenFlex>
  )
}
export default TutorialButton
