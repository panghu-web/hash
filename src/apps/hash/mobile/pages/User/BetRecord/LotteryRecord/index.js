import React from 'react'
import { useTranslation } from 'react-i18next'
import { navigate, useLocation } from '@reach/router'
import { CenterFlex, BetweenFlex } from 'components/El'
import { parse } from 'query-string'
import BetRecord from './BetRecord'
import { setSearchParams } from 'utils'
import NumberTrackingRecord from './NumberTrackingRecord'
import TeamBetRecord from './TeamBetRecord'
import TeamNumberTrackingRecord from './TeamNumberTrackingRecord'

const tabData = [
  { label: '彩票投注', value: 'lotts' },
  { label: '追号投注', value: 'chase' }
]

const PageTab = ({ pageTab = 'lotts' }) => {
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
          const active = pageTab === s.value
          return (
            <CenterFlex
              key={i}
              bg={active ? 'active' : 'transparent'}
              color={active ? '#fff' : '#575e71'}
              fontSize="12px"
              borderRadius="6px"
              onClick={() => {
                navigate(
                  `/user/betRecord?${setSearchParams('pageTab', s.value)}`,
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
  // 用户投注记录
  user_lotts: BetRecord,
  // 用户追号记录
  user_chase: NumberTrackingRecord,
  // 团队投注记录
  team_lotts: TeamBetRecord,
  // 团队追号记录
  team_chase: TeamNumberTrackingRecord
}

export default ({ QueryTargetTab = null }) => {
  const location = useLocation()
  const { queryTarget = 'user', pageTab = 'lotts' } = parse(location.search)
  const Component = maps[`${queryTarget}_${pageTab}`]
  return (
    <>
      <CenterFlex height="10px" />
      <PageTab pageTab={pageTab} />
      <Component gameItem={{}} QueryTargetTab={QueryTargetTab} />
    </>
  )
}
