import React, { useMemo } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { BetweenFlex, CenterFlex, StartFlex, Text } from 'components/El'
import { GameBlockLayout } from './GameLayoutCom'
import Num from './Num'

const NumbersLayout = styled.div`
  position: relative;
  box-sizing: border-box;
  padding: 10px 10px 10px 60px;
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
  span = 5,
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
    <GameBlockLayout>
      <BetweenFlex height="38px" borderBottom="1px solid #e7ebf9">
        <StartFlex width="84px">
          <CenterFlex
            width="auto"
            minWidth="38px"
            fontWeight="600"
            color="#575e71"
            fontSize="16px"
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
              handleSectionBig(sectionIndex)
            }}
          >
            {t('大')}
          </CenterFlex>
          <CenterFlex
            width="38px"
            color={isSmall ? '#ef9d23' : '#909fbb'}
            fontSize="14px"
            onClick={() => {
              handleSectionTiny(sectionIndex)
            }}
          >
            {t('小')}
          </CenterFlex>
          <CenterFlex
            width="38px"
            color={isSingle ? '#ef9d23' : '#909fbb'}
            fontSize="14px"
            onClick={() => {
              handleSectionOdd(sectionIndex)
            }}
          >
            {t('单')}
          </CenterFlex>
          <CenterFlex
            width="38px"
            color={isDouble ? '#ef9d23' : '#909fbb'}
            fontSize="14px"
            onClick={() => {
              handleSectionPair(sectionIndex)
            }}
          >
            {t('双')}
          </CenterFlex>
          <CenterFlex
            width="38px"
            color={isAll ? '#ef9d23' : '#909fbb'}
            fontSize="14px"
            onClick={() => {
              handleSectionAll(sectionIndex)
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
          const badge = null
          const coldHotBadge = coldHotSection
            ? {
                value: coldHotSection?.[s] || 0,
                isMax: coldHotMax === Number(coldHotSection?.[s] || 0),
                isMin: coldHotMin === Number(coldHotSection?.[s] || 0)
              }
            : null
          if (coldHotSection) {
            coldHotBadge.value = coldHotSection?.[s] || 0
            coldHotBadge.max = coldHotMax === Number(coldHotSection?.[s] || 0)
            coldHotBadge.min = coldHotMin === Number(coldHotSection?.[s] || 0)
          }
          const omissionBadge = omissionSection
            ? {
                value: omissionSection?.[s] || 0,
                isMax: omissionMax === Number(omissionSection?.[s] || 0),
                isMin: omissionMin === Number(omissionSection?.[s] || 0)
              }
            : null
          return (
            <CenterFlex key={i}>
              <Num
                content={s}
                badge={badge}
                coldHotBadge={coldHotBadge}
                omissionBadge={omissionBadge}
                active={active}
                onClick={() => {
                  handleSelect(sectionIndex, s)
                }}
              />
            </CenterFlex>
          )
        })}
        {(hasOmission || hasColdHot) && (
          <StartFlex
            flexDirection="column"
            width="auto"
            height="auto"
            style={{
              position: 'absolute',
              top: '48px',
              left: '20px'
            }}
          >
            {hasOmission && (
              <Text color="#575E71" fontSize="12px" lineHeight="20px">
                遗留
              </Text>
            )}
            {hasColdHot && (
              <Text color="#575E71" fontSize="12px" lineHeight="20px">
                冷热
              </Text>
            )}
            <StartFlex
              height="auto"
              width="auto"
              flexDirection="column"
              mt="48px"
            >
              {hasOmission && (
                <Text color="#575E71" fontSize="12px" lineHeight="20px">
                  遗留
                </Text>
              )}
              {hasColdHot && (
                <Text color="#575E71" fontSize="12px" lineHeight="20px">
                  冷热
                </Text>
              )}
            </StartFlex>
          </StartFlex>
        )}
      </NumbersLayout>
    </GameBlockLayout>
  )
}
