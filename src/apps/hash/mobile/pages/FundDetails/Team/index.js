import React, { useEffect, useState } from 'react'
import { CenterFlex, StartFlex, BetweenFlex } from 'components/El'
import { useTranslation } from 'react-i18next'
import { useLocation } from '@reach/router'
import { parse } from 'query-string'
import Transfer from './TeamDetails'
import Balance from './TeamView'
import EntertainmentDetails from './EntertainmentDetails'
import FundingDetails from './FundingDetails'
import HashDetails from './HashDetails'
const tabData = {
  funding: { label: '资金', value: 'funding' },
  hash: { label: '哈希', value: 'hash' },

  lottery: { label: '彩票', value: 'lottery' },
  entertainment: { label: '娱乐', value: 'entertainment' },
  balance: { label: '团队', value: 'balance' }
}
const map = {
  funding: FundingDetails,
  hash: HashDetails,
  balance: Balance,
  lottery: Transfer,
  entertainment: EntertainmentDetails
}

const Tab = ({ tab, setTab }) => {
  const { t } = useTranslation()
  return (
    <StartFlex
      flexDirection="column"
      bg="#fff"
      height="auto"
      padding="5px 0 0"
      maxWidth="500px"
      style={{ position: 'fixed', top: '72px', zIndex: 1 }}
    >
      <BetweenFlex height="auto" padding="0 10px 5px">
        <BetweenFlex
          borderRadius="6px"
          bg="#f6f9fe"
          style={{ overflow: 'hidden' }}
        >
          {Object.keys(tabData).map((s, i) => {
            const active = s === tab
            return (
              <CenterFlex
                key={i}
                width="50%"
                height="28px"
                bg={active ? 'active' : 'transparent'}
                color={active ? 'white' : '#575e71'}
                fontSize="12px"
                onClick={() => {
                  setTab(s)
                }}
              >
                {t(tabData[s]?.label)}
              </CenterFlex>
            )
          })}
        </BetweenFlex>
      </BetweenFlex>
    </StartFlex>
  )
}

export default () => {
  const location = useLocation()
  const { subTab = 'funding' } = parse(location.search)
  const [tab, setTab] = useState(tabData[subTab]?.value || 'transfer')
  const Com = map[tab]
  useEffect(() => {
    return () => {
      window.sessionStorage.setItem('hierarchy', JSON.stringify([]))
    }
  }, [])

  return (
    <StartFlex flexDirection="column" padding="10px" height="auto">
      <Tab tab={tab} setTab={setTab} />
      <Com />
    </StartFlex>
  )
}
