import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useDispatch } from 'react-redux'
import { BetweenFlex, CenterFlex, StartFlex, Text } from 'components/El'
import { GameBlockLayout } from '../components/GameLayoutCom'
import GameBlock from '../components/GameBlock'
import IconFont from 'components/IconFont'
import { setShowModal, setVisible } from 'slices/ui'
import PageTab from '../components/PageTab'
//时时彩
import Single from './stencils/Single'
import Multiple from './stencils/Multiple'
import DragonAndTiger from './stencils/DragonAndTiger'
//十一选五
import SyxwSingle from './stencils/SyxwSingle'
import SyxwMultiple from './stencils/SyxwMultiple'
//PK0
import PK10Single from './stencils/PK10Single'
import PK10Multiple from './stencils/PK10Multiple'
import PK10DragonAndTiger from './stencils/PK10DragonAndTiger'
//快三
import KSSingle from './stencils/KSSingle'
import KSMultiple from './stencils/KSMultiple'
//六合彩
import LHCTrendChart from  './stencils/LHCTrendChart'

const categoryListMap = {
  时时彩: [
    { label: '单号走势', value: 'Single' },
    { label: '多号走势', value: 'Multiple' },
    { label: '龙虎', value: 'DragonAndTiger' }
  ],
  快速彩: [
    { label: '单号走势', value: 'Single' },
    { label: '多号走势', value: 'Multiple' },
    { label: '龙虎', value: 'DragonAndTiger' }
  ],
  十一选五: [
    { label: '单号走势', value: 'SyxwSingle' },
    { label: '多号走势', value: 'SyxwMultiple' }
  ],
  PK10: [
    { label: '单号走势', value: 'PK10Single' },
    { label: '多号走势', value: 'PK10Multiple' },
    { label: '龙虎', value: 'PK10DragonAndTiger' }
  ],
  快三: [
    { label: '单号走势', value: 'KSSingle' },
    { label: '多号走势', value: 'KSMultiple' }
  ],
  PC28: [
    { label: '单号走势', value: 'Single' },
    { label: '多号走势', value: 'Multiple' }
  ],
  '3D': [
    { label: '单号走势', value: 'Single' },
    { label: '多号走势', value: 'Multiple' }
  ],
  '六合彩': [
    { label: '六合彩开奖走势', value: 'LHCTrendChart' }
  ]
}

const Empty = () => <CenterFlex height="20px">Empty</CenterFlex>

const TplMap = {
  //时时彩 & 快速彩
  Single,
  Multiple,
  DragonAndTiger,
  //十一选五
  SyxwSingle,
  SyxwMultiple,
  //PK10
  PK10Single,
  PK10Multiple,
  PK10DragonAndTiger,
  //快三
  KSSingle,
  KSMultiple,
  //六合彩
  LHCTrendChart
}

export default ({ publicState }) => {
  const { trendChartState, data } = publicState
  const { group_rule } = data
  const categoryList = useMemo(
    () => categoryListMap[group_rule] || categoryListMap['时时彩'],
    [group_rule]
  )
  const {
    limitList,
    limit,
    showPolyline,
    showMissNumber,
    handleChange,
    // trendChartModel,
    trendChartModelList
  } = trendChartState
  const [category, setCategory] = useState(categoryList[0])
  useEffect(() => {
    setCategory(categoryList[0])
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [group_rule])
  const Tpl = TplMap[category?.value] || Empty
  const dispatch = useDispatch()
  const handleCloseModal = useCallback(() => {
    dispatch(setVisible(false))
  }, [dispatch])
  const handleOpenChangeCategoryModal = useCallback(() => {
    dispatch(
      setShowModal({
        type: 'Message',
        extra: {
          title: `走势类别`,
          modalLocation: 'bottom',
          Custom: (
            <StartFlex height="auto" flexDirection="column">
              {categoryList.map((s, i) => {
                const active = category?.value === s.value
                return (
                  <CenterFlex
                    key={i}
                    height="30px"
                    color={active ? 'active' : '#000'}
                    fontSize="14px"
                    onClick={() => {
                      if (s.label === '龙虎') {
                        handleChange(
                          'trendChartModel',
                          trendChartModelList.find(o => o.title === s.label)
                        )
                      } else {
                        handleChange('trendChartModel', trendChartModelList[0])
                      }
                      setCategory(s)
                      handleCloseModal()
                    }}
                  >
                    {s.label}
                  </CenterFlex>
                )
              })}
            </StartFlex>
          )
        }
      })
    )
  }, [
    categoryList,
    category.value,
    dispatch,
    handleCloseModal,
    handleChange,
    trendChartModelList
  ])
  const showControl = !['六合彩'].includes(data.group_rule)
  return (
    <>
      <PageTab publicState={publicState} />
      <StartFlex
        padding="0 10px"
        flexDirection="column"
        height="auto"
        mt="10px"
      >
        <GameBlockLayout style={{ padding: 0 }}>
          <BetweenFlex height="auto" padding="10px 10px 5px">
            {showControl ? (
              <StartFlex width="auto" onClick={handleOpenChangeCategoryModal}>
                <Text color="#000" fontSize="14px">
                  {category?.label}
                </Text>
                <IconFont
                  className="icon-xl"
                  style={{ fontSize: '8px' }}
                  color={'#AAB7CF'}
                  ml="5px"
                />
              </StartFlex>
            ) : (
              <StartFlex width="auto" />
            )}

            <StartFlex height="22px" width="auto">
              {limitList.map((s, i) => {
                const _active = limit === s
                return (
                  <CenterFlex
                    key={i}
                    width="50px"
                    bg={_active ? 'active' : '#E1F1FF'}
                    color={_active ? '#fff' : 'active'}
                    fontSize="12px"
                    borderRadius="6px"
                    ml="10px"
                    onClick={() => {
                      handleChange('limit', s)
                    }}
                  >
                    {s}期
                  </CenterFlex>
                )
              })}
            </StartFlex>
          </BetweenFlex>
          <GameBlock publicState={publicState} />
          {showControl && (
            <StartFlex
              height="auto"
              justifyContent="flex-end"
              padding="0 10px 10px"
            >
              <StartFlex
                width="auto"
                onClick={() => {
                  handleChange('showPolyline', !showPolyline)
                }}
              >
                <CenterFlex width="20px">
                  <IconFont
                    className={`icon-${showPolyline ? 'xz1' : 'wxz'}`}
                    style={{ fontSize: '14px' }}
                    color={showPolyline ? 'active' : '#AAB7CF'}
                  />
                </CenterFlex>
                <Text
                  color={showPolyline ? 'active' : '#575e71'}
                  fontSize="14px"
                  lineHeight="14px"
                >
                  显示折线
                </Text>
              </StartFlex>
              <StartFlex
                width="auto"
                ml="10px"
                onClick={() => {
                  handleChange('showMissNumber', !showMissNumber)
                }}
              >
                <CenterFlex width="20px">
                  <IconFont
                    className={`icon-${showMissNumber ? 'xz1' : 'wxz'}`}
                    style={{ fontSize: '14px' }}
                    color={showMissNumber ? 'active' : '#AAB7CF'}
                  />
                </CenterFlex>

                <Text
                  color={showMissNumber ? 'active' : '#575e71'}
                  fontSize="14px"
                  lineHeight="14px"
                >
                  遗漏号
                </Text>
              </StartFlex>
            </StartFlex>
          )}
        </GameBlockLayout>
        <GameBlockLayout style={{ padding: 0 }}>
          <Tpl publicState={publicState} key={group_rule} />
        </GameBlockLayout>
      </StartFlex>
    </>
  )
}
