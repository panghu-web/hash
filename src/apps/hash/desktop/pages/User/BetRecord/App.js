import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { navigate, useLocation } from '@reach/router'
import queryString from 'query-string'
import { setSearchParams } from 'utils'
import { CenterFlex, StartFlex } from 'components/El'
import UserHeader from '../../../components/desktop/UserHeader'
import UserPageLayout from '../../../components/desktop/UserPageLayout'
import LotteryRecord from './LotteryRecord'
import HashRecord from './HashRecord'
import GamingRecord from './GamingRecord'

const TabItem = styled(CenterFlex)`
  position: relative;
  margin: 0 40px;
  cursor: pointer;
  ::before {
    content: '';
    height: 3px;
    width: 100%;
    background-color: ${p =>
      p.active ? p.theme.colors.active : 'transparent'};
    position: absolute;
    bottom: 0;
  }
`
//游戏类型
const gameTypeData = [
  { label: '彩票记录', value: 'lottery' },
  { label: '哈希记录', value: 'hash' },
  { label: '娱乐记录', value: 'gaming' }
]
const GameTypeTab = ({ gameType = 'lottery' }) => {
  const { t } = useTranslation()
  return (
    <CenterFlex height="36px" borderTop="1px solid #e7ebf9">
      {gameTypeData.map((s, i) => {
        const active = gameType === s.value
        return (
          <TabItem
            width="auto"
            fontSize="14px"
            key={i}
            color={active ? 'active' : '#6576a1'}
            style={{ cursor: 'pointer' }}
            active={active}
            onClick={() => {
              navigate(
                `/user/betRecord?${setSearchParams(
                  'gameType',
                  s.value,
                  'game_name'
                )}`,
                { replace: true }
              )
            }}
          >
            {t(s.label)}
          </TabItem>
        )
      })}
    </CenterFlex>
  )
}

const QueryTargetItem = styled(CenterFlex)`
  position: relative;
`
//查询目标
const queryTargetData = [
  { label: '个人', value: 'user' },
  { label: '团队', value: 'team' }
]
const QueryTargetTab = () => {
  const location = useLocation()
  const { queryTarget = 'user' } = queryString.parse(location.search)
  const { t } = useTranslation()
  return (
    <StartFlex
      height="30px"
      width="auto"
      borderRadius="6px"
      bg="#F6F9FE"
      margin="5px 0"
    >
      {queryTargetData.map((s, i) => {
        const active = queryTarget === s.value
        return (
          <QueryTargetItem
            key={i}
            width="82px"
            fontSize="14px"
            color={active ? '#fff' : '#575E71'}
            bg={active ? 'active' : ''}
            style={{ cursor: 'pointer' }}
            active={active}
            borderRadius="6px"
            onClick={() => {
              navigate(
                `/user/betRecord?${setSearchParams('queryTarget', s.value)}`,
                { replace: true }
              )
            }}
          >
            {t(s.label)}
          </QueryTargetItem>
        )
      })}
    </StartFlex>
  )
}

const maps = {
  lottery: LotteryRecord,
  hash: HashRecord,
  gaming: GamingRecord
}

export default () => {
  const location = useLocation()
  const { gameType = 'lottery' } = queryString.parse(location.search)
  const Component = maps[`${gameType}`]
  return (
    <UserPageLayout>
      <UserHeader title="投注记录" />
      <GameTypeTab gameType={gameType} />
      <Component QueryTargetTab={<QueryTargetTab />} />
    </UserPageLayout>
  )
}
