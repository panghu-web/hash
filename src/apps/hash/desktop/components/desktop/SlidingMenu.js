import React from 'react'
import styled from 'styled-components'
import { AroundFlex, CenterFlex, Img, Text } from 'components/El'
import useBlockLottery from 'hooks/useBlockLottery'
import BlockLotteryTpl from '../../pages/Home/Cate/components/BlockLotteryTpl'
import useEnterGame from 'hooks/useEnterGame'
import { useSelector } from 'react-redux'
import MaintainCover from 'components/MaintainCover'
import { navigate } from '@reach/router'
import SidebarTab from '../../pages/BetPage/components/SidebarTab'

const View = styled(CenterFlex)``
const SlidingMenuView = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100vw;
  min-width: 1200px;
  height: auto;
  min-height: 90px;
  box-sizing: border-box;
  background-color: #fff;
  transition: transform 0.5s ease, opacity 0.8s ease;
  z-index: -1;
  padding-top: 90px;
  overflow: visible;
  box-shadow: 0 13px 20px 0 #c7d4e9;
  ${p =>
    p.show
      ? `
        transform: translateY(0);
        opacity: 1;
    `
      : `
        transform: translateY(-100%);
        opacity: 0;
    `}
`

const Caipiao = ({ setHover }) => {
  const blockLotteryState = useBlockLottery()
  const { allGroupData } = blockLotteryState
  return (
    <>
      <SidebarTab
        style={{
          position: 'absolute',
          left: '50%',
          top: '35vh',
          transform: 'translate(600px,-50%)',
          zIndex: 9
        }}
      />
      <View
        style={{
          maxHeight: '70vh',
          overflow: 'auto',
          alignItems: 'flex-start',
          position: 'relative'
        }}
      >
        <CenterFlex flexDirection="column" width="1200px">
          <BlockLotteryTpl
            groupData={allGroupData}
            itemHeight="32px"
            handleClick={setHover}
          />
        </CenterFlex>
      </View>
    </>
  )
}

const Yule = ({ setHover }) => {
  const {
    AGIN,
    DBSport,
    thirdGameHallMaintainsMap,
    gamingGamesMap
    // DTSGamesMap
  } = useSelector(state => state.games)
  const { enterGame } = useEnterGame()
  const AGIN_maintain = thirdGameHallMaintainsMap[AGIN?.platform]
  const DBSport_maintain = thirdGameHallMaintainsMap[DBSport?.platform]
  const PG_maintain = thirdGameHallMaintainsMap['PG']
  const TTMN = gamingGamesMap['T台美女']
  const TTMN_maintain = thirdGameHallMaintainsMap[TTMN?.platform]
  // const Multiplayer = DTSGamesMap['大逃杀']
  // const Multiplayer_maintain = thirdGameHallMaintainsMap[Multiplayer?.platform]
  return (
    <View flexDirection="column">
      <CenterFlex width="1200px">
        <AroundFlex
          flexDirection="column"
          margin="0 40px"
          width="205px"
          height="260px"
          style={{
            cursor: 'pointer',
            position: 'relative'
          }}
          onClick={() => {
            navigate('/?cate_tab=YuLe&yule_cate_tab=slot')
            setHover(false)
          }}
        >
          <CenterFlex height="20px">
            <Img
              src={require('assets/pc/slidingMenu/PG_platform.png')}
              width="auto"
              height="20px"
            />
            <Text color="#575e71" fontSize="18px" fontWeight="600px" ml="4px">
              PG电子
            </Text>
          </CenterFlex>
          <Img
            src={require('assets/pc/slidingMenu/PG.png')}
            width="auto"
            height="130px"
          />
          <CenterFlex
            width="92px"
            height="34px"
            borderRadius="8px"
            border="1px solid  #e7ebf9"
            bg="#f6f9fe"
            color="#575E71"
            fontSize="12px"
            padding="0 10px"
          >
            进入游戏
          </CenterFlex>
          {Boolean(PG_maintain) && (
            <MaintainCover
              gameGame="PG电子"
              maintain_start={PG_maintain?.maintain_start}
              maintain_end={PG_maintain?.maintain_end}
            />
          )}
        </AroundFlex>
        {/* {Boolean(Multiplayer) && (
          <AroundFlex
            flexDirection="column"
            margin="0 40px"
            width="205px"
            height="260px"
            style={{
              cursor: 'pointer',
              position: 'relative'
            }}
            onClick={() => {
              enterGame(Multiplayer)
              setHover(false)
            }}
          >
            <CenterFlex height="20px">
              <Img
                src={require('assets/pc/slidingMenu/multiplayer_platform.png')}
                width="auto"
                height="20px"
              />
              <Text color="#575e71" fontSize="18px" fontWeight="600px" ml="4px">
                多人游戏
              </Text>
            </CenterFlex>
            <Img
              src={require('assets/pc/slidingMenu/multiplayer.png')}
              width="auto"
              height="130px"
            />
            <CenterFlex
              width="92px"
              height="34px"
              borderRadius="8px"
              border="1px solid  #e7ebf9"
              bg="#f6f9fe"
              color="#575E71"
              fontSize="12px"
              padding="0 10px"
            >
              进入游戏
            </CenterFlex>
            {Boolean(Multiplayer_maintain) && (
              <MaintainCover
                gameGame="多人游戏"
                maintain_start={Multiplayer_maintain?.maintain_start}
                maintain_end={Multiplayer_maintain?.maintain_end}
              />
            )}
          </AroundFlex>
        )} */}
        {Boolean(TTMN) && (
          <AroundFlex
            flexDirection="column"
            margin="0 40px"
            width="205px"
            height="260px"
            style={{
              cursor: 'pointer',
              position: 'relative'
            }}
            onClick={() => {
              enterGame(TTMN)
              setHover(false)
            }}
          >
            <CenterFlex height="20px">
              <Img
                src={require('assets/pc/slidingMenu/DB_platform.png')}
                width="auto"
                height="20px"
              />
              <Text color="#575e71" fontSize="18px" fontWeight="600px" ml="4px">
                DB游戏
              </Text>
            </CenterFlex>
            <Img
              src={require('assets/pc/slidingMenu/DB.png')}
              width="auto"
              height="130px"
            />
            <CenterFlex
              width="92px"
              height="34px"
              borderRadius="8px"
              border="1px solid  #e7ebf9"
              bg="#f6f9fe"
              color="#575E71"
              fontSize="12px"
              padding="0 10px"
            >
              进入游戏
            </CenterFlex>
            {Boolean(TTMN_maintain) && (
              <MaintainCover
                gameGame="DB游戏"
                maintain_start={TTMN_maintain?.maintain_start}
                maintain_end={TTMN_maintain?.maintain_end}
              />
            )}
          </AroundFlex>
        )}
        {Boolean(AGIN) && (
          <AroundFlex
            flexDirection="column"
            margin="0 40px"
            width="205px"
            height="260px"
            style={{
              cursor: 'pointer',
              position: 'relative'
            }}
            onClick={() => {
              enterGame(AGIN)
              setHover(false)
            }}
          >
            <CenterFlex height="20px">
              <Img
                src={require('assets/pc/slidingMenu/AGIN_platform.png')}
                width="auto"
                height="20px"
              />
              <Text color="#575e71" fontSize="18px" fontWeight="600px" ml="4px">
                PA真人
              </Text>
            </CenterFlex>
            <Img
              src={require('assets/pc/slidingMenu/AGIN.png')}
              width="auto"
              height="130px"
            />
            <CenterFlex
              width="92px"
              height="34px"
              borderRadius="8px"
              border="1px solid  #e7ebf9"
              bg="#f6f9fe"
              color="#575E71"
              fontSize="12px"
              padding="0 10px"
            >
              进入游戏
            </CenterFlex>
            {Boolean(AGIN_maintain) && (
              <MaintainCover
                gameGame="AG真人"
                maintain_start={AGIN_maintain?.maintain_start}
                maintain_end={AGIN_maintain?.maintain_end}
              />
            )}
          </AroundFlex>
        )}
        {Boolean(DBSport) && (
          <AroundFlex
            flexDirection="column"
            margin="0 40px"
            width="205px"
            height="260px"
            style={{
              cursor: 'pointer',
              position: 'relative'
            }}
            onClick={() => {
              enterGame(DBSport)
              setHover(false)
            }}
          >
            <CenterFlex height="20px">
              <Img
                src={require('assets/pc/slidingMenu/DBSport_platform.png')}
                width="auto"
                height="20px"
              />
              <Text color="#575e71" fontSize="18px" fontWeight="600px" ml="4px">
                熊猫体育
              </Text>
            </CenterFlex>
            <Img
              src={require('assets/pc/slidingMenu/DBSport.png')}
              width="auto"
              height="130px"
            />
            <CenterFlex
              width="92px"
              height="34px"
              borderRadius="8px"
              border="1px solid  #e7ebf9"
              bg="#f6f9fe"
              color="#575E71"
              fontSize="12px"
              padding="0 10px"
            >
              进入游戏
            </CenterFlex>
            {Boolean(DBSport_maintain) && (
              <MaintainCover
                gameGame="熊猫体育"
                maintain_start={DBSport_maintain?.maintain_start}
                maintain_end={DBSport_maintain?.maintain_end}
              />
            )}
          </AroundFlex>
        )}
      </CenterFlex>
    </View>
  )
}

const MAPS = {
  caipiao: Caipiao,
  yule: Yule
}

export default ({ show, slidingMenuContent, setHover }) => {
  const Component = MAPS[slidingMenuContent]
  return (
    <SlidingMenuView
      show={show}
      onClick={e => {
        e.stopPropagation()
        e.preventDefault()
      }}
    >
      {Component ? <Component setHover={setHover} /> : slidingMenuContent}
    </SlidingMenuView>
  )
}
