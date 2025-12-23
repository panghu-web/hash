/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import React, { useState } from 'react'
import useInterval from 'hooks/useInterval'

/**
 * 嗡嗡嗡
 * @param {seconds} num
 */
export const minuteFormatter = num => {
  let min = Math.floor(num / 60)
  let second = Math.floor(num % 60)
  min = min < 10 ? '0' + min : min
  second = second < 10 ? '0' + second : second
  return min > 0 ? `${min}分${second}秒` : `${second}秒`
}

export const msFotmatter = num => {
  let min = Math.floor(num / 1000 / 60)
  let second = Math.floor((num / 1000) % 60)
  let ms = Math.floor((num % 1000) / 100)
  if (min < 10) {
    min = '0' + min
  }
  if (second < 10) {
    second = '0' + second
  }
  return `${min}:${second}.${ms}`
}
export const withCoundownMs = (Component, data) => ({
  format,
  handleDone,
  handleTick,
  ...props
}) => {
  const { initial = 0, count = 0, interval = 100 } = data || {}
  const [num, setNum] = useState(initial)
  const tick = () => {
    if (num <= count) {
      handleDone && handleDone()
    } else {
      setNum(num - interval)
      handleTick && handleTick(num)
    }
  }
  useInterval(tick, interval)
  return <Component {...props}>{format ? format(num) : num}</Component>
}
export const withCoundown = (Component, data) => ({
  format,
  handleDone,
  handleTick,
  ...props
}) => {
  const { initial = 0, count = 0, interval = 1000 } = data || {}
  const [num, setNum] = useState(initial)
  const tick = () => {
    if (num === count) {
      handleDone && handleDone()
    } else {
      setNum(num - 1)
      handleTick && handleTick(num)
    }
  }
  useInterval(tick, interval)
  return <Component {...props}>{format ? format(num) : num}</Component>
}
/**
 * 倒计时高阶组件
 * @param Component
 * @param data
 * @returns function
 */
const withCounter = (Component, data) => ({
  format,
  handleDone,
  handleTick,
  ...props
}) => {
  const { initial = 60, count = 0, interval = 1000 } = data || {}
  const [num, setNum] = useState(initial)
  const tick = () => {
    if (num === count) {
      handleDone && handleDone()
    } else {
      setNum(num - 1)
      handleTick && handleTick(num)
    }
  }
  useInterval(tick, interval)
  return <Component {...props}>{format ? format(num) : num}</Component>
}

export default withCounter
