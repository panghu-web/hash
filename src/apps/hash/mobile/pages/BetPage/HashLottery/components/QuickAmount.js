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
import React, { forwardRef, useImperativeHandle } from 'react'
import { useTranslation } from 'react-i18next'
import { RecentlyBet } from './RecentlyBet'
import { Input } from 'components/FormField'

export const QuickAmount = forwardRef(
  ({ publicState = {}, privateState = {}, closeMagnificationModal }, ref) => {
    const { t } = useTranslation()
    const {
      isOpenQuickAmount,
      setIsOpenQuickAmount,
      quickAmount,
      getCurrentEditingAmount,
      isOpenEditQuickAmount,
      setIsOpenEditQuickAmount,
      startEditQuickAmount,
      isOpenBetLogs,
      setIsOpenBetLogs,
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
    const { setAmountUnit, handleQuickAmount } = privateState || {}

    // 暴露给父组件打开快捷金额功能
    useImperativeHandle(ref, () => ({
      openQuickAmount: () => {
        setIsOpenQuickAmount(true)
      },
      closeQuickAmount: () => {
        setIsOpenQuickAmount(false)
      }
    }))

    return (
      <ColumnFlex
        style={{
          position: 'relative'
        }}
      >
        <CenterFlex
          bg="#fff"
          height="25px"
          width="25px"
          padding="10px"
          borderRadius="50%"
          style={{
            position: 'absolute',
            top: '-18px',
            right: '5px'
          }}
          onClick={() => {
            closeMagnificationModal()
            setIsOpenQuickAmount(!isOpenQuickAmount)
            setIsOpenEditQuickAmount(false)
          }}
        >
          <IconFont
            style={{
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'all 0.3s ease-in-out',
              //   旋转180度
              transform: isOpenQuickAmount ? 'rotate(0deg)' : 'rotate(180deg)'
            }}
            color="#575e71"
            className={'icon-chevron_top_double_fill'}
          />
        </CenterFlex>
        <ColumnFlex padding="5px 10px">
          {/* 编辑快捷金额容器 */}
          <AnimatedF
            isExists={isOpenEditQuickAmount}
            animateType="slide"
            flexDirection="column"
            style={{ gap: '8px' }}
            padding="10px"
            borderRadius="10px"
            bg="#fff"
            boxShadow="0 0 12px 0 #cfdff0"
          >
            <BetweenFlex height="auto">
              <Text color="#374151" fontSize="12px">
                {t('编辑快捷金额')}({displayAmount.length}/8)
              </Text>
              <StartFlex width="auto" style={{ gap: '10px' }}>
                <Button
                  height="auto"
                  width="auto"
                  bg="#f97316"
                  padding="3px 6px"
                  color="#fff"
                  fontSize="10px"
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
                  fontSize="10px"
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
                  fontSize="10px"
                  onClick={cancelEditQuickAmount}
                >
                  {t('取消')}
                </Button>
              </StartFlex>
            </BetweenFlex>
            <StartFlex
              style={{ gap: '10px', flexWrap: 'wrap', maxWidth: '90%' }}
            >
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
            isExists={isOpenQuickAmount}
            animateType="slide"
            style={{ gap: '10px' }}
            padding="5px"
            flex={1}
          >
            <Button
              onClick={startEditQuickAmount}
              height="auto"
              width="auto"
              bg="#fff"
              padding="5px 10px"
              style={{
                minWidth: '50px'
              }}
            >
              <IconFont
                color="#575e71"
                className={'icon-bianji-copy'}
                style={{ fontSize: '12px' }}
              />
            </Button>
            <StartFlex
              style={{ gap: '10px', overflowX: 'auto', maxWidth: '100%' }}
            >
              {quickAmount.length
                ? quickAmount.map((s, i) => {
                    return (
                      <Button
                        key={i}
                        height="auto"
                        width="auto"
                        bg="#fff"
                        padding="5px 10px"
                        onClick={() => {
                          setAmountUnit && setAmountUnit(s.value)
                        }}
                      >
                        <Text color="#575e71" fontSize="12px">
                          {s.label}
                        </Text>
                      </Button>
                    )
                  })
                : null}
              <Button
                height="auto"
                width="auto"
                bg="#fecaca"
                padding="5px 10px"
                onClick={() => {
                  handleQuickAmount({ label: '梭哈', value: 1 })
                }}
              >
                <Text color="#dc2626" fontSize="12px">
                  {t('梭哈')}
                </Text>
              </Button>
            </StartFlex>
            <Button
              width="auto"
              borderRadius="8px"
              flexDirection="column"
              height="auto"
              padding="5px 10px"
              bg={'#24B3A2'}
              onClick={() => {
                setIsOpenBetLogs(true)
              }}
            >
              <Text color="#fff" fontSize="12px">
                {t('近期投注')}
              </Text>
            </Button>
          </AnimatedF>
        </ColumnFlex>

        <RecentlyBet
          isExists={isOpenBetLogs}
          closeModal={() => {
            setIsOpenBetLogs(false)
          }}
          privateState={privateState}
          publicState={publicState}
        />
      </ColumnFlex>
    )
  }
)
