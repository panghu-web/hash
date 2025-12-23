import React from 'react'
import styled from 'styled-components'
import { Grid } from 'components/El'
import LHCText from './LHCText'

const Wrap = styled(Grid)`
  ${p => p.extraStyleStr || ''}
`

export default ({
  item,
  privateState,
  publicState,
  sectionIndex,
  span = 4,
  isBlockMode = false, //默认自带阴影和背景
  isSingle = false, //单选
  extraStyleStr = '', //额外style
  extra = null,
  style = {},
  ...props
}) => {
  const { betList, handleSelect, handleSingleSelect } = privateState
  const betSection = betList[sectionIndex]
  const _handleSelect = isSingle ? handleSingleSelect : handleSelect
  return (
    <>
      {extra}
      <Wrap
        gridTemplateColumns={`repeat(${span}, 1fr)`}
        gridGap="10px"
        style={style}
        extraStyleStr={extraStyleStr}
        {...props}
      >
        {item.list.map((s, i) => {
          const active = betSection.includes(s.value)
          return (
            <LHCText
              key={i}
              active={active}
              isBlockMode={isBlockMode}
              item={s}
              onClick={() => {
                _handleSelect(sectionIndex, s.value)
              }}
            />
          )
        })}
      </Wrap>
    </>
  )
}
