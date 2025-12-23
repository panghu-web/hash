import React, { useMemo } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { BetweenFlex, CenterFlex, StartFlex } from 'components/El'
import { GameBlockLayout } from './GameLayoutCom'
import Dice from './Dice'

const NumbersLayout = styled.div`
  position: relative;
  box-sizing: border-box;
  padding: 10px 10px 10px 10px;
  width: 100%;
  display: grid;
  height: auto;
  height: 100%;
  grid-template-columns: repeat(${p => p.span}, 1fr);
  grid-auto-rows: max-content;
  gap: 10px;
`

export default ({
  item,
  privateState,
  publicState,
  sectionIndex,
  associatedRadioIndex = null,
  span = 2,
  ...props
}) => {
  const { t } = useTranslation()
  const {
    betList,
    handleSectionAll,
    handleSectionClear,
    handleSectionPair,
    handleSectionOdd,
    handleSectionBig,
    handleSectionTiny,
    handleSelect
  } = privateState
  const betSection = betList[sectionIndex]

  const isBig = useMemo(
    () =>
      betSection.join(',') ===
      item.list
        .filter((s, i) => i >= Math.floor(item.list.length / 2))
        ?.join(','),
    [betSection, item.list]
  )
  const isSmall = useMemo(
    () =>
      betSection.join(',') ===
      item.list
        .filter((s, i) => i < Math.floor(item.list.length / 2))
        ?.join(','),
    [betSection, item.list]
  )
  const isSingle = useMemo(
    () =>
      betSection.join(',') ===
      item.list.filter((s, i) => Number(s) % 2 === 1)?.join(','),
    [betSection, item.list]
  )
  const isDouble = useMemo(
    () =>
      betSection.join(',') ===
      item.list.filter((s, i) => Number(s) % 2 === 0)?.join(','),
    [betSection, item.list]
  )
  const isAll = useMemo(() => betSection.length === item.list.length, [
    betSection.length,
    item.list
  ])

  return (
    <GameBlockLayout>
      <BetweenFlex height="38px" borderBottom="1px solid #e7ebf9">
        <StartFlex width="80px">
          <CenterFlex
            width="auto"
            minWidth="38px"
            fontWeight="600"
            color="#575e71"
            fontSize="18px"
          >
            {t(item?.title)}
          </CenterFlex>
        </StartFlex>
        <BetweenFlex flex="1">
          <CenterFlex
            width="38px"
            color={isBig ? '#ef9d23' : '#909fbb'}
            fontSize="14px"
            onClick={() => {
              handleSectionBig(sectionIndex, associatedRadioIndex)
            }}
          >
            {t('大')}
          </CenterFlex>
          <CenterFlex
            width="38px"
            color={isSmall ? '#ef9d23' : '#909fbb'}
            fontSize="14px"
            onClick={() => {
              handleSectionTiny(sectionIndex, associatedRadioIndex)
            }}
          >
            {t('小')}
          </CenterFlex>
          <CenterFlex
            width="38px"
            color={isSingle ? '#ef9d23' : '#909fbb'}
            fontSize="14px"
            onClick={() => {
              handleSectionOdd(sectionIndex, associatedRadioIndex)
            }}
          >
            {t('单')}
          </CenterFlex>
          <CenterFlex
            width="38px"
            color={isDouble ? '#ef9d23' : '#909fbb'}
            fontSize="14px"
            onClick={() => {
              handleSectionPair(sectionIndex, associatedRadioIndex)
            }}
          >
            {t('双')}
          </CenterFlex>
          <CenterFlex
            width="38px"
            color={isAll ? '#ef9d23' : '#909fbb'}
            fontSize="14px"
            onClick={() => {
              handleSectionAll(sectionIndex, associatedRadioIndex)
            }}
          >
            {t('全')}
          </CenterFlex>
          <CenterFlex
            width="38px"
            color="#909fbb"
            fontSize="14px"
            onClick={() => {
              handleSectionClear(sectionIndex)
            }}
          >
            {t('清')}
          </CenterFlex>
        </BetweenFlex>
      </BetweenFlex>
      <NumbersLayout span={span}>
        {item.list.map((s, i) => {
          const active = betSection.includes(s)

          return (
            <CenterFlex key={i}>
              <Dice
                content={item?.group?.[i]}
                active={active}
                onClick={() => {
                  handleSelect(sectionIndex, s, associatedRadioIndex)
                }}
              />
            </CenterFlex>
          )
        })}
      </NumbersLayout>
    </GameBlockLayout>
  )
}
