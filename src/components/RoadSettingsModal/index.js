import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { setVisible } from 'slices/ui'
import MessageModel from 'components/MessageModel'
import { CenterFlex, ColumnFlex, Text, Grid, StartFlex } from 'components/El'
import { styleCommon } from 'components/PopupKit'

// 好路设置选项数据
const roadPatterns = [
  {
    name: '长(*)',
    type: 'long',
    pattern: [
      { row: 0, col: 0, type: 'red' },
      { row: 1, col: 0, type: 'red' },
      { row: 2, col: 0, type: 'red' },
      { row: 3, col: 0, type: 'red' },
      { row: 4, col: 0, type: 'red' }
    ]
  },
  {
    name: '大路单跳',
    type: 'bigroad_jump',
    pattern: [
      { row: 0, col: 0, type: 'red' },
      { row: 0, col: 1, type: 'blue' },
      { row: 0, col: 2, type: 'red' },
      { row: 0, col: 3, type: 'blue' }
    ]
  },
  {
    name: '大路双跳',
    type: 'bigroad_double_jump',
    pattern: [
      { row: 0, col: 0, type: 'red' },
      { row: 1, col: 0, type: 'red' },
      { row: 0, col: 1, type: 'blue' },
      { row: 1, col: 1, type: 'blue' },
      { row: 0, col: 2, type: 'red' },
      { row: 1, col: 2, type: 'red' },
      { row: 0, col: 3, type: 'blue' },
      { row: 1, col: 3, type: 'blue' }
    ]
  },
  {
    name: '拍拍连',
    type: 'paipai_chain',
    pattern: [
      { row: 0, col: 0, type: 'red' },
      { row: 1, col: 0, type: 'red' },
      { row: 2, col: 0, type: 'red' },
      { row: 0, col: 1, type: 'blue' },
      { row: 1, col: 1, type: 'blue' },
      { row: 0, col: 2, type: 'red' },
      { row: 1, col: 2, type: 'red' },
      { row: 0, col: 3, type: 'blue' },
      { row: 1, col: 3, type: 'blue' },
      { row: 2, col: 3, type: 'blue' },
      { row: 0, col: 4, type: 'red' },
      { row: 1, col: 4, type: 'red' }
    ]
  },
  {
    name: '一厅两房',
    type: 'one_living_two_rooms',
    pattern: [
      { row: 0, col: 0, type: 'red' },
      { row: 0, col: 1, type: 'blue' },
      { row: 1, col: 1, type: 'blue' },
      { row: 0, col: 2, type: 'red' },
      { row: 0, col: 3, type: 'blue' },
      { row: 1, col: 3, type: 'blue' }
    ]
  },
  {
    name: '逢(*)跳',
    type: 'meet_jump',
    pattern: [
      { row: 0, col: 0, type: 'red' },
      { row: 0, col: 1, type: 'blue' },
      { row: 1, col: 1, type: 'blue' },
      { row: 0, col: 2, type: 'red' },
      { row: 0, col: 3, type: 'blue' },
      { row: 0, col: 4, type: 'red' },
      { row: 0, col: 5, type: 'blue' },
      { row: 1, col: 5, type: 'blue' },
      { row: 0, col: 6, type: 'red' }
    ]
  },
  {
    name: '连(*)连',
    type: 'chain_chain',
    pattern: [
      { row: 0, col: 0, type: 'red' },
      { row: 1, col: 0, type: 'red' },
      { row: 0, col: 1, type: 'blue' },
      { row: 1, col: 1, type: 'blue' },
      { row: 0, col: 2, type: 'red' },
      { row: 1, col: 2, type: 'red' },
      { row: 2, col: 2, type: 'red' },
      { row: 0, col: 3, type: 'blue' },
      { row: 0, col: 4, type: 'red' },
      { row: 1, col: 4, type: 'red' },
      { row: 0, col: 5, type: 'blue' },
      { row: 0, col: 6, type: 'red' }
    ]
  },
  {
    name: '斜坡路',
    type: 'slope_road',
    pattern: [
      { row: 0, col: 0, type: 'red' },
      { row: 0, col: 1, type: 'blue' },
      { row: 1, col: 1, type: 'blue' },
      { row: 0, col: 2, type: 'red' },
      { row: 1, col: 2, type: 'red' },
      { row: 2, col: 2, type: 'red' },
      { row: 0, col: 3, type: 'blue' },
      { row: 1, col: 3, type: 'blue' },
      { row: 2, col: 3, type: 'blue' },
      { row: 3, col: 3, type: 'blue' },
      { row: 0, col: 4, type: 'red' },
      { row: 1, col: 4, type: 'red' },
      { row: 2, col: 4, type: 'red' },
      { row: 3, col: 4, type: 'red' },
      { row: 4, col: 4, type: 'red' }
    ]
  }
]

// 好路设置弹窗内容
const RoadSettingsModalContent = ({ hideClick, extra = {} }) => {
  const { t } = useTranslation()
  const { selectedPatterns = [], onConfirm } = extra
  const [selected, setSelected] = useState(selectedPatterns || [])

  const handleTogglePattern = patternName => {
    setSelected(prev =>
      prev.includes(patternName)
        ? prev.filter(name => name !== patternName)
        : [...prev, patternName]
    )
  }

  const handleConfirm = () => {
    if (onConfirm) {
      onConfirm(selected)
    }
    hideClick()
  }

  // 渲染单个路单图案
  const renderPattern = pattern => {
    const grid = []
    for (let row = 0; row < 6; row++) {
      for (let col = 0; col < 8; col++) {
        const cell = pattern.pattern.find(p => p.row === row && p.col === col)

        const isEmpty = !cell
        const size = isEmpty ? 8 : 12

        const borderColor = cell
          ? cell.type === 'red'
            ? '#ff3636'
            : '#4080ff'
          : 'transparent'

        grid.push(
          <CenterFlex
            key={`${row}-${col}`}
            width={`${size}px`}
            height={`${size}px`}
            borderRadius="50%"
            bg={isEmpty ? '#dcdcdc' : '#ffffff'} // 灰色空格背景
            border={cell ? `2px solid ${borderColor}` : 'none'}
            boxSizing="border-box"
            style={{
              transition: 'all 0.15s'
            }}
          />
        )
      }
    }

    return (
      <Grid
        gridTemplateColumns="repeat(8, 12px)"
        gridGap="4px"
        style={{ justifyContent: 'center' }}
      >
        {grid}
      </Grid>
    )
  }

  return (
    <ColumnFlex bg="#fff" padding="10px" style={{ gap: '16px' }}>
      <Grid
        gridTemplateColumns="repeat(auto-fit, minmax(150px, 1fr))"
        gridGap="12px"
        style={{
          maxHeight: '60vh',
          overflowY: 'auto',
          // 限制整个Grid最大宽度，保证不会超过3列
          maxWidth: 'calc(100%)', // 3列+2个间距
          margin: '0 auto'
        }}
      >
        {roadPatterns.map((pattern, index) => {
          const isSelected = selected.includes(pattern.type)
          return (
            <ColumnFlex
              key={index}
              padding="12px"
              borderRadius="8px"
              bg="#f6f9fe"
              style={{
                gap: '8px',
                position: 'relative',
                cursor: 'pointer'
              }}
              onClick={() => handleTogglePattern(pattern.type)}
            >
              {isSelected && (
                <CenterFlex
                  width="20px"
                  height="20px"
                  borderRadius="50%"
                  bg="#4080ff"
                  style={{
                    position: 'absolute',
                    top: '4px',
                    right: '4px'
                  }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24">
                    <path
                      fill="#fff"
                      d="M20.285 6.709l-11.025 11.025-5.545-5.545 1.414-1.414 4.131 4.131 9.611-9.611z"
                    />
                  </svg>
                </CenterFlex>
              )}
              <StartFlex>
                <Text
                  color="#575e71"
                  fontSize="12px"
                  fontWeight="600"
                  textAlign="center"
                >
                  {t(pattern.name)}
                </Text>
              </StartFlex>
              {renderPattern(pattern)}
            </ColumnFlex>
          )
        })}
      </Grid>

      {/* 确定按钮 */}
      <CenterFlex
        color="white"
        fontSize="14px"
        bg="active"
        borderRadius="8px"
        height="44px"
        onClick={handleConfirm}
        style={{ cursor: 'pointer' }}
      >
        {t('确定')}
      </CenterFlex>
    </ColumnFlex>
  )
}

// 好路设置弹窗
const RoadSettingsModal = () => {
  const { t } = useTranslation()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const dispatch = useDispatch()
  const show = visible && type === 'RoadSettings'
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t('好路设置')}
      buttonShow={false}
      extra={extra}
      Contents={RoadSettingsModalContent}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
      style={{
        ...styleCommon,
        width: '90%',
        maxWidth: '600px'
      }}
    />
  ) : null
}

export default RoadSettingsModal
