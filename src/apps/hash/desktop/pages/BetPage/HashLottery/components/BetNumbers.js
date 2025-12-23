import React, { useMemo } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { BetweenFlex, CenterFlex, StartFlex, Text } from 'components/El'
import { GameBlockLayout } from './GameLayoutCom'
import Num from './Num'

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
  span = 10,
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
  const { coldHotOmissionState } = publicState
  const { coldHotData, omissionData } = coldHotOmissionState
  const coldHotSection = coldHotData?.[item?.numCode]
  const coldHotArr = coldHotSection
    ? Object.keys(coldHotSection).map(s => coldHotSection[s] || 0)
    : []
  const coldHotMin = Math.min(...coldHotArr) || 0
  const coldHotMax = Math.max(...coldHotArr) || 0

  const hasColdHot = useMemo(() => Boolean(coldHotSection), [coldHotSection])
  const omissionSection = omissionData?.[item?.numCode]
  const omissionArr = omissionSection
    ? Object.keys(omissionSection).map(s => omissionSection[s] || 0)
    : []
  const omissionMin = Math.min(...omissionArr) || 0
  const omissionMax = Math.max(...omissionArr) || 0
  const hasOmission = useMemo(() => Boolean(omissionSection), [omissionSection])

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
      <BetweenFlex height="auto" alignItems="flex-start">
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
                <Num
                  content={s}
                  badge={null}
                  active={active}
                  onClick={() => {
                    handleSelect(sectionIndex, s)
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
              handleSectionBig(sectionIndex)
            }}
          >
            {t('大')}
          </QuickAction>
          <QuickAction
            active={isSmall}
            onClick={() => {
              handleSectionTiny(sectionIndex)
            }}
          >
            {t('小')}
          </QuickAction>
          <QuickAction
            active={isSingle}
            onClick={() => {
              handleSectionOdd(sectionIndex)
            }}
          >
            {t('单')}
          </QuickAction>
          <QuickAction
            active={isDouble}
            onClick={() => {
              handleSectionPair(sectionIndex)
            }}
          >
            {t('双')}
          </QuickAction>
          <QuickAction
            active={isAll}
            onClick={() => {
              handleSectionAll(sectionIndex)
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
      {hasColdHot && (
        <BetweenFlex height="20px" alignItems="flex-start">
          <StartFlex width="auto" height="20px">
            <CenterFlex
              width="auto"
              minWidth="40px"
              color="#575e71"
              fontSize="12px"
            >
              {t('冷热')}
            </CenterFlex>
          </StartFlex>
          <NumbersLayout style={{ padding: '0 240px 0 10px' }} span={span}>
            {item.list.map((s, i) => {
              const color =
                coldHotMin === Number(coldHotSection[s] || 0)
                  ? '#ff3636'
                  : coldHotMax === Number(coldHotSection[s] || 0)
                  ? '#24b3a2'
                  : '#6476a0'
              return (
                <Text
                  key={i}
                  fontSize="12px"
                  lineHeight="20px"
                  textAlign="center"
                  color={color}
                >
                  {coldHotSection[s] || 0}
                </Text>
              )
            })}
          </NumbersLayout>
        </BetweenFlex>
      )}
      {hasOmission && (
        <BetweenFlex height="20px" alignItems="flex-start">
          <StartFlex width="auto" height="20px">
            <CenterFlex
              width="auto"
              minWidth="40px"
              color="#575e71"
              fontSize="12px"
            >
              {t('遗留')}
            </CenterFlex>
          </StartFlex>
          <NumbersLayout style={{ padding: '0 240px 0 10px' }} span={span}>
            {item.list.map((s, i) => {
              const color =
                omissionMin === Number(omissionSection[s] || 0)
                  ? '#ff3636'
                  : omissionMax === Number(omissionSection[s] || 0)
                  ? '#24b3a2'
                  : '#6476a0'
              return (
                <Text
                  key={i}
                  fontSize="12px"
                  lineHeight="20px"
                  textAlign="center"
                  color={color}
                >
                  {omissionSection[s] || 0}
                </Text>
              )
            })}
          </NumbersLayout>
        </BetweenFlex>
      )}
    </GameBlockLayout>
  )
}
