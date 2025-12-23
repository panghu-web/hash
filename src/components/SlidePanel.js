import React, { useEffect, useState } from 'react'
import styled, { keyframes } from 'styled-components'

// 从上往下滑入动画（从顶部向下展开）
const slideDownIn = keyframes`
  from {
    max-height: 0;
    opacity: 0;
    transform: translateY(0);
  }
  to {
    max-height: 500px;
    opacity: 1;
    transform: translateY(0);
  }
`

// 从上往下滑出动画（向顶部收起）
const slideDownOut = keyframes`
  from {
    max-height: 500px;
    opacity: 1;
    transform: translateY(0);
  }
  to {
    max-height: 0;
    opacity: 0;
    transform: translateY(0);
  }
`

// 从下往上滑入动画（从底部向上展开 - 内容从下方滑上来）
const slideUpIn = keyframes`
  0% {
    max-height: 0;
    opacity: 0;
  }
  100% {
    max-height: 500px;
    opacity: 1;
  }
`

// 从下往上滑出动画（向底部收起 - 内容向下方滑走）
const slideUpOut = keyframes`
  0% {
    max-height: 500px;
    opacity: 1;
  }
  100% {
    max-height: 0;
    opacity: 0;
  }
`

const getAnimation = (direction, closing) => {
  if (direction === 'down') {
    return closing ? slideDownOut : slideDownIn
  } else {
    return closing ? slideUpOut : slideUpIn
  }
}

const Panel = styled.div`
  width: 100%;
  background: white;
  box-shadow: 0 ${props => (props.direction === 'down' ? '4px' : '-4px')} 12px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  animation: ${props => getAnimation(props.direction, props.closing)} 0.3s ease-out forwards;
  max-height: ${props => (props.closing ? '0' : '500px')};
`

/**
 * 抽屉面板组件 - 在容器内展开/收起
 * @param {boolean} visible - 是否显示
 * @param {function} onClose - 关闭回调
 * @param {string} direction - 滑动方向：'down' 从上往下，'up' 从下往上
 * @param {ReactNode} children - 子内容
 */
export default function SlidePanel({ visible, onClose, direction = 'down', children }) {
  const [isClosing, setIsClosing] = useState(false)
  const [shouldRender, setShouldRender] = useState(visible)

  useEffect(() => {
    if (visible) {
      setShouldRender(true)
      setIsClosing(false)
    } else if (shouldRender) {
      // 触发关闭动画
      setIsClosing(true)
      const timer = setTimeout(() => {
        setShouldRender(false)
        setIsClosing(false)
      }, 300) // 等待动画完成
      return () => clearTimeout(timer)
    }
  }, [visible, shouldRender])

  if (!shouldRender) return null

  return (
    <Panel direction={direction} closing={isClosing}>
      {children}
    </Panel>
  )
}
