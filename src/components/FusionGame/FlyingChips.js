import React from 'react'
import styled from 'styled-components'
import { ChipItem } from './ChipItem'

/**
 * 飞行筹码组件（对象池模式）
 * 使用 useChipFlight hook 配合，通过直接 DOM 操作控制动画
 */

// 飞行筹码容器（absolute 定位的父容器）
const FlyingChipsContainer = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  overflow: visible;
  z-index: 1;
`

/**
 * 飞行筹码池组件
 * @param {Array} chipPool - 筹码池数组，来自 useChipFlight
 * @param {Object} chipDOMRefs - 筹码 DOM 引用 Map，来自 useChipFlight
 * @param {Array} amountList - 金额列表，用于显示筹码金额
 */
export const FlyingChips = ({ chipPool, chipDOMRefs, amountList }) => {
  if (!chipPool || chipPool.length === 0) return null

  return (
    <FlyingChipsContainer>
      {chipPool.map((chip, idx) => (
        <ChipItem
          key={chip.id}
          ref={el => {
            if (el && chipDOMRefs) {
              chipDOMRefs.current.set(chip.index, el)
            }
          }}
          value={0}
          index={idx % 10}
          position="absolute"
          size="32px"
          zIndex={1000}
          style={{
            display: 'none', // 初始隐藏，由 useChipFlight 通过 DOM 操作控制
            left: '0px',
            top: '0px',
            transform: 'scale(1)',
            opacity: '0',
            willChange: 'transform, opacity'
          }}
        />
      ))}
    </FlyingChipsContainer>
  )
}

export default FlyingChips
