import React, { useState, useRef, useEffect } from 'react'

// 注入全局动画样式
const injectFlyToAnimation = () => {
  if (typeof document !== 'undefined' && !document.getElementById('fly-to-animation')) {
    const style = document.createElement('style')
    style.id = 'fly-to-animation'
    style.textContent = `
      @keyframes flyTo {
        0% {
          transform: translate(-50%, -50%) scale(1);
          opacity: 1;
        }
        100% {
          transform: translate(calc(-50% + var(--fly-end-x)), calc(-50% + var(--fly-end-y))) scale(0.6);
          opacity: 1;
        }
      }
    `
    document.head.appendChild(style)
  }
}

injectFlyToAnimation()

/**
 * 通用飞行动画组件
 * @param {Object} props
 * @param {React.RefObject} props.fromRef - 起点元素的 ref
 * @param {React.RefObject} props.toRef - 终点元素的 ref
 * @param {React.ReactNode} props.children - 飞行元素内容
 * @param {any} props.trigger - 触发动画的值（改变时触发新动画）
 * @param {number} props.duration - 动画时长（毫秒），默认 400
 * @param {Function} props.onComplete - 动画完成回调
 * @param {number} props.scale - 动画结束时的缩放比例，默认 0.6
 */
const FlyAnimation = ({
  fromRef,
  toRef,
  children,
  trigger,
  duration = 400,
  onComplete,
  scale = 0.6
}) => {
  const [isFlying, setIsFlying] = useState(false)
  const [position, setPosition] = useState({ startX: 0, startY: 0, endX: 0, endY: 0 })
  const lastTriggerRef = useRef(null)

  useEffect(() => {
    if (trigger && trigger !== lastTriggerRef.current && fromRef?.current && toRef?.current) {
      lastTriggerRef.current = trigger

      const fromRect = fromRef.current.getBoundingClientRect()
      const toRect = toRef.current.getBoundingClientRect()

      setPosition({
        startX: fromRect.left + fromRect.width / 2,
        startY: fromRect.top + fromRect.height / 2,
        endX: toRect.left + toRect.width / 2,
        endY: toRect.top + toRect.height / 2
      })

      setIsFlying(true)

      setTimeout(() => {
        setIsFlying(false)
        onComplete && onComplete()
      }, duration)
    }
  }, [trigger, fromRef, toRef, duration, onComplete])

  if (!isFlying) return null

  return (
    <div
      style={{
        position: 'fixed',
        left: position.startX,
        top: position.startY,
        transform: 'translate(-50%, -50%)',
        zIndex: 1000,
        pointerEvents: 'none',
        animation: `flyTo ${duration}ms ease-out forwards`,
        '--fly-end-x': `${position.endX - position.startX}px`,
        '--fly-end-y': `${position.endY - position.startY}px`
      }}
    >
      {children}
    </div>
  )
}

export default FlyAnimation
