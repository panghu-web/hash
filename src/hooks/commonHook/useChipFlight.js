import { useRef, useState, useCallback, useEffect, useMemo } from 'react'

/**
 * 筹码飞行动画 Hook - 对象池模式优化版
 * 使用预创建的 DOM 池 + 直接 DOM 操作，避免频繁创建/销毁和 React 重渲染
 *
 * @param {number} duration - 单个筹码的飞行时长 (ms)
 * @param {number} poolSize - 对象池大小（预创建的筹码数量）
 * @param {Object} betAreaRefs - 下注区域的 ref 对象 { current: { '大': DOM, '小': DOM, ... } }
 * @returns {Object} - { chipPool, chipDOMRefs, triggerFlight, clearFlights }
 */
export function useChipFlight(
  duration = 400,
  poolSize = 100,
  betAreaRefs = null
) {
  // 对象池：固定数量的筹码元数据（用于初始渲染）
  const [chipPool] = useState(() =>
    Array.from({ length: poolSize }, (_, i) => ({
      id: `chip-pool-${i}`,
      index: i
    }))
  )

  // DOM 引用 Map（存储每个筹码的 DOM 元素）
  const chipDOMRefs = useRef(new Map())

  // 保存 betAreaRefs 到 ref，避免依赖问题
  const betAreaRefsRef = useRef(betAreaRefs)
  useEffect(() => {
    betAreaRefsRef.current = betAreaRefs
  }, [betAreaRefs])

  // 空闲池索引队列（可用的筹码索引）
  const freePoolIndices = useRef(Array.from({ length: poolSize }, (_, i) => i))

  // 活跃的筹码映射（正在飞行的）
  const activeChips = useRef(new Map()) // Map<poolIndex, animationData>

  // RAF 引用映射
  const rafMap = useRef(new Map())

  // 启动时间映射
  const startTimeMap = useRef(new Map())

  /**
   * 从对象池获取空闲筹码
   * @returns {number|null} 池索引，如果池已满返回 null
   */
  const acquireChip = useCallback(() => {
    if (freePoolIndices.current.length === 0) {
      return null
    }
    return freePoolIndices.current.shift()
  }, [])

  /**
   * 释放筹码回对象池
   * @param {number} poolIndex - 池索引
   */
  const releaseChip = useCallback(poolIndex => {
    if (poolIndex == null) return

    // 获取 DOM 元素并隐藏
    const chipEl = chipDOMRefs.current.get(poolIndex)
    if (chipEl) {
      chipEl.style.display = 'none'
      chipEl.style.opacity = '0'
    }

    // 清理动画数据
    activeChips.current.delete(poolIndex)
    rafMap.current.delete(poolIndex)
    startTimeMap.current.delete(poolIndex)

    // 放回空闲队列
    freePoolIndices.current.push(poolIndex)
  }, [])

  /**
   * 触发筹码飞行动画
   * @param {Array} chips - 筹码数组，支持三种格式：
   *   1. betContent 模式（推荐）: [{ chipImage, startX, startY, betContent, randomInTarget, delay }]
   *   2. Ref 模式: [{ chipImage, startX, startY, targetRef, randomInTarget, delay }]
   *   3. 固定坐标: [{ chipImage, startX, startY, targetX, targetY, delay }]
   */
  const triggerFlight = useCallback(
    chips => {
      if (!chips || chips.length === 0) return

      const now = performance.now()

      // 为每个筹码分配池对象并启动动画
      chips.forEach(chipData => {
        const {
          chipImage,
          chipValue,
          chipColor,
          startX,
          startY,
          betContent,
          targetRef,
          randomInTarget,
          delay = 0
        } = chipData
        let { targetX, targetY } = chipData

        // 优先使用 betContent 从 betAreaRefs 获取目标 ref
        let finalTargetRef = targetRef
        if (betContent && betAreaRefsRef.current) {
          finalTargetRef = betAreaRefsRef.current.current?.[betContent]
        }

        // 如果有 ref，动态计算目标位置（相对于父容器）
        if (finalTargetRef) {
          const targetRect = finalTargetRef.getBoundingClientRect()

          // 获取 FlyingChipsContainer 的父容器（relative 定位的容器）
          const containerRect = finalTargetRef.offsetParent?.getBoundingClientRect()

          // 计算相对于父容器的位置
          const relativeLeft = targetRect.left - (containerRect?.left || 0)
          const relativeTop = targetRect.top - (containerRect?.top || 0)

          if (randomInTarget) {
            // ------ 中心区域随机（限定半径或范围）------
            const centerX = relativeLeft + targetRect.width / 2
            const centerY = relativeTop + targetRect.height / 2

            const radius = 20 // 中心随机范围，可自行调整

            // 在中心 ±radius 范围随机
            targetX = centerX + (Math.random() * 2 - 1) * radius - 16
            targetY = centerY + (Math.random() * 2 - 1) * radius - 16
          } else {
            // ------ 精确中心 ------
            targetX = relativeLeft + targetRect.width / 2 - 16
            targetY = relativeTop + targetRect.height / 2 - 16
          }
        }

        // 从对象池获取空闲筹码
        const poolIndex = acquireChip()
        if (poolIndex === null) return // 池已满，跳过

        // 获取对应的 DOM 元素
        const chipEl = chipDOMRefs.current.get(poolIndex)
        if (!chipEl) {
          releaseChip(poolIndex)
          return
        }

        // 激活并初始化筹码 DOM
        chipEl.style.display = 'flex'
        chipEl.style.backgroundImage = `url(${chipImage})`
        chipEl.style.left = `${startX}px`
        chipEl.style.top = `${startY}px`
        chipEl.style.transform = 'scale(1)'
        chipEl.style.opacity = '1'
        chipEl.style.zIndex = 1

        // 更新筹码上显示的金额和颜色
        if (chipValue !== undefined && chipColor) {
          const textEl = chipEl.querySelector('span')

          if (textEl) {
            // 格式化数字显示
            const formatValue = num => {
              if (num >= 1000 && num < 1000000) {
                return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'k'
              } else if (num >= 1000000) {
                return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M'
              }
              return num.toString()
            }
            textEl.textContent = formatValue(chipValue)
            textEl.style.color = chipColor
          }
        } else {
          console.log('缺少 chipValue 或 chipColor:', { chipValue, chipColor })
        }

        // 保存动画数据（包含延迟信息）
        activeChips.current.set(poolIndex, {
          startX,
          startY,
          targetX,
          targetY,
          delay
        })

        // 记录动画开始时间（包含延迟）
        const startTime = now + delay
        startTimeMap.current.set(poolIndex, startTime)

        const animate = currentTime => {
          const animData = activeChips.current.get(poolIndex)
          if (!animData) return // 已被清理

          const animStartTime = startTimeMap.current.get(poolIndex)

          // 如果还在延迟期间，保持隐藏状态
          if (currentTime < animStartTime) {
            chipEl.style.opacity = '0'
            rafMap.current.set(poolIndex, requestAnimationFrame(animate))
            return
          }

          const elapsed = currentTime - animStartTime
          const t = Math.min(elapsed / duration, 1)

          // 傅立叶余弦插值（平滑缓动）
          const progress = 0.5 - 0.5 * Math.cos(Math.PI * t)

          const currentX =
            animData.startX + (animData.targetX - animData.startX) * progress
          const currentY =
            animData.startY + (animData.targetY - animData.startY) * progress

          // 直接操作 DOM，避免 React 重渲染
          if (chipEl) {
            chipEl.style.left = `${currentX}px`
            chipEl.style.top = `${currentY}px`
            chipEl.style.transform = `scale(${0.6 + 0.4 * (1 - progress)})`
            chipEl.style.opacity = `${0.8 + 0.2 * (1 - progress)}`
          }

          // 继续动画或结束
          if (t < 1) {
            rafMap.current.set(poolIndex, requestAnimationFrame(animate))
          } else {
            // 动画完成，等待 2 秒后释放筹码回收到池中
            chipEl.style.display = 'flex' // 保持显示 2 秒

            // 使用 rAF 实现 2 秒延迟
            const hideStartTime = performance.now()
            const hideDelay = 2000 // 2 秒

            const hideAnimate = currentHideTime => {
              const hideElapsed = currentHideTime - hideStartTime

              if (hideElapsed < hideDelay) {
                rafMap.current.set(
                  poolIndex,
                  requestAnimationFrame(hideAnimate)
                )
              } else {
                // 2 秒后释放筹码
                releaseChip(poolIndex)
              }
            }

            rafMap.current.set(poolIndex, requestAnimationFrame(hideAnimate))
          }
        }

        rafMap.current.set(poolIndex, requestAnimationFrame(animate))
      })
    },
    [duration, acquireChip, releaseChip]
  )

  /**
   * 清除所有飞行动画
   */
  const clearFlights = useCallback(() => {
    // 取消所有 RAF
    rafMap.current.forEach(raf => cancelAnimationFrame(raf))
    rafMap.current.clear()
    startTimeMap.current.clear()
    activeChips.current.clear()

    // 隐藏所有筹码 DOM
    chipDOMRefs.current.forEach(chipEl => {
      if (chipEl) {
        chipEl.style.display = 'none'
        chipEl.style.opacity = '0'
      }
    })

    // 重置空闲队列
    freePoolIndices.current = Array.from({ length: poolSize }, (_, i) => i)
  }, [poolSize])

  // 组件卸载时清理
  useEffect(() => {
    const rafs = rafMap.current
    const startTimes = startTimeMap.current
    const activeChipsMap = activeChips.current

    return () => {
      rafs.forEach(raf => cancelAnimationFrame(raf))
      rafs.clear()
      startTimes.clear()
      activeChipsMap.clear()
    }
  }, [])

  // 使用 useMemo 缓存 poolStats，避免每次返回新对象导致无限重渲染
  const poolStats = useMemo(
    () => ({
      total: poolSize,
      // 使用 getter 以便动态获取最新值
      get active() {
        return poolSize - freePoolIndices.current.length
      },
      get free() {
        return freePoolIndices.current.length
      }
    }),
    [poolSize]
  )

  return {
    chipPool, // 导出筹码池供初始渲染使用
    chipDOMRefs, // 导出 DOM refs 供组件绑定
    triggerFlight,
    clearFlights,
    poolStats
  }
}

export default useChipFlight
