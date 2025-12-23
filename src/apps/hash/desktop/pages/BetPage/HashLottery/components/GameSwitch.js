import React from 'react'
import { useSelector } from 'react-redux'
import { CenterFlex, StartFlex, Text } from 'components/El'
import { GameBlockLayout } from './GameLayoutCom'
import IconFont from 'components/IconFont'
import useEnterGame from 'hooks/useEnterGame'

export default props => {
  const { setGameTab, data, extraFlag = true, handleChange } = props
  const { lotteryGamesMap } = useSelector(state => state.lottery)
  const { enterGame } = useEnterGame()
  return (
    <GameBlockLayout style={{ margin: '10px 0' }}>
      <StartFlex height="auto" padding="10px 0">
        <CenterFlex bg="#edf3fb" borderRadius="5px" height="28px" width="120px">
          <IconFont
            className="icon-a-Frame11874"
            style={{ fontSize: '18px' }}
          />
          <Text color="#575e71" fontSize="14px">
            游戏选择
          </Text>
        </CenterFlex>
        <StartFlex flex="1" ml="10px">
          {Object.values(lotteryGamesMap).map((s, i) => {
            const active = data.type === s.type && extraFlag
            return (
              <CenterFlex
                bg={active ? 'active' : '#edf3fb'}
                borderRadius="5px"
                height="28px"
                width="120px"
                mr="10px"
                key={i}
                style={{ position: 'relative', cursor: 'pointer' }}
                onClick={() => {
                  setGameTab(s.tab)
                  enterGame(s)
                  handleChange && handleChange(s.tab)
                }}
              >
                {/* <IconFont
                  className="icon-bbbb"
                  color={active ? '#fff' : '#575e71'}
                  style={{
                    position: 'absolute',
                    right: '2px',
                    top: '2px',
                    fontSize: '10px'
                  }}
                /> */}
                <Text color={active ? '#fff' : '#575e71'} fontSize="14px">
                  {s.name}
                </Text>
              </CenterFlex>
            )
          })}
        </StartFlex>
      </StartFlex>
    </GameBlockLayout>
  )
}
