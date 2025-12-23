import React, { useState, useRef, useMemo, Fragment } from 'react'
import styled from 'styled-components'
import { Text, Img, CenterFlex, StartFlex, Grid } from 'components/El'
import { useTranslation } from 'react-i18next'
import { useClickAway } from 'ahooks'
import { useSelector } from 'react-redux'
import useEnterGame from 'hooks/useEnterGame'
import { LONG_DRAGON } from 'enum'
import { navigate } from '@reach/router'

const GroupPanelLayout = styled.div`
  box-sizing: border-box;
  display: grid;
  grid-template-rows: ${p => (p.isExpand ? '1fr' : '0fr')};
  grid-auto-rows: max-content;
  transition: 0.2s;
  position: absolute;
  width: 100%;
  max-width: 500px;
  top: 44px;
  left: 0;
  box-shadow: 0 6px 8px 0 #c7d4e9;
`
const Dropdown = styled.div`
  display: flex;
  align-items: center;
  height: auto;
  width: auto;
  box-sizing: border-box;
`
const GroupPanelContent = styled.div`
  overflow: hidden;
`

const GameListItemView = styled(CenterFlex)``

const GameListItem = ({ active, handleClick, alias, name, game_name }) => {
  return (
    <GameListItemView
      height="32px"
      borderRadius="8px"
      border={active ? '1px solid #4080ff' : '1px solid #e7ebf9'}
      bg={active ? 'active' : '#fff'}
      onClick={() => {
        handleClick()
      }}
      onAnimationEnd={() => {
        handleClick()
      }}
      style={{ cursor: 'pointer', position: 'relative' }}
    >
      <Text fontSize="12px" color={active ? '#fff' : '#575e71'}>
        {alias || name || game_name}
      </Text>
    </GameListItemView>
  )
}

const GameList = props => {
  const {
    setTab,
    setVisible,
    isHashGame,
    isHashLottery,
    game_name,
    name,
    alias
  } = props
  const { hashGameMap } = useSelector(state => state.hash)
  const { gamingGamesMap } = useSelector(state => state.games)
  const { lotteryGamesMap } = useSelector(state => state.lottery)
  // 总数据
  const allData = [
    ...Object.values(hashGameMap),
    ...Object.values(gamingGamesMap),
    ...Object.values(lotteryGamesMap),
    LONG_DRAGON
  ]
  // 筛选
  const data = [
    {
      group_type: 'hx_game',
      title: '哈希游戏',
      data: allData.filter(item => item.group_type === 'hx_game')
    },
    {
      group_type: 'qkl_game',
      title: '区块链游戏',
      data: allData.filter(item => item.group_type === 'qkl_game')
    },
    {
      group_type: 'qkl_lott',
      title: '区块链彩票',
      data: allData.filter(item => item.group_type === 'qkl_lott')
    },
    {
      data: [LONG_DRAGON],
    }
  ]
  const { enterGame } = useEnterGame()
  const { t } = useTranslation()
  return (
    <>
      <StartFlex
        flexDirection="column"
        height="auto"
        bg="#fff"
        padding="0 5px"
        style={{
          maxHeight: '65vh',
          overflowY: 'auto',
          gap:'5px'
        }}
      >
        {data.map((item, index) => (
          <Fragment key={index}>
            {item.title ? (
              <StartFlex margin="5px 0" borderLeft={`3px solid #5180f6`}>
                <Text ml="5px" fontSize="14px" color="#575e71">
                  {item.title}
                </Text>
              </StartFlex>
            ) : (
              <StartFlex height="0" borderTop={`1px solid #E7EAF9`}></StartFlex>
            )}
            <Grid gridTemplateColumns={`repeat(3, 1fr)`} gridGap="5px">
              {item?.data?.map((s, i) => {
                const active =
                  game_name === s.game_name ||
                  name === s.name ||
                  alias === s.alias
                return (
                  <GameListItem
                    {...s}
                    key={i}
                    active={active}
                    handleClick={() => {
                      if (s.isLongDragon) return navigate('/longDragon')
                      enterGame(s)
                      setVisible(false)
                      if (s.isApiGame) return
                      if (!setTab) return
                      if (isHashGame === s.isHashGame) setTab(s.game_name)
                      if (isHashLottery === s.isHashLottery) setTab(s.game_name)
                    }}
                  />
                )
              })}
            </Grid>
          </Fragment>
        ))}
      </StartFlex>
      <CenterFlex height="auto" pt="5px" bg="#fff">
        <CenterFlex
          height="30px"
          width="auto"
          onClick={() => {
            setVisible(false)
          }}
        >
          <Text color="active" fontSize="14px">
            {t('收起')}
          </Text>
          <Img
            src={require('assets/icons/fold.svg')}
            width="10px"
            height="auto"
            ml="5px"
          />
        </CenterFlex>
      </CenterFlex>
    </>
  )
}

export default props => {
  const { name, alias, game_name, tag } = props
  const { t } = useTranslation()
  const [visible, setVisible] = useState(false)
  const refGameList = useRef(null)
  const refDropdown = useRef(null)
  useClickAway(() => {
    setVisible(false)
  }, [refGameList, refDropdown])
  const _name = alias || name || game_name
  const nameMemo = useMemo(() => {
    if (tag && ['00区块', '30秒极速开奖'].includes(tag)) {
      return _name?.replace('哈希', '波场')
    } else {
      return _name
    }
  }, [_name, tag])
  return (
    <>
      <Dropdown
        ref={refDropdown}
        onClick={() => {
          setVisible(!visible)
        }}
      >
        <Text fontSize="13px" color="#575e71" fontWeight="600">
          {t(nameMemo)}
        </Text>
        <Img
          src={require('assets/agent/sjx.png')}
          width="10px"
          height="auto"
          ml="5px"
          style={{
            transform: `rotate(${visible ? '180deg' : '0deg'})`
          }}
        />
      </Dropdown>
      <GroupPanelLayout isExpand={visible} ref={refGameList}>
        <GroupPanelContent>
          <GameList {...props} setVisible={setVisible} />
        </GroupPanelContent>
      </GroupPanelLayout>
    </>
  )
}
