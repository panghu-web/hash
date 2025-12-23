import React, { useCallback, useEffect, useRef, useState } from 'react'
import styled from 'styled-components'
import { useSelector } from 'react-redux'
import { CenterFlex, ColumnFlex, Grid, StartFlex, Text } from 'components/El'
import IconFont from 'components/IconFont'
import useEnterGame from 'hooks/useEnterGame'
import { useClickAway } from 'ahooks'
import { navigate } from '@reach/router'
import { LONG_DRAGON } from 'enum'

const GameBlockLayout = styled(StartFlex)`
  padding: 0 10px;
  position: relative;
  height: auto;
  flex-direction: column;
  box-shadow: 0 0 12px 0 #cfdff0;
  background: #fff;
  border-radius: 8px;
`
const GroupPanelLayout = styled.div`
  box-sizing: border-box;
  display: grid;
  grid-template-rows: ${p => (p.isExpand ? '1fr' : '0fr')};
  grid-auto-rows: max-content;
  transition: 0.3s;
  position: absolute;
  width: 100%;
  max-width: 1200px;
  top: 44px;
  left: 0;
  box-shadow: 0 6px 8px 0 #c7d4e9;
  z-index: 1;
  border-radius: 8px;
`
const GroupPanelContent = styled.div`
  overflow: hidden;
  border-radius: 8px;
`

const GameListItemView = styled(CenterFlex)``

const GameListItem = ({ active, handleClick, alias, name, game_name }) => {
  return (
    <GameListItemView
      height="auto"
      border={active ? '1px solid #4080ff' : '1px solid #e7ebf9'}
      borderRadius="8px"
      padding="10px 0"
      bg={active ? 'active' : '#fff'}
      style={{ cursor: 'pointer', position: 'relative' }}
      onClick={() => {
        handleClick()
      }}
      onAnimationEnd={() => {
        handleClick()
      }}
    >
      <Text color={active ? '#fff' : '#575e71'}>
        {alias || name || game_name}
      </Text>
    </GameListItemView>
  )
}

const GameList = props => {
  const {
    data,
    setVisible,
    setGameTab,
    dataList,
    handleChange,
    updateHistorySelectedData
  } = props

  const { enterGame } = useEnterGame()
  return (
    <StartFlex
      flexDirection="column"
      height="auto"
      bg="#fff"
      padding="0 10px 20px"
      style={{
        maxHeight: '50vh',
        overflowY: 'auto'
      }}
    >
      {dataList.map((item, index) => (
        <ColumnFlex
          key={index}
          flexDirection="column"
          alignItems="flex-start"
          margin="0 0 10px"
          style={{
            gap: '10px'
          }}
        >
          {item.title ? (
            <StartFlex margin="5px 0" borderLeft={`3px solid #5180f6`}>
              <Text ml="5px" fontSize="14px" color="#575e71">
                {item.title}
              </Text>
            </StartFlex>
          ) : (
            <StartFlex height="0" borderTop={`2px solid #E7EAF9`}></StartFlex>
          )}
          <Grid gridTemplateColumns={`repeat(7, 1fr)`} gridGap="10px">
            {item?.data?.map((s, i) => {
              const active = data?.game_name === s.game_name
              return (
                <GameListItem
                  {...s}
                  key={i}
                  active={active}
                  handleClick={() => {
                    setVisible(false)
                    if (s.isLongDragon) return navigate('/longDragon')
                    enterGame(s)
                    if (s.isApiGame) return
                    if (!setGameTab) return
                    if (data.isHashGame === s.isHashGame) setGameTab(s.tab)
                    if (data.isHashLottery === s.isHashLottery)
                      setGameTab(s.tab)
                    handleChange && handleChange(s.tab)
                    updateHistorySelectedData &&
                      updateHistorySelectedData(s.game_name)
                  }}
                />
              )
            })}
          </Grid>
        </ColumnFlex>
      ))}
    </StartFlex>
  )
}

export default props => {
  const { setGameTab, data, extraFlag = true, handleChange } = props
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
  const dataList = [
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
      data: [LONG_DRAGON]
    }
  ]
  const [visible, setVisible] = useState(false)
  const refGameList = useRef(null)
  const refDropdown = useRef(null)

  useClickAway(() => {
    setVisible(false)
  }, [refGameList, refDropdown])
  const { enterGame } = useEnterGame()

  // 历史选中游戏
  const [historySelectedData, setHistorySelectedData] = useState(
    JSON.parse(sessionStorage.getItem('historySelectedData')) || []
  )
  const updateHistorySelectedData = useCallback(
    newData => {
      if (historySelectedData.some(item => item === newData)) return
      const updatedData = [
        newData,
        ...historySelectedData.filter(item => item !== newData)
      ]
      if (updatedData.length > 8) {
        updatedData.pop()
      }
      setHistorySelectedData(updatedData)
      sessionStorage.setItem('historySelectedData', JSON.stringify(updatedData))
    },
    [historySelectedData]
  )
  useEffect(() => {
    updateHistorySelectedData(data?.game_name)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.game_name])

  const removeHistorySelectedData = newData => {
    const updatedData = historySelectedData.filter(item => item !== newData)
    setHistorySelectedData(updatedData)
    sessionStorage.setItem('historySelectedData', JSON.stringify(updatedData))
  }

  return (
    <GameBlockLayout style={{ margin: '10px 0' }} ref={refDropdown}>
      <StartFlex height="auto" padding="10px 0" style={{ gap: '20px' }}>
        <CenterFlex
          onClick={() => setVisible(!visible)}
          bg="#edf3fb"
          borderRadius="6px"
          height="30px"
          width="120px"
          style={{ position: 'relative', cursor: 'pointer' }}
        >
          <IconFont
            className="icon-a-Frame11874"
            style={{ fontSize: '20px', marginLeft: '8px' }}
            color={'#575e71'}
          />
          <Text color="#575e71" fontSize="14px">
            游戏选择
          </Text>
        </CenterFlex>
        <StartFlex flex="1" flexWrap="wrap" style={{ gap: '10px' }}>
          {historySelectedData.map((s, i) => {
            const currentData = allData.find(item => item.game_name === s)
            const active = data?.game_name === s && extraFlag
            return (
              <CenterFlex
                bg={active ? 'active' : '#edf3fb'}
                borderRadius="5px"
                height="28px"
                width="120px"
                key={i}
                style={{ position: 'relative', cursor: 'pointer' }}
                onClick={() => {
                  if (currentData.isLongDragon) {
                    navigate('/longDragon')
                    return
                  }
                  enterGame(currentData)
                  if (currentData.isApiGame) return
                  if (!setGameTab) return
                  if (data?.isHashGame === currentData.isHashGame)
                    setGameTab(currentData?.game_name)
                  if (data?.isHashLottery === currentData.isHashLottery)
                    setGameTab(currentData?.game_name)
                  handleChange && handleChange(currentData?.game_name)
                  setVisible(false)
                }}
              >
                {historySelectedData.length > 1 && !active && (
                  <IconFont
                    className="icon-bbbb"
                    color={active ? '#fff' : '#575e71'}
                    style={{
                      position: 'absolute',
                      right: '2px',
                      top: '2px',
                      fontSize: '10px'
                    }}
                    onClick={e => {
                      e.stopPropagation()
                      removeHistorySelectedData(s)
                    }}
                  />
                )}
                <Text color={active ? '#fff' : '#575e71'} fontSize="14px">
                  {currentData?.alias ||
                    currentData?.name ||
                    currentData?.game_name}
                </Text>
              </CenterFlex>
            )
          })}
        </StartFlex>
      </StartFlex>
      <GroupPanelLayout isExpand={visible} ref={refGameList}>
        <GroupPanelContent>
          <GameList
            {...props}
            dataList={dataList}
            setGameTab={setGameTab}
            setVisible={setVisible}
            updateHistorySelectedData={updateHistorySelectedData}
          />
        </GroupPanelContent>
      </GroupPanelLayout>
    </GameBlockLayout>
  )
}
