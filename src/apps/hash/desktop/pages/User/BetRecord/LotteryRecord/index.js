import React from 'react'
import { useTranslation } from 'react-i18next'
import { CenterFlex, BetweenFlex } from 'components/El'
import { navigate, useLocation } from '@reach/router'
import { parse } from 'query-string'
import { setSearchParams } from 'utils'
import BetRecord from './BetRecord'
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
    <BetweenFlex height="auto" bg="#f6f9fe" borderRadius="6px">
      {tabData.map((s, i) => {
        const active = pageTab === s.value
        return (
          <CenterFlex
            key={i}
            height="30px"
            bg={active ? 'active' : 'transparent'}
            color={active ? '#fff' : '#575e71'}
            fontSize="12px"
            borderRadius="6px"
            style={{ cursor: 'pointer' }}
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
  )
}

const maps = {
  /** 个人彩票投注记录 */
  user_lotts: BetRecord,
  /** 个人追号投注记录 */
  user_chase: NumberTrackingRecord,
  /** 团队彩票投注记录 */
  team_lotts: TeamBetRecord,
  /** 团队追号投注记录 */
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
      <Component QueryTargetTab={QueryTargetTab} />
    </>
  )
}
