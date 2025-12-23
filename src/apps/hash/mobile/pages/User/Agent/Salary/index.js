import React from 'react'
import { useLocation } from '@reach/router'
import { parse } from 'query-string'
import { CenterFlex } from 'components/El'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { navigate } from '@reach/router'
import Realtime from './Realtime'
import DailySettlement from './DailySettlement'
import LotteryShare from './LotteryShare'

const MAP = {
  Realtime,
  DailySettlement,
  LotteryShare
}

const SubTab = ({ data = [], subTabIndex = '0' }) => {
  const { t } = useTranslation()
  return (
    <CenterFlex
      height="auto"
      bg="white"
      padding="5px 10px"
      style={{ position: 'fixed', top: '84px', zIndex: 1, maxWidth: '500px' }}
    >
      <CenterFlex height="28px" borderRadius="6px" bg="#f2f7ff">
        {data.map((s, i) => {
          const active = Number(subTabIndex) === i
          return (
            <CenterFlex
              fontSize="12px"
              borderRadius="6px"
              key={i}
              color={active ? '#fff' : '#575e71'}
              bg={active ? 'active' : 'transparent'}
              active={active}
              onClick={() => {
                navigate(`/user/promote?tabIndex=Salary&subTabIndex=${i}`)
              }}
            >
              {t(s.label)}
            </CenterFlex>
          )
        })}
      </CenterFlex>
    </CenterFlex>
  )
}

export default () => {
  const location = useLocation()
  const { subTabIndex = '0' } = parse(location.search)
  const { real_rate, cfc_id, rate } = useSelector(state => state.agent)
  const isAgent = real_rate && real_rate > 0

  const tabData = [
    {
      label: isAgent ? '实时工资' : '我的团队',
      value: 'Realtime'
    },
    ...(cfc_id
      ? [
          {
            label: '日结工资',
            value: 'DailySettlement'
          }
        ]
      : []),
    ...(rate?.lott_real_rate >= 0.02
      ? [
          {
            label: '彩票占成',
            value: 'LotteryShare'
          }
        ]
      : [])
  ]

  const Component = MAP[tabData[subTabIndex]?.value]
  return (
    <CenterFlex>
      {isAgent ? <SubTab data={tabData} subTabIndex={subTabIndex} /> : null}
      <Component />
    </CenterFlex>
  )
}
