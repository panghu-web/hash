import React, { useMemo } from 'react'
import { CenterFlex, Text } from 'components/El'
import { useTranslation } from 'react-i18next'
import styled, { keyframes } from 'styled-components'
import Countup from 'components/Countup'
import { CURRENCY_UNIT } from 'enum'
import { gameResultblockhash } from 'utils'
import LastBlockHighlight from './LastBlockHighlight'

const LotteryDrawShow = keyframes`
    0% {
      top: -100%;
      opacity: 1;
    }
    15% {
      top: 0;
      opacity: 1;
    }
    90% {
      top: 0;
      opacity: 1;
    }
    100% {
      top: 0;
      opacity: 0;
    }
`

const LotteryDrawItemView = styled(CenterFlex)`
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  opacity: 0;
  animation: ${LotteryDrawShow} 1.4s linear;
`
const LotteryDrawNum = ({ id }) => {
  return (
    <Text id={id} fontSize="28px" style={{ fontFamily: 'numberFont' }}></Text>
  )
}

const LotteryDrawItem = ({ setLotteryDrawList, item = {} }) => {
  const { t } = useTranslation()
  const { block_hash, net_amount, currency, trend, game_name } = item
  const amount = useMemo(() => Number(net_amount), [net_amount])
  const resultText = useMemo(
    () => (amount > 0 ? '您赢了' : amount < 0 ? '您输了' : '和局'),
    [amount]
  )
  const resultTextColor = useMemo(
    () => (amount > 0 ? '#24b3a2' : amount < 0 ? '#ff3636' : '#4080ff'),
    [amount]
  )
  return (
    <LotteryDrawItemView
      flexDirection="column"
      onAnimationEnd={() => {
        setLotteryDrawList(old => old.filter((s, i) => i !== 0))
      }}
    >
      <CenterFlex height="auto">
        <Text color="#575e71" fontSize="28px">
          {t(resultText)}
        </Text>
        <Text color={resultTextColor} fontSize="28px">
          {amount > 0 ? '+' : amount < 0 ? '-' : ''}
          <Countup
            name={`LotteryDrawNum${block_hash}`}
            start={0}
            end={Math.abs(amount)}
            Component={LotteryDrawNum}
            decimals={2}
            separator={''}
            duration={0.5}
          />
        </Text>
        <Text color={resultTextColor} fontSize="28px">
          &nbsp;{CURRENCY_UNIT[currency]}
        </Text>
      </CenterFlex>
      <Text color="#575e71">
        {t('开奖哈希值')}...
        <LastBlockHighlight
          lastBlock={gameResultblockhash(item)}
          game_name={game_name}
          resultTextColor={resultTextColor}
        />
        <Text color={resultTextColor}>({t(trend)})</Text>
      </Text>
    </LotteryDrawItemView>
  )
}

export default ({ lotteryDrawList = [], setLotteryDrawList = () => {} }) => {
  const Com = useMemo(() => {
    return () => (
      <CenterFlex
        width="100%"
        height="100%"
        style={{
          minHeight: '60px',
          position: 'absolute',
          overflow: 'hidden',
          top: 0,
          left: 0,
          zIndex: 1,
          backdropFilter: ' blur(6px)',
          backgroundImage:
            'linear-gradient(to right, rgba(255, 255, 255, 0), rgba(255, 255, 255, 0.2) 0%, #fff 55%, rgba(255, 255, 255, 0))'
        }}
      >
        <LotteryDrawItem
          item={lotteryDrawList[0]}
          setLotteryDrawList={setLotteryDrawList}
        />
      </CenterFlex>
    )
  }, [lotteryDrawList, setLotteryDrawList])
  if (!lotteryDrawList.length) return null
  return <Com />
}
