import React from 'react'
import { CenterFlex, Grid, Text } from 'components/El'
import LHCNum from './LHCNum'
import { Toast } from 'antd-mobile'

export default ({
  item,
  privateState,
  publicState,
  sectionIndex,
  span = 10,
  maxNumbers = null,
  allNumbersMaxCount = null,
  associatedRadioIndex = null,
  extra = null,
  style = {},
  ...props
}) => {
  const { betList, tractorHead, hasTractorHead, handleSelect } = privateState
  const betSection = betList[sectionIndex]
  const allNumbersCount = betList.reduce((p, c) => p + c.length, 0)
  return (
    <>
      {extra}
      <Grid
        gridTemplateColumns={`repeat(${span}, 1fr)`}
        gridGap="10px"
        style={style}
        {...props}
      >
        {item.list.map((s, i) => {
          const active = betSection.includes(s.value)
          const isTractorHead = tractorHead.includes(s.value)
          const associatedRadioActive = betList[
            associatedRadioIndex
          ]?.includes?.(s.value)
          return (
            <CenterFlex
              key={i}
              borderRadius="8px"
              bg={isTractorHead ? '#e1f1ff' : 'transparent'}
              padding={hasTractorHead ? '2px 0' : '0'}
            >
              <LHCNum
                content={s.value}
                active={active}
                isTractorHead={isTractorHead}
                onClick={() => {
                  if (
                    !active &&
                    maxNumbers &&
                    betSection.length >= maxNumbers
                  ) {
                    Toast.fail(
                      `${publicState?.game?.full_name}玩法只能投注${maxNumbers}个号码`,
                      2
                    )
                    return
                  }

                  if (
                    !active &&
                    !associatedRadioActive &&
                    allNumbersMaxCount &&
                    allNumbersCount >= allNumbersMaxCount
                  ) {
                    Toast.fail(
                      `${publicState?.game?.full_name}玩法最大只能选择${allNumbersMaxCount}个号码`,
                      2
                    )
                    return
                  }

                  handleSelect(sectionIndex, s.value, associatedRadioIndex)
                }}
                extra={
                  Boolean(s.odds || s.label) ? (
                    <CenterFlex minHeight="20px" height="20px" mt="2px">
                      <Text
                        fontSize="11px"
                        color={'#575e71'}
                        style={{
                          // maxWidth: '100%',
                          // overflow: 'hidden',
                          // textOverflow: 'ellipsis',
                          // whiteSpace: 'nowrap'
                          wordBreak: 'break-all',
                          lineHeight: '12px',
                          textAlign: 'center'
                        }}
                      >
                        {s.odds || s.label}
                      </Text>
                    </CenterFlex>
                  ) : null
                }
              />
            </CenterFlex>
          )
        })}
      </Grid>
    </>
  )
}
