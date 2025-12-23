import React from 'react'
import { useTranslation } from 'react-i18next'
import { navigate, useLocation } from '@reach/router'
import { setSearchParams } from 'utils'
import { CenterFlex, BetweenFlex } from 'components/El'
import { parse } from 'query-string'
import TransferBetRecord from './TransferBetRecord'
import WebBetRecord from './WebBetRecord'
import TeamWebBetRecord from './TeamWebBetRecord'
import TeamTransferBetRecord from './TeamTransferBetRecord'

const tabData = [
  { label: '页面投注', value: 'web' },
  { label: '转账投注', value: 'transfer' }
]

const BetTypeTab = ({ betType = 'web' }) => {
  const { t } = useTranslation()
  return (
    <CenterFlex
      height="auto"
      bg="#fff"
      padding="5px 10px"
      style={{
        position: 'fixed',
        top: '64px',
        left: '50%',
        zIndex: 2,
        transform: 'translateX(-50%)'
      }}
    >
      <BetweenFlex height="28px" bg="#f6f9fe" borderRadius="6px">
        {tabData.map((s, i) => {
          const active = betType === s.value
          return (
            <CenterFlex
              key={i}
              bg={active ? 'active' : 'transparent'}
              color={active ? '#fff' : '#575e71'}
              fontSize="12px"
              borderRadius="6px"
              onClick={() => {
                navigate(
                  `/user/betRecord?${setSearchParams('betType', s.value)}`,
                  { replace: true }
                )
              }}
            >
              {t(s?.label)}
            </CenterFlex>
          )
        })}
      </BetweenFlex>
    </CenterFlex>
  )
}

const maps = {
  user_transfer: TransferBetRecord,
  user_web: WebBetRecord,
  team_transfer: TeamTransferBetRecord,
  team_web: TeamWebBetRecord
}

export default ({ QueryTargetTab = null }) => {
  const location = useLocation()
  const { queryTarget = 'user', betType = 'web' } = parse(location.search)
  const Component = maps[`${queryTarget}_${betType}`]
  return (
    <>
      <CenterFlex height="10px" />
      <BetTypeTab betType={betType} />
      <Component gameItem={{}} QueryTargetTab={QueryTargetTab} />
    </>
  )
}
