import React from 'react'
// import styled from 'styled-components'
import { navigate } from '@reach/router'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { setShowModal } from 'slices/ui'
import CurrencyIcon from 'components/CurrencyIcon'
import { StartFlex, CenterFlex, BetweenFlex, Text } from 'components/El'

const UnboundCardsModalContent = ({ hideClick }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { cards = [] } = useSelector(state => state.cards)
  const list = cards
  return (
    <StartFlex flexDirection="column" bg="#fff" padding="0 20px 20px">
      <CenterFlex height="auto" mt="20px" mb="10px">
        <Text color="#575e71">
          {t('检测到您的账号未绑定CNY钱包，请绑定以下任意一个钱包')}
        </Text>
      </CenterFlex>
      {list.map((s, i) => {
        return (
          <BetweenFlex
            key={i}
            height="40px"
            onClick={() => {
              navigate('/user/accountForm', { state: { accountName: s.name } })
              hideClick()
            }}
          >
            <StartFlex width="auto">
              <CurrencyIcon type={s.name} width="20px" height="auto" />
              <Text color="#575e71" fontSize="14px" ml="8px">
                {s.alias}
              </Text>
            </StartFlex>
            <CenterFlex
              width="50px"
              height="24px"
              fontSize="12px"
              color="#fff"
              bg="active"
              borderRadius="4px"
            >
              {t('去绑定')}
            </CenterFlex>
          </BetweenFlex>
        )
      })}
      <CenterFlex
        mt="10px"
        height="auto"
        color="#aab7cf"
        fontSize="14px"
        width="48%"
        onClick={() => {
          dispatch(
            setShowModal({
              type: 'CARDS_BIND_CANCEL'
            })
          )
        }}
      >
        {t('稍后绑定')}
      </CenterFlex>
    </StartFlex>
  )
}

export default UnboundCardsModalContent
