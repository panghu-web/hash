/**
 * 在线人数/彩金数字/奖池数字
 */

import React, { useState } from 'react'
import useInterval from 'hooks/useInterval'
import { online, onslot, onlottery, redpagPartNum } from 'utils'
import AnimatedNumber from 'react-animated-number'

const NumberDisplay = ({ children }) => <div>{children.toLocaleString()}</div>

/**
 * 在线人数
 */
export const OnlineNumber = ({
  formatValue = Math.floor,
  component = NumberDisplay
}) => {
  const [value, setValue] = useState(online())
  useInterval(() => {
    setValue(online())
  }, 6000)
  return (
    <AnimatedNumber
      component={component}
      value={value}
      style={{
        transition: '1.8s ease-out'
      }}
      frameStyle={perc => (perc === 100 ? {} : { backgroundColor: '#ffeb3b' })}
      duration={200}
      formatValue={formatValue}
    />
  )
}
/**
 * 电子游戏总奖池
 */
export const SlotNumber = ({
  component = NumberDisplay,
  formatValue = Math.floor
}) => {
  const [value, setValue] = useState(onslot())
  useInterval(() => {
    setValue(onslot())
  }, 100)
  return (
    <AnimatedNumber
      component={component}
      value={value}
      style={{
        transition: '1.8s ease-out'
      }}
      frameStyle={perc => (perc === 100 ? {} : { backgroundColor: '#ffeb3b' })}
      duration={200}
      formatValue={formatValue}
    />
  )
}

/**
 * 今日总派彩金
 */
export const LotteryNumber = ({
  component = NumberDisplay,
  formatValue = Math.floor
}) => {
  const [value, setValue] = useState(onlottery())
  useInterval(() => {
    setValue(onlottery())
  }, 200)
  return (
    <AnimatedNumber
      component={component}
      value={value}
      style={{
        transition: '1.8s ease-out'
      }}
      frameStyle={perc => (perc === 100 ? {} : { backgroundColor: '#ffeb3b' })}
      duration={200}
      formatValue={formatValue}
    />
  )
}

/**
 * 红包参与人数
 */
export const RedPacketsNumber = ({
  component = NumberDisplay,
  formatValue = Math.floor
}) => {
  const [value, setValue] = useState(redpagPartNum())
  useInterval(() => {
    setValue(redpagPartNum())
  }, 5000)
  return (
    <AnimatedNumber
      component={component}
      value={value.current}
      style={{
        transition: '1.8s ease-out'
      }}
      frameStyle={perc => (perc === 100 ? {} : { backgroundColor: '#ffeb3b' })}
      duration={200}
      formatValue={formatValue}
    />
  )
}

export const RedPacketsSendMoney = ({
  component = NumberDisplay,
  formatValue = Math.floor
}) => {
  const [value, setValue] = useState(redpagPartNum())
  useInterval(() => {
    setValue(redpagPartNum())
  }, 5000)
  return (
    <AnimatedNumber
      component={component}
      value={value.amount}
      style={{
        transition: '1.8s ease-out'
      }}
      frameStyle={perc => (perc === 100 ? {} : { backgroundColor: '#ffeb3b' })}
      duration={200}
      formatValue={formatValue}
    />
  )
}
