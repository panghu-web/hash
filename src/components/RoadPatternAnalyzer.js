/**
 *
 * 缝双连显示 https://zpl.io/ZqP7d0q
长（*）：连续出现一个赛果2次以上，比如说连续出3次单，显示叫：3连单。
大路单跳：连续出现2次或以上不同赛果来回单跳，比如说：单双单双。
大路双跳：连续出现2次或以上不同赛果来回双跳，比如说：单单双双单单双双
拍拍连：龙珠出现32232的组合，也可以是42242，33333，24424等；
一厅两房：龙珠出现1212组合。如果是2222组合即二厅二房，如果出现3131即三厅一房。
逢（*）跳：某个赛果只单出，不连续，连续3次或以上。
逢（*）连：出现某个赛果就连出，连续3次或以上。
斜坡路：出现递进式的龙珠组合，12345。出现123的时候就可以展示。
 */

import React, { useMemo } from 'react'
import styled, { keyframes } from 'styled-components'
import { CenterFlex, Text } from './El'
import { useDispatch, useSelector } from 'react-redux'
import { setShowModal } from 'slices/ui'
import { ALL_PATTERNS, setGoodRoadRulesStiings } from 'slices/panel'

const slideUp = keyframes`
  0% {
    transform: translateY(0);
    opacity: 1;
  }
  50% {
    transform: translateY(-20px);
    opacity: 0;
  }
  51% {
    transform: translateY(20px);
    opacity: 0;
  }
  100% {
    transform: translateY(0);
    opacity: 1;
  }
`

const slideDown = keyframes`
  0% {
    transform: translateY(0);
    opacity: 1;
  }
  50% {
    transform: translateY(20px);
    opacity: 0;
  }
  51% {
    transform: translateY(-20px);
    opacity: 0;
  }
  100% {
    transform: translateY(0);
    opacity: 1;
  }
`

const AnimatedText = styled(Text)`
  animation: ${props => (props.$direction === 'up' ? slideUp : slideDown)} 0.5s
    ease-in-out;
`

// recordColumns 二维数组，每一列是：["双"] / ["单","单"] / ...
// =======================
// 策略接口:
// strategy.execute(cols, ctx) => ruleResult / null
// =======================

// =======================
// 1. 长龙策略（优先且独占显示） AAAAAA
// =======================
const longDragonStrategy = {
  only: true, // 触发后直接 return
  execute(cols) {
    if (cols.length === 0) return null

    const lastVal = cols[cols.length - 1]
    let count = 0

    for (let i = cols.length - 1; i >= 0; i--) {
      if (cols[i] === lastVal) count++
      else break
    }

    if (count >= 3) {
      return [{ key: 'long', value: `${count}连${lastVal}` }]
    }
    return null
  }
}

// =======================
// 2. 大路单跳策略 ABABAB（四联）
// =======================
const singleJumpStrategy = {
  execute(cols) {
    const n = cols.length
    if (n < 6) return null // 最少 6 位 ABABAB

    for (let i = 5; i < n; i++) {
      const seg = cols.slice(i - 5, i + 1)
      const [a, b, c, d, e, f] = seg

      // 检查严格交替
      const isABABAB = a !== b && a === c && a === e && b === d && b === f

      // 检查前后不能连着
      const pre = cols[i - 6]
      if (pre !== undefined && pre === a) continue

      if (isABABAB) {
        return [{ key: 'bigroad_jump', value: '大路单跳' }]
      }
    }

    return null
  }
}

// =======================
// 3. 双跳策略 AABB AABB（四联）
// =======================
const doubleJumpStrategy = {
  execute(cols) {
    const n = cols.length
    if (n < 8) return null // 最少 8 位 AABB AABB

    for (let i = 0; i <= n - 8; i++) {
      const seg = cols.slice(i, i + 8)
      let ok = true

      for (let j = 0; j < 8; j += 2) {
        const first = seg[j]
        const second = seg[j + 1]

        // 每两位必须相同
        if (first !== second) {
          ok = false
          break
        }

        // 与前一组必须不同
        if (j >= 2 && first === seg[j - 2]) {
          ok = false
          break
        }
      }

      // 前后不能连着
      const pre = cols[i - 1]
      if (pre !== undefined && pre === seg[0]) ok = false

      if (ok) {
        return [{ key: 'bigroad_double_jump', value: '大路双跳' }]
      }
    }

    return null
  }
}

// =======================
// 4. 拍拍连策略（AAABBAABBBAA 结构）
// =======================
const paiPaiStrategy = {
  execute(cols) {
    // 固定长度
    const len = 12
    if (cols.length < len) return null

    for (let i = 0; i <= cols.length - len; i++) {
      const seg = cols.slice(i, i + len)

      const a = seg[0]
      const b = seg[3]

      // A 和 B 必须不同
      if (a === b) continue

      let ok = true

      // AAA
      if (!(seg[1] === a && seg[2] === a)) ok = false

      // BB
      if (!(seg[3] === b && seg[4] === b)) ok = false

      // AA
      if (!(seg[5] === a && seg[6] === a)) ok = false

      // BBB
      if (!(seg[7] === b && seg[8] === b && seg[9] === b)) ok = false

      // AA
      if (!(seg[10] === a && seg[11] === a)) ok = false

      if (ok) {
        return [{ key: 'paipai_chain', value: '拍拍连' }]
      }
    }

    return null
  }
}

// =======================
// 5. 一厅两房策略 ABBABB
// =======================
const oneLivingTwoRoomsStrategy = {
  execute(cols) {
    const len = 6
    if (cols.length < len) return null

    for (let i = 0; i <= cols.length - len; i++) {
      const seg = cols.slice(i, i + len)

      const a = seg[0]
      const b = seg[1]

      // A 和 B 必须不同
      if (a === b) continue

      let ok = true

      // ABB
      if (!(seg[1] === b && seg[2] === b)) ok = false

      // A
      if (seg[3] !== a) ok = false

      // BB
      if (!(seg[4] === b && seg[5] === b)) ok = false

      if (ok) {
        return [{ key: 'one_living_two_rooms', value: '一厅两房' }]
      }
    }

    return null
  }
}

// =======================
// 6. 逢(*)跳策略（≥7阶）
// =======================
const meetJumpStrategy = {
  execute(cols) {
    const len = 7
    if (cols.length < len) return null

    for (let i = 0; i <= cols.length - len; i++) {
      const seg = cols.slice(i, i + len)
      let changes = 0

      for (let k = 1; k < seg.length; k++) {
        if (seg[k] !== seg[k - 1]) changes++
      }

      // 7 位中至少 6 次翻转 => ABABAB... 或类似高频翻转
      if (changes >= len - 1) {
        return [
          {
            key: 'meet_jump',
            value: `逢${seg[0]}跳`
          }
        ]
      }
    }

    return null
  }
}

// =======================
// 7. 逢(*)连策略（≥7阶）
// =======================
const meetChainStrategy = {
  execute(cols) {
    if (cols.length < 14) return null // 至少 7 段 × 每段长度 ≥2

    // 1. 构造连续段
    const runs = []
    let count = 1

    for (let i = 1; i <= cols.length; i++) {
      if (cols[i] === cols[i - 1]) {
        count++
      } else {
        runs.push({ value: cols[i - 1], len: count })
        count = 1
      }
    }

    if (runs.length < 7) return null

    // 2. 检查连续 7 段
    for (let i = 0; i <= runs.length - 7; i++) {
      let ok = true

      for (let j = 0; j < 7; j++) {
        if (runs[i + j].len < 2) {
          ok = false
          break
        }
        if (j > 0 && runs[i + j].value !== runs[i].value) {
          ok = false
          break
        }
      }

      if (ok) {
        return [
          {
            key: 'chain_chain',
            value: `逢${runs[i].value}连`
          }
        ]
      }
    }

    return null
  }
}

// =======================
// 8. 斜坡路策略（长度递增）
// =======================
const slopeStrategy = {
  execute(cols) {
    if (cols.length < 3) return null

    // 1. 生成连续段
    const runs = []
    let count = 1
    for (let i = 1; i <= cols.length; i++) {
      if (cols[i] === cols[i - 1]) {
        count++
      } else {
        runs.push({ value: cols[i - 1], len: count })
        count = 1
      }
    }

    if (runs.length < 3) return null

    // 2. 滑动窗口检查长度递增
    for (let i = 0; i <= runs.length - 3; i++) {
      let ok = true
      for (let j = i + 1; j < runs.length; j++) {
        if (runs[j].len <= runs[j - 1].len) {
          ok = false
          break
        }

        // 至少连续 3 段满足递增就算斜坡路
        if (j - i + 1 >= 3 && ok) {
          return [{ key: 'slope_road', value: '斜坡路' }]
        }
      }
    }

    return null
  }
}

// =======================
// 策略队列（顺序就是优先级）
// =======================
const strategies = [
  longDragonStrategy,
  singleJumpStrategy,
  doubleJumpStrategy,
  paiPaiStrategy,
  oneLivingTwoRoomsStrategy,
  meetJumpStrategy,
  meetChainStrategy,
  slopeStrategy
]

// =======================
// 主函数 detectPatterns（只返回一条）
// =======================
export function detectPatterns(cols) {
  if (!cols || cols.length === 0) return []

  for (const strategy of strategies) {
    const r = strategy.execute(cols)

    if (r && r.length > 0) {
      // 只取第一条
      return [r[0]]
    }
  }

  return []
}

export const RoadPatternAnalyzer = React.memo(({ data }) => {
  const dispatch = useDispatch()
  const { goodRoadRules } = useSelector(state => state.panel)

  // -------------------------
  // 1. 检测所有规则（只取最后15条）
  // -------------------------
  const allDetectedPatterns = useMemo(() => {
    return detectPatterns(data.flat().slice(-15))
  }, [data])

  // -------------------------
  // 2. 过滤有效规则，并根据key映射
  // -------------------------
  const validPatterns = useMemo(() => {
    return allDetectedPatterns
      .filter(p => ALL_PATTERNS.includes(p.key)) // 只保留ALL_PATTERNS中存在的
      .filter(p => goodRoadRules.includes(p.key)) // 只保留用户选择的规则
  }, [allDetectedPatterns, goodRoadRules])

  // -------------------------
  // 3. 判断是否存在长龙
  // -------------------------
  const longPattern = validPatterns.find(p => p.key === 'long')
  const otherPatterns = validPatterns.filter(p => p.key !== 'long')

  // -------------------------
  // 4. 当前显示的规则
  // -------------------------
  const displayedPattern = useMemo(() => {
    if (longPattern) return [longPattern] // 有长龙优先显示
    return otherPatterns // 没有长龙就轮播其他规则
  }, [longPattern, otherPatterns])

  return (
    <CenterFlex
      width="auto"
      height="auto"
      style={{ minWidth: '60px', overflow: 'hidden' }}
    >
      <AnimatedText
        color="active"
        style={{ cursor: 'pointer', userSelect: 'none' }}
        onClick={() => {
          dispatch(
            setShowModal({
              type: 'RoadSettings',
              extra: {
                selectedPatterns: goodRoadRules,
                allPatterns: ALL_PATTERNS,
                onConfirm: patterns => {
                  dispatch(setGoodRoadRulesStiings(patterns))
                }
              }
            })
          )
        }}
      >
        {displayedPattern.length > 0
          ? displayedPattern[
              Math.floor(Math.random() * displayedPattern.length)
            ].value
          : '暂无选中'}
      </AnimatedText>
    </CenterFlex>
  )
})
