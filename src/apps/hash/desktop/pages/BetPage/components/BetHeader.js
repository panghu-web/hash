import React from 'react'
import { StartFlex, BetweenFlex, Text, CenterFlex, Img } from 'components/El'
import { useTranslation } from 'react-i18next'
import { navigate } from '@reach/router'
import Title from './Title'
import GameSetting from './GameSetting'

export default ({ pageState = {} }) => {
  const { t } = useTranslation()
  return (
    <BetweenFlex height="42px">
      <StartFlex width="auto">
        <Title title={t(pageState.name)} />
        <CenterFlex
          width="55px"
          height="18px"
          color="active"
          fontSize="12px"
          fontWeight="500"
          bg="#e1f1ff"
          borderRadius="4px"
          ml="10px"
        >
          {pageState.odds}
        </CenterFlex>
      </StartFlex>
      <StartFlex width="auto">
        <StartFlex
          width="auto"
          style={{ cursor: 'pointer' }}
          onClick={() => {
            navigate(`/help/howtoplay?tab=${pageState.tab}`)
          }}
        >
          <Img
            src={require('assets/icons/tip.png')}
            width="12px"
            height="auto"
          />
          <Text color="active" fontSize="12px" lineHeight="12px" ml="3px">
            {t('玩法介绍')}
          </Text>
        </StartFlex>
        <StartFlex width="auto" ml="15px" style={{ cursor: 'pointer' }}>
          <GameSetting pageState={pageState} />
        </StartFlex>
      </StartFlex>
    </BetweenFlex>
  )
}
