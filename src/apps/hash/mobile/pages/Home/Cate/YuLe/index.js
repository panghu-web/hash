import React, { useState } from 'react'
import { Flex, StartFlex, CenterFlex, BetweenFlex } from 'components/El'
import Empty from 'components/Empty'
import Slot from './Slot'
import Live from './Live'

const tabData = [
  {
    label: 'PG电子',
    value: 'Slot'
  },
  {
    label: 'PA真人',
    value: 'Live'
  }
]

export const Tab = ({ tab, setTab, right = null }) => {
  return (
    <BetweenFlex height="42px" borderBottom="1px solid  #e7ebf9">
      <StartFlex width="auto">
        {tabData.map((s, i) => {
          const active = s.value === tab
          return (
            <CenterFlex
              key={i}
              width="60px"
              height="30px"
              mr="10px"
              fontSize="12px"
              color={active ? '#fff' : '#5180f6'}
              bg={active ? 'active' : 'transparent'}
              borderRadius="15px"
              fontWeight="bold"
              style={{
                cursor: 'pointer'
              }}
              onClick={() => {
                setTab(s.value)
              }}
            >
              {s.label}
            </CenterFlex>
          )
        })}
      </StartFlex>
      <StartFlex width="auto">{right}</StartFlex>
    </BetweenFlex>
  )
}

const MAP = {
  Slot,
  Live
}

export default () => {
  const [tab, setTab] = useState('Slot')
  const Component = MAP[tab] || Empty
  if (!Component) return <div>加载中...</div>
  return (
    <Flex
      height="auto"
      flexDirection="column"
      padding="0 10px"
      mt="10px"
      boxShadow="0 0 12px 0 #cfdff0"
      bg="#fff"
      borderRadius="8px"
    >
      <Component tab={tab} setTab={setTab} />
    </Flex>
  )
}
