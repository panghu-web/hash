import React, { useMemo } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { BetweenFlex, CenterFlex, StartFlex } from 'components/El'
import { GameBlockLayout } from './GameLayoutCom'
import Dice from './Dice'

const NumbersLayout = styled.div`
  position: relative;
  box-sizing: border-box;
  flex: 1;
  padding: 0 10px;
  display: grid;
  height: auto;
  height: 100%;
  grid-template-columns: repeat(${p => p.span}, 1fr);
  grid-auto-rows: max-content;
  gap: 8px;
`

const QuickAction = styled(CenterFlex)`
  width: 30px;
  height: 30px;
  border-radius: 2px;
  font-size: 14px;
  border: 1px solid ${p => (p.active ? '#4080ff' : '#575e71')};
  color: ${p => (p.active ? '#fff' : '#575e71')};
  background: ${p => (p.active ? '#4080ff' : 'transparent')};
  cursor: pointer;
`

export default ({
  item,
  privateState,
  publicState,
  sectionIndex,
  associatedRadioIndex = null,
  span = 2,
  isNewLine = false,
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
    <GameBlockLayout style={{ boxShadow: 'none', padding: '5px 15px' }}>
      <BetweenFlex height="auto">
        <StartFlex width="auto" height="40px">
          <CenterFlex
            width="auto"
            minWidth="40px"
            color="#575e71"
            fontSize="12px"
          >
            {t(item?.title?.length === 1 ? `${item?.title}位` : item?.title)}
          </CenterFlex>
        </StartFlex>
        <NumbersLayout span={span}>
          {item.list.map((s, i) => {
            const active = betSection.includes(s)
            return (
              <CenterFlex key={i}>
                <Dice
                  content={item.group?.[i]}
                  badge={null}
                  active={active}
                  isNewLine={isNewLine}
                  onClick={() => {
                    handleSelect(sectionIndex, s, associatedRadioIndex)
                  }}
                />
              </CenterFlex>
            )
          })}
        </NumbersLayout>
        <BetweenFlex width="230px" height="40px">
          <QuickAction
            active={isBig}
            onClick={() => {
              handleSectionBig(sectionIndex, associatedRadioIndex)
            }}
          >
            {t('大')}
          </QuickAction>
          <QuickAction
            active={isSmall}
            onClick={() => {
              handleSectionTiny(sectionIndex, associatedRadioIndex)
            }}
          >
            {t('小')}
          </QuickAction>
          <QuickAction
            active={isSingle}
            onClick={() => {
              handleSectionOdd(sectionIndex, associatedRadioIndex)
            }}
          >
            {t('单')}
          </QuickAction>
          <QuickAction
            active={isDouble}
            onClick={() => {
              handleSectionPair(sectionIndex, associatedRadioIndex)
            }}
          >
            {t('双')}
          </QuickAction>
          <QuickAction
            active={isAll}
            onClick={() => {
              handleSectionAll(sectionIndex, associatedRadioIndex)
            }}
          >
            {t('全')}
          </QuickAction>
          <QuickAction
            active={false}
            onClick={() => {
              handleSectionClear(sectionIndex)
            }}
          >
            {t('清')}
          </QuickAction>
        </BetweenFlex>
      </BetweenFlex>
    </GameBlockLayout>
  )
}
