import React, { useMemo, useState } from 'react'
import { CenterFlex } from 'components/El'
import { GameBlockLayout } from '../components/GameLayoutCom'
import RecentlyBet from './RecentlyBet'
import RecentlyChase from './RecentlyChase'
import { navigate } from '@reach/router'
 import { useLocation } from '@reach/router'
 
const Null = () => {
  return <CenterFlex>未找到模版</CenterFlex>
}
const MAP = {
  bet: RecentlyBet,
  chase: RecentlyChase
}

export default props => {
  const { publicState = {} } = props
  const { /*setPageTab, */ data = {} } = publicState
  const location = useLocation()
  const tabData = useMemo(()=>[
    {
      label: '近期投注',
      value: 'bet'
    },
    ...(location.pathname === '/longDragon'?[]:[{
      label: '近期追号',
      value: 'chase'
    }])
  ],[location.pathname])
  const [betRecordType, setBetRecordType] = useState(tabData[0])
  const Com = MAP[betRecordType?.value] || Null
  return (
    <GameBlockLayout
      style={{ marginTop: '10px', padding: 0, position: 'relative' }}
    >
      <CenterFlex
        height="40px"
        color="#575e71"
        fontSize="16px"
        borderBottom="solid 1px #e7ebf9"
        borderRadius="6px 6px 0 0"
        bg="#fff"
        style={{
          minHeight: '40px',
          position: 'sticky',
          top: 0
        }}
      >
        {tabData.map((s, i) => {
          const active = betRecordType?.value === s.value
          return (
            <CenterFlex
              key={i}
              width="65px"
              color={active ? 'active' : '#6476a0'}
              fontSize="14px"
              margin="0 20px"
              borderBottom={
                active ? '3px solid #4080ff' : '3px solid transparent'
              }
              style={{
                cursor: 'pointer'
              }}
              onClick={() => {
                setBetRecordType(s)
              }}
            >
              {s.label}
            </CenterFlex>
          )
        })}
        {/* 查看更多 */}
        <CenterFlex
          width="65px"
          color="#4080FF"
          fontSize="14px"
          style={{
            cursor: 'pointer',
            position: 'absolute',
            right: '5px',
            top: 0
          }}
          onClick={() => {
            navigate(
              `/user/betRecord${
                data?.game_name ? `?game_name=${data?.game_name}` : ``
              }`
            )
          }}
        >
          查看更多
        </CenterFlex>
      </CenterFlex>
      <Com {...props} />
    </GameBlockLayout>
  )
}
