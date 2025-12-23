import React, { useRef, useEffect, useState } from 'react'
import styled from 'styled-components'
import { Text, CenterFlex } from 'components/El'
import BScroll from '@better-scroll/core'

// const SwitchGameLayout = styled.div`
//   width: 100%;
//   position: relative;
//   box-sizing: border-box;
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   height: 40px;
//   padding: 0 15px;
//   border-bottom: solid 1px #e7ebf9;
// `

const ScrollWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  box-sizing: border-box;
  flex: 1;
  height: auto;
  overflow: hidden;
  box-sizing: border-box;
  white-space: nowrap;
  flex-wrap: nowrap;
  height: 40px;
`
const ScrollContent = styled.div`
  display: flex;
  box-sizing: border-box;
  height: 40px;
`
const ScrollItem = styled.div`
  flex: 0 0 auto;
  border-radius: 12px;
  margin: 0 3px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  cursor: pointer;
`
const ScrollCategory = props => {
  const {
    data = [],
    current = {},
    handleChange = () => {},
    valueKey = 'name'
  } = props
  const ref = useRef()
  const [scroll, setScroll] = useState(null)
  useEffect(() => {
    if (!scroll && data.length > 0) {
      const scroll = new BScroll(ref.current, {
        click: true,
        startX:
          (-data?.findIndex(s => s?.[valueKey] === current?.[valueKey]) - 1) *
            70 +
          400,
        scrollX: true,
        scrollY: true,
        probeType: 3,
        bounce: true // 禁用边界弹性效果
      })
      setScroll(scroll)
    }
  }, [scroll, current, data, valueKey])
  useEffect(() => {
    return () => {
      scroll && scroll.destroy && scroll.destroy()
    }
  }, [scroll])
  return (
    <ScrollWrapper ref={ref}>
      <ScrollContent>
        {data.map((s, i) => {
          const active = current?.[valueKey] === s?.[valueKey]
          return (
            <ScrollItem
              key={i}
              onClick={e => {
                e.stopPropagation()
                handleChange && handleChange(s)
              }}
            >
              <CenterFlex minWidth="50px" width="auto" padding="0 8px">
                <Text
                  fontSize={active ? '16px' : '14px'}
                  fontWeight={active ? 'bold' : 'normal'}
                  color={active ? 'active' : '#575e71'}
                >
                  {s[valueKey]}
                </Text>
              </CenterFlex>
            </ScrollItem>
          )
        })}
      </ScrollContent>
    </ScrollWrapper>
  )
}

export default ScrollCategory
