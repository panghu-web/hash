import React, { useState, useContext, useMemo, useEffect } from 'react'
import styled from 'styled-components'
import { useDispatch, useSelector } from 'react-redux'
import * as queryString from 'query-string'
import { setShowModal } from 'slices/ui'
import { CenterFlex, Text, Img } from 'components/El'
import Header from '../../../components/desktop/Header'
import Transfer from './Transfer'
import TransferFusion from './TransferFusion'
import Web from './Web'
import WebFusion from './WebFusion'
import WsContext from 'helpers/WsContext'
import Loading from 'components/Loading'
import GameSwitch from '../components/GameSwitch'
import useStartBehavior from 'hooks/useStartBehavior'

const IMAGES = {
  zztz: require('assets/icons/zztz.png'),
  zztzActive: require('assets/icons/zztzActive.png'),
  ymtz: require('assets/icons/ymtz.png'),
  ymtzActive: require('assets/icons/ymtzActive.png')
}

const Layout = styled.div`
  position: relative;
  width: 100%;
  min-width: 1200px;
  min-height: 100vh;
  box-sizing: border-box;
  background-color: #f6f9fe;
  padding-top: 90px;
  padding-bottom: 20px;
`
const BetTypeTab = ({ betTypeTabList, betTypeTab, setBetTypeTab }) => {
  const { isAuthenticated, address } = useSelector(state => state.user)
  const dispatch = useDispatch()
  const { searchAddressState } = useContext(WsContext)
  const { handleSelect } = searchAddressState
  return (
    <CenterFlex
      bg="#e7ebf9"
      height="auto"
      style={{
        cursor: 'pointer'
      }}
      borderRadius="8px"
    >
      {betTypeTabList.map((s, i) => {
        const active = s.type === betTypeTab.type
        return (
          <CenterFlex
            key={i}
            height="35px"
            bg={active ? 'active' : '#e7ebf9'}
            width="50%"
            borderRadius="8px"
            onClick={() => {
              if ('web' === s.type && !isAuthenticated) {
                dispatch(
                  setShowModal({
                    type: 'LoginTip'
                  })
                )
              } else {
                handleSelect(address)
                setBetTypeTab(s)
              }
            }}
          >
            <Img
              src={IMAGES[`${s.icon}${active ? 'Active' : ''}`]}
              width={'14px'}
              height="auto"
            />
            <Text ml="6px" color={active ? 'white' : '#333'}>
              {s.label}
            </Text>
          </CenterFlex>
        )
      })}
    </CenterFlex>
  )
}

const betTypeTabList = [
  {
    type: 'transfer',
    icon: 'zztz',
    label: '转账投注'
  },
  {
    type: 'web',
    icon: 'ymtz',
    label: '页面投注'
  }
]

// 根据投注类型和游戏数据动态选择组件
const getComponent = (betType, gameData) => {
  const isFusion =
    Array.isArray(gameData?.children) && gameData.children.length > 0

  if (betType === 'transfer') {
    return isFusion ? TransferFusion : Transfer
  }

  if (betType === 'web') {
    return isFusion ? WebFusion : Web
  }

  return Transfer // 默认
}

const HashGame = () => {
  const [tab, setTab] = useState(queryString.parse(window.location.search).tab)
  const { hashGameMap = {}, user_bet_disabled } = useSelector(
    state => state.hash
  )
  const data = useMemo(() => hashGameMap[tab], [hashGameMap, tab])

  const { isAuthenticated } = useSelector(state => state.user)
  const [betTypeTab, setBetTypeTab] = useState(
    betTypeTabList[isAuthenticated ? 1 : 0]
  )
  const { startLogin } = useStartBehavior()
  useEffect(() => {
    if (user_bet_disabled) {
      isAuthenticated ? setBetTypeTab(betTypeTabList[1]) : startLogin()
    }
  }, [user_bet_disabled, isAuthenticated, startLogin])

  // 根据投注类型和游戏数据动态选择组件
  const Components = useMemo(() => {
    return getComponent(betTypeTab?.type, data)
  }, [betTypeTab.type, data])

  if (!data)
    return (
      <CenterFlex>
        <Loading color="#4080ff" />
      </CenterFlex>
    )
  return (
    <Layout>
      <Header />
      <div
        style={{
          height: 'auto',
          width: '1200px',
          margin: '0 auto'
        }}
      >
        <GameSwitch setGameTab={setTab} data={data} />
        <Components
          data={data}
          setTab={setTab}
          modelType={betTypeTab?.type}
          BetTypeTab={
            Boolean(user_bet_disabled) ? null : (
              <BetTypeTab
                betTypeTab={betTypeTab}
                setBetTypeTab={setBetTypeTab}
                betTypeTabList={betTypeTabList}
              />
            )
          }
        />
      </div>
    </Layout>
  )
}

export default HashGame
