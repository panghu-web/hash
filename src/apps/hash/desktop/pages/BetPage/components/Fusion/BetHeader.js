import React, { useMemo } from 'react'
import { StartFlex, BetweenFlex, Text, CenterFlex, Img } from 'components/El'
import { useTranslation } from 'react-i18next'
import { navigate } from '@reach/router'
import VoiceIcon from 'components/VoiceIcon'

export default ({ pageState = {} }) => {
  const { t } = useTranslation()
  console.log('pageState', pageState)
  const {
    modelType = 'transfer',
    scopeCNY,
    scopeTRX,
    scopeUSDT,
    transferScopeTRX,
    transferScopeUSDT
  } = pageState

  // 获取当前最低限额
  const limitText = useMemo(() => {
    return modelType === 'web'
      ? `${scopeUSDT} / ${scopeTRX} / ${scopeCNY}`
      : `${transferScopeUSDT} / ${transferScopeTRX}`
  }, [
    modelType,
    scopeCNY,
    scopeTRX,
    scopeUSDT,
    transferScopeTRX,
    transferScopeUSDT
  ])

  return (
    <BetweenFlex height="42px" mb="10px">
      <StartFlex width="auto">
        <Text
          style={{
            borderLeft: '4px solid #007bff',
            paddingLeft: '8px'
          }}
          fontSize="16px"
          fontWeight="600"
          color="#333"
        >
          {t(pageState.game_name || pageState.name)}
        </Text>
        <CenterFlex
          width="auto"
          height="20px"
          color="active"
          fontSize="12px"
          fontWeight="500"
          bg="#e1f1ff"
          borderRadius="4px"
          ml="8px"
          padding="0 8px"
        >
          {pageState.odds}
        </CenterFlex>
      </StartFlex>
      <CenterFlex flex="1" justifyContent="center">
        {modelType === 'web' ? (
          limitText && (
            <Text color="#6476A0" fontSize="18px">
              {t('最低下注')}: {limitText}
            </Text>
          )
        ) : (
          <CenterFlex width="auto" style={{ gap: '8px' }}>
            <Text color="#6476A0" fontSize="16px">
              {t('转账最低下注')}:{limitText}
            </Text>
          </CenterFlex>
        )}
      </CenterFlex>
      <StartFlex
        width="auto"
        height="auto"
        style={{
          gap: '10px'
        }}
      >
        <CenterFlex
          width="auto"
          style={{ cursor: 'pointer', gap: '5px' }}
          onClick={() => {
            navigate(`/help/howtoplay?tab=${pageState.tab}`)
          }}
        >
          <Img
            src={require('assets/icons/tip.png')}
            width="14px"
            height="auto"
          />
          <Text
            style={{
              wordBreak: 'keep-all'
            }}
            color="active"
            fontSize="12px"
          >
            {t('玩法介绍')}
          </Text>
        </CenterFlex>
        <CenterFlex style={{ cursor: 'pointer' }}>
          <VoiceIcon fontSize="20px" />
        </CenterFlex>
      </StartFlex>
    </BetweenFlex>
  )
}
