import React from 'react'
import { navigate } from '@reach/router'
import { CenterFlex, BetweenFlex } from 'components/El'

export default props => {
  const { publicState } = props
  const { data, pageTab, setPageTab } = publicState
  const pageTabData = [
    { label: '投注', value: 'bet' },
    { label: '开奖', value: 'lottery_draw' },
    {
      label: '注单',
      handleClick: () => {
        navigate(`/user/betRecord?game_name=${data?.game_name}`)
      }
    },
    { label: '走势', value: 'chart' }
  ]

  return (
    <BetweenFlex padding="10px" height="auto" bg="#fff">
      <BetweenFlex height="26px" borderRadius="6px" bg="#edf3fb">
        {pageTabData.map((s, i) => {
          const active = pageTab === s.value
          return (
            <CenterFlex
              key={i}
              width="25%"
              fontSize="12px"
              borderRadius="6px"
              bg={active ? 'active' : 'transparent'}
              color={active ? '#fff' : '#575E71'}
              onClick={() => {
                s.handleClick ? s.handleClick() : setPageTab(s.value)
              }}
            >
              {s.label}
            </CenterFlex>
          )
        })}
      </BetweenFlex>
    </BetweenFlex>
  )
}
