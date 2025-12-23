import React, { useEffect, useMemo, useState } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { AroundFlex, CenterFlex, Grid, Text } from 'components/El'
import useSoundEffects from 'hooks/useSoundEffects'
import { darkenColor } from 'utils'
import Icon from 'components/IconFont2'
import { animation } from 'utils/animation'
import { FlyingChips } from './FlyingChips'
// 堆叠筹码容器 - 横向堆叠在文字左侧
const ChipStack = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  pointer-events: none;
  height: 32px;
`

const StackedChip = styled.div`
  width: 28px;
  height: 28px;
  margin-left: -22px;
  background: url(${props => props.chipImage}) no-repeat center;
  background-size: 100%;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  &:first-child {
    margin-left: 0;
  }
`
const ChipValue = styled(Text)`
  font-size: 10px;
  font-weight: 700;
  text-shadow: 0 0 3px rgba(0, 0, 0, 0.6);
`
const BetGrid = styled(Grid)`
  gap: 12px;

  /* H5 默认：两列 */
  grid-template-columns: repeat(2, 1fr);

  @media (min-width: 768px) {
    /* PC：四列 */
    grid-template-columns: repeat(${proos => proos.column}, 1fr);
  }
  -ms-overflow-style: none; /* IE、Edge */
  scrollbar-width: none; /* Firefox */

  &::-webkit-scrollbar {
    display: none; /* Chrome、Safari */
  }
`
// 格式化筹码值
const formatChipValue = value => {
  if (value >= 1000) {
    return value / 1000 + 'k'
  }
  return value
}

// 颜色反转函数：绿色 -> 红色，红色 -> 绿色
const getInverseColor = color => {
  if (color === '#24b3a2' || color === 'rgba(36, 179, 162, 0.08)') {
    return '#ff3636' // 绿色背景 -> 红色文字
  }
  if (color === '#ff3636' || color === 'rgba(255, 232, 232, 0.4)') {
    return '#24b3a2' // 红色背景 -> 绿色文字
  }
  return color
}

// 单个下注区域组件
const BetPanelItem = ({
  i,
  s,
  active,
  playSound,
  setSelectedBetArea,
  betAreaRefs,
  mockData,
  chips = [],
  amountList,
  userBetAmount = 0
}) => {
  const { t } = useTranslation()
  const { users: _users, amount: _amount } = mockData
  const [amount, setAmount] = useState(_amount)

  useEffect(() => {
    // 金额动画
    animation({
      duration: 1000,
      from: amount,
      to: mockData.amount,
      onProgress: val => {
        setAmount(Math.max(0, Math.floor(val)))
      }
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mockData.users, mockData.amount])

  return (
    <CenterFlex
      padding="10px"
      key={i}
      flexDirection="column"
      borderRadius="8px"
      bg={active ? `${s.bg}` : `#F6F9FE`}
      onClick={() => {
        playSound('click')
        setSelectedBetArea(s)
      }}
      style={{
        position: 'relative',
        cursor: 'pointer',
        gap: '10px'
      }}
      ref={el => (betAreaRefs.current[s.name] = el)}
    >
      {/* 用户下注金额 - 左上角显示 */}
      {userBetAmount > 0 && (
        <CenterFlex
          width="auto"
          height="auto"
          padding="2px 8px"
          borderRadius="4px"
          bg={active ? 'rgba(255, 255, 255, 0.3)' : 'rgba(36, 179, 162, 0.15)'}
          style={{
            position: 'absolute',
            top: '4px',
            left: '4px'
          }}
        >
          <Text
            fontSize="12px"
            fontWeight="600"
            color={active ? '#fff' : s.color}
          >
            {userBetAmount}
          </Text>
        </CenterFlex>
      )}
      {/* 堆叠的筹码 - 绝对定位在文字左侧 */}
      {chips.length > 0 && (
        <ChipStack
          style={{
            position: 'absolute',
            left: '6px',
            top: '40%',
            transform: 'translateY(-50%)'
          }}
        >
          {chips.slice(0, 4).map((chip, idx) => (
            <StackedChip key={idx} chipImage={chip.image}>
              <ChipValue color="active">
                {formatChipValue(chip.value)}
              </ChipValue>
            </StackedChip>
          ))}
        </ChipStack>
      )}
      {/* 统计标签 - 右上角显示连续次数 */}
      {mockData?.continuos >= 3 && (
        <CenterFlex
          width="auto"
          height="auto"
          style={{
            position: 'absolute',
            top: '4px',
            right: '4px',
            gap: '2px'
          }}
        >
          <Text fontSize="12px" color="#575E71" fontWeight="400">
            连
          </Text>
          <Text fontSize="20px" fontWeight="600" color={getInverseColor(s.bg)}>
            {mockData?.continuos}
          </Text>
          <Text fontSize="12px" color="#575E71" fontWeight="400">
            期
          </Text>
        </CenterFlex>
      )}

      <CenterFlex
        width="auto"
        height="auto"
        color={active ? '#fff' : s.color}
        fontSize="24px"
        fontWeight="600"
      >
        {t(s.name)}
      </CenterFlex>
      {/* 当前人数和金额 */}
      <AroundFlex
        width="auto"
        height="auto"
        style={{
          gap: '5px'
        }}
      >
        <CenterFlex
          padding="4px 8px"
          borderRadius="8px"
          bg={active ? darkenColor(s.bg) : '#fff'}
          style={{
            gap: '4px'
          }}
        >
          <Icon
            className="icon-tzrs"
            style={{
              fontSize: '12px',
              color: active ? '#fff' : '#909FBB'
            }}
          />
          <Text fontSize="12px" color={active ? '#fff' : '#909FBB'}>
            {_users}
          </Text>
        </CenterFlex>
        <CenterFlex
          padding="4px 8px"
          borderRadius="8px"
          bg={active ? darkenColor(s.bg) : '#fff'}
          style={{
            gap: '4px'
          }}
        >
          <Icon
            className="icon-tze"
            style={{
              fontSize: '12px',
              color: active ? '#fff' : '#909FBB'
            }}
          />
          <Text fontSize="12px" color={active ? '#fff' : '#909FBB'}>
            {amount}
          </Text>
        </CenterFlex>
      </AroundFlex>
    </CenterFlex>
  )
}
/**
 * @param {Object} props
 * @param {Object} props.pageState - 页面状态数据
 * @param {Object} props.manualBetState - 手动投注状态
 * @param {Array} props.selectedChildTypes - 选中的子类型
 * @param {Object} props.chipAnimation - 筹码动画状态
 * @param {Array} props.amountList - 金额列表
 * @param {Object} props.lotteryBlockData - 走势图数据
 */
export const BetPool = ({
  pageState,
  manualBetState,
  selectedChildTypes,
  chipAnimation,
  amountList,
  lotteryBlockData,
  fusionGameData = {}
}) => {
  const { playSound } = useSoundEffects()

  const {
    betAreaRefs,
    chipPool,
    chipDOMRefs,
    stackedChips,
    betList,
    betData,
    addUserBet,
    selectedBetArea,
    setSelectedBetArea
  } = fusionGameData

  // 从 manualBetState 中获取用户下注数据
  const { params = {} } = manualBetState || {}
  const { bets = [] } = params

  return useMemo(() => {
    return (
      <BetGrid
        column={betList.length}
        flexWrap="wrap"
        flexDirection="row"
        style={{
          gap: '10px',
          position: 'relative',
          overflow: 'visible'
        }}
      >
        {betList.map((s, i) => {
          const active = s.name === selectedBetArea?.name
          const chips = stackedChips[s.name] || []
          const mockData = betData[s.name] || {
            users: 0,
            amount: 0,
            continuos: 0
          }
          // 获取当前下注区域的用户下注金额
          const userBet = bets.find(
            b => b.bet_content === s.name && b.game_id === s.game_id
          )
          const userBetAmount = userBet?.bet_amount || 0

          return (
            <BetPanelItem
              key={i}
              active={active}
              chips={chips}
              mockData={mockData}
              s={s}
              i={i}
              betAreaRefs={betAreaRefs}
              playSound={playSound}
              selectedBetArea={selectedBetArea}
              setSelectedBetArea={setSelectedBetArea}
              addUserBet={addUserBet}
              amountList={amountList}
              userBetAmount={userBetAmount}
            />
          )
        })}
        {/* 飞行筹码池组件（对象池模式，absolute 定位在 BetGrid 内） */}
        <FlyingChips
          chipPool={chipPool}
          chipDOMRefs={chipDOMRefs}
          amountList={amountList}
        />
      </BetGrid>
    )
  }, [
    addUserBet,
    amountList,
    betAreaRefs,
    betData,
    betList,
    chipDOMRefs,
    chipPool,
    playSound,
    selectedBetArea,
    setSelectedBetArea,
    stackedChips,
    bets
  ])
}

export default BetPool
