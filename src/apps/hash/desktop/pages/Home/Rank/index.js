import React, { useState } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { BetweenFlex, StartFlex } from 'components/El'
import RankTab from './RankTab'
import ProfitReal from './ProfitReal'
import RealTimePrizeExplosion from './RealTimePrizeExplosion'
import ProfitTemplate from './ProfitTemplate'

const TitleCom = styled(StartFlex)`
  padding-left: 8px;
  border-left: 3px solid #4080ff;
  width: auto;
  height: 18px;
  line-height: 18px;
  color: #575e71;
  font-weight: 600;
  font-size: 18px;
`
const Title = ({ title = '' }) => {
  return <TitleCom>{title}</TitleCom>
}

const tabData = [
  {
    label: '彩票实时盈利',
    value: 'real_time',
    Component:ProfitReal
  },
  {
    label: '实时爆奖',
    value: 'real_time_prize_explosion',
    Component:RealTimePrizeExplosion
  },
  {
    label: 'V6盈利榜',
    value: 'profit_list',
    Component:ProfitTemplate
  }
]

const Rank = () => {
  const { t } = useTranslation()
  const [tab, setTab] = useState(tabData[0])
  const Com = tab.Component
  return (
    <StartFlex height="auto" flexDirection="column" alignItems="flex-start">
      <BetweenFlex height="48px">
        <Title title={t('排行榜')} />
      </BetweenFlex>
      <StartFlex
        flexDirection="column"
        boxShadow="0 0 12px 0 #cfdff0"
        height="auto"
        borderRadius="8px"
        bg='#fff'
        style={{ overflow: 'hidden' }}
      >
        <RankTab
          tabData={tabData}
          tab={tab}
          handleChange={o => {
            setTab(o)
          }}
        />
        <Com />
      </StartFlex>
    </StartFlex>
  )
}
export default Rank
