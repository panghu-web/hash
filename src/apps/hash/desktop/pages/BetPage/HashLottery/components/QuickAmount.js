import {
  AnimatedF,
  BetweenFlex,
  Button,
  CenterFlex,
  ColumnFlex,
  StartFlex,
  Text
} from 'components/El'
import { useQuickAmount } from 'hooks/useGamePrivateState'
import IconFont from 'components/IconFont2'
import React from 'react'
import { useTranslation } from 'react-i18next'
import { Input } from 'components/FormField'

export const QuickAmount = ({ privateState = {} }) => {
  const { t } = useTranslation()
  const {
    quickAmount,
    getCurrentEditingAmount,
    isOpenEditQuickAmount,
    startEditQuickAmount,
    resetQuickAmount,
    saveQuickAmount,
    cancelEditQuickAmount,
    deleteQuickAmount,
    addQuickAmount,
    inputQuickAmount,
    setInputQuickAmount
  } = useQuickAmount()

  // 获取当前要显示的金额列表（编辑时显示临时数据，否则显示真实数据）
  const displayAmount = getCurrentEditingAmount()
  const { setAmountUnit, amountUnit } = privateState || {}
  return (
    <ColumnFlex
      style={{
        position: 'relative'
      }}
    >
      <ColumnFlex padding="5px 12px">
        {/* 编辑快捷金额容器 */}
        <AnimatedF
          isExists={isOpenEditQuickAmount}
          animateType="slide"
          flexDirection="column"
          style={{
            gap: '8px',
            position: 'absolute',
            top: '50px',
            right: '0',
            zIndex: '2'
          }}
          height="200px"
          padding="12px"
          borderRadius="12px"
          bg="#fff"
          boxShadow="0 0 12px 0 #cfdff0"
        >
          <BetweenFlex height="auto">
            <Text color="#374151" fontSize="12px">
              {t('编辑快捷金额')}({displayAmount.length}/8)
            </Text>
            <StartFlex width="auto" style={{ gap: '12px' }}>
              <Button
                height="auto"
                width="auto"
                bg="#f97316"
                padding="3px 6px"
                color="#fff"
                fontSize="12px"
                onClick={() => {
                  resetQuickAmount()
                }}
              >
                {t('恢复默认')}
              </Button>
              <Button
                height="auto"
                width="auto"
                bg="active"
                padding="3px 6px"
                color="#fff"
                fontSize="12px"
                onClick={() => {
                  saveQuickAmount()
                }}
              >
                {t('保存')}
              </Button>
              <Button
                height="auto"
                width="auto"
                bg="#d1d5db"
                padding="3px 6px"
                color="#374151"
                fontSize="12px"
                onClick={cancelEditQuickAmount}
              >
                {t('取消')}
              </Button>
            </StartFlex>
          </BetweenFlex>
          <StartFlex style={{ gap: '12px', flexWrap: 'wrap', maxWidth: '90%' }}>
            {displayAmount.map((s, i) => {
              return (
                <Button
                  style={{
                    gap: '5px',
                    display: 'flex',
                    alignItems: 'center'
                  }}
                  key={i}
                  height="auto"
                  width="auto"
                  bg="#f3f4f6"
                  padding="5px"
                >
                  <Text color="#575e71" fontSize="12px">
                    {s.label}
                  </Text>
                  <IconFont
                    onClick={() => {
                      deleteQuickAmount(i)
                    }}
                    color="#ef4444"
                    className={'icon-close'}
                    style={{ fontSize: '8px' }}
                  />
                </Button>
              )
            })}
          </StartFlex>
          <BetweenFlex flex="1" height="20px">
            <Input
              value={inputQuickAmount}
              onChange={event => {
                setInputQuickAmount(event.target.value)
              }}
              style={{ width: '80%', height: '20px', fontSize: '12px' }}
              placeholder={
                displayAmount.length >= 8
                  ? t('已达到最大数量')
                  : t('输入金额,最小1,最大10000')
              }
              disabled={displayAmount.length >= 8}
            />
            <Button
              width="auto"
              style={{
                display: 'flex',
                alignItems: 'center'
              }}
              disabled={!inputQuickAmount || displayAmount.length >= 8}
              height="20px"
              bg={
                !inputQuickAmount || displayAmount.length >= 8
                  ? '#d1d5db'
                  : 'active'
              }
              padding="15px"
              color="#fff"
              fontSize="12px"
              onClick={addQuickAmount}
            >
              {t('添加')}
            </Button>
          </BetweenFlex>
          <StartFlex>
            <Text color="#6b7280" fontSize="12px">
              {displayAmount.length >= 8
                ? t('已达到最大数量，请先删除现有金额后再添加')
                : t('最多只能设置8个快捷金额')}
            </Text>
          </StartFlex>
        </AnimatedF>
        {/* 快捷金额主容器 */}
        <AnimatedF
          isExists={true}
          animateType="slide"
          style={{ gap: '12px' }}
          padding="5px"
          flex={1}
        >
          <CenterFlex
            onClick={startEditQuickAmount}
            height="auto"
            width="auto"
            padding="5px 12px"
            bg="#e1f1ff"
            borderRadius="4px"
            style={{
              cursor: 'pointer',
              gap: '5px'
            }}
          >
            <IconFont
              color="active"
              className={'icon-bianji-copy'}
              style={{ fontSize: '12px' }}
            />
            <Text color="active" fontSize="12px">
              {t('编辑')}
            </Text>
          </CenterFlex>
          <StartFlex
            height="22px"
            ml="12px"
            width="auto"
            borderRadius="4px"
            border={`1px solid #4080FF`}
          >
            {quickAmount.length
              ? quickAmount.map((s, i) => {
                  const active = amountUnit === s.value
                  return (
                    <CenterFlex
                      key={i}
                      fontSize="12px"
                      width="auto"
                      padding="5px 12px"
                      bg={active ? 'active' : 'transparent'}
                      color={active ? '#fff' : 'active'}
                      borderRight={`1px solid ${
                        i < quickAmount.length - 1 ? '#4080FF' : 'transparent'
                      }`}
                      style={{
                        cursor: 'pointer'
                      }}
                      onClick={() => {
                        setAmountUnit && setAmountUnit(s.value)
                      }}
                    >
                      {s.label}
                    </CenterFlex>
                  )
                })
              : null}
          </StartFlex>
        </AnimatedF>
      </ColumnFlex>
    </ColumnFlex>
  )
}
