import React, { forwardRef } from 'react'
import styled from 'styled-components'
import { CenterFlex, Text } from 'components/El'

// 筹码图片资源
const CHIP_IMAGES = {
  q1: require('assets/hashLottery/cl/q1.png'),
  q2: require('assets/hashLottery/cl/q2.png'),
  q3: require('assets/hashLottery/cl/q3.png'),
  q4: require('assets/hashLottery/cl/q4.png'),
  q5: require('assets/hashLottery/cl/q5.png'),
  q6: require('assets/hashLottery/cl/q6.png'),
  q7: require('assets/hashLottery/cl/q7.png'),
  q8: require('assets/hashLottery/cl/q8.png'),
  q9: require('assets/hashLottery/cl/q9.png'),
  q10: require('assets/hashLottery/cl/q10.png')
}

// 筹码颜色映射
const COLOR_MAP = {
  1: '#8db7d0',
  2: '#5ca887',
  3: '#d18134',
  4: '#81b34d',
  5: '#9f64e5',
  6: '#d38669',
  7: '#c35f61',
  8: '#5178ba',
  9: '#e432b5',
  10: '#e43235'
}

// 格式化数字显示
function formatNumber(num) {
  if (num >= 1000 && num < 1000000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'k'
  } else if (num >= 1000000) {
    return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M'
  }
  return num.toString()
}

const ChipContainer = styled(CenterFlex)`
  position: ${props => props.position || 'relative'};
  width: ${props => props.size || '24px'};
  height: ${props => props.size || '24px'};
  opacity: ${props => (props.active ? '1' : '0.4')};
  background: url(${props => props.bgImage}) no-repeat center;
  background-size: 100%;
  pointer-events: ${props => (props.interactive ? 'auto' : 'none')};
  display: ${props => props.display || 'flex'};
  align-items: center;
  justify-content: center;
`

/**
 * 通用筹码组件
 * @param {number} value - 筹码金额
 * @param {number} index - 筹码索引（1-10），用于选择图片和颜色
 * @param {boolean} active - 是否激活状态
 * @param {string} size - 筹码大小，默认 24px
 * @param {string} position - CSS position 属性
 * @param {boolean} interactive - 是否可交互（pointer-events）
 * @param {object} style - 额外的样式
 */
export const ChipItem = forwardRef(
  (
    {
      value,
      index,
      active = true,
      size = '24px',
      position = 'relative',
      interactive = false,
      style = {},
      ...props
    },
    ref
  ) => {
    const chipImage = CHIP_IMAGES[`q${index + 1}`]
    const chipColor = COLOR_MAP[index + 1]

    return (
      <ChipContainer
        ref={ref}
        active={active}
        bgImage={chipImage}
        size={size}
        position={position}
        interactive={interactive}
        style={style}
        {...props}
      >
        <Text color={chipColor} fontSize="12px" fontWeight="600">
          {formatNumber(value)}
        </Text>
      </ChipContainer>
    )
  }
)

ChipItem.displayName = 'ChipItem'

export default ChipItem
