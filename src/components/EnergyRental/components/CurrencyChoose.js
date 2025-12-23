// 可用币种余额支付

import React, { useEffect } from 'react'
import { BetweenFlex, StartFlex, Text, CenterFlex } from 'components/El'
import { useSelector } from 'react-redux'
import CurrencyIcon from 'components/CurrencyIcon'
import { CURRENCY_BALANCE } from 'enum'
import styled from 'styled-components'
import { Title } from '../Balance'
import { useFormikContext } from 'formik'

// 容器样式
const Container = styled(StartFlex)`
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
`

// 币种选项卡片样式
const CurrencyCard = styled(BetweenFlex)`
  width: 100%;
  height: 48px;
  padding: 0 15px;
  background: ${props =>
    props.selected ? 'linear-gradient(135deg, #f8faff 0%, #fff 100%)' : '#fff'};
  border-radius: 8px;
  border: 2px solid ${props => (props.selected ? '#4080ff' : '#e7ebf9')};
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  box-shadow: ${props =>
    props.selected
      ? '0 4px 20px rgba(64, 128, 255, 0.2)'
      : '0 2px 8px rgba(0, 0, 0, 0.04)'};
  transform: ${props =>
    props.selected ? 'translateY(-2px) scale(1.02)' : 'translateY(0) scale(1)'};
  overflow: hidden;

  &:hover {
    border-color: ${props => (props.selected ? '#4080ff' : '#b8c8e8')};
    box-shadow: ${props =>
      props.selected
        ? '0 6px 25px rgba(64, 128, 255, 0.3)'
        : '0 4px 16px rgba(64, 128, 255, 0.15)'};
    transform: ${props =>
      props.selected
        ? 'translateY(-2px) scale(1.02)'
        : 'translateY(-1px) scale(1.01)'};
  }

  &:active {
    transform: ${props =>
      props.selected
        ? 'translateY(-1px) scale(1.01)'
        : 'translateY(0) scale(1)'};
  }
`

// 币种信息区域
const CurrencyInfo = styled(StartFlex)`
  align-items: center;
  gap: 10px;
  z-index: 1;
  position: relative;
  width: auto;
`

// 币种图标容器
const IconContainer = styled(CenterFlex)`
  width: auto;
  height: auto;
  transform: ${props =>
    props.selected ? 'scale(1.1) rotate(360deg)' : 'scale(1) rotate(0deg)'};
  transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
`

// 币种名称
const CurrencyName = styled(Text)`
  font-size: 14px;
  font-weight: 500;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  transform: ${props =>
    props.isSelected ? 'translateX(2px)' : 'translateX(0)'};
  color: ${props => (props.isSelected ? '#4080ff' : '#333')};
`

// 余额信息区域
const BalanceInfo = styled(StartFlex)`
  align-items: center;
  width: auto;
  gap: 4px;
  z-index: 1;
  position: relative;
`

// 余额标签
const BalanceLabel = styled(Text)`
  color: #909fbb;
  font-size: 12px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  transform: ${props => (props.isSelected ? 'scale(1.05)' : 'scale(1)')};
`

// 余额数量
const BalanceAmount = styled(Text)`
  color: #333;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.3s ease;
  transform: ${props => (props.selected ? 'scale(1.05)' : 'scale(1)')};
`

// 勾选图标容器 - 右下角三角形
const CheckTriangle = styled.div`
  position: absolute;
  bottom: 0;
  right: 0;
  width: 0;
  height: 0;
  border-style: solid;
  border-width: 0 0 20px 20px;
  border-color: transparent transparent #4080ff transparent;
  border-bottom-right-radius: 6px;
  transform: ${props =>
    props.selected
      ? 'scale(1) translate(0, 0)'
      : 'scale(0) translate(10px, 10px)'};
  opacity: ${props => (props.selected ? 1 : 0)};
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  z-index: 2;

  &:after {
    content: '✓';
    position: absolute;
    right: 0;
    bottom: -18px;
    color: white;
    font-size: 10px;
    font-weight: bold;
    line-height: 1;
    z-index: 3;
    transform: ${props =>
      props.selected ? 'rotate(0deg) scale(1)' : 'rotate(-90deg) scale(0)'};
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) 0.1s;
  }
`

export default function CurrencyChoose({ onCurrencyChange }) {
  const { setFieldValue, values } = useFormikContext()
  const { account = {} } = useSelector(state => state.user)
  const { currency: currentCurrency } = useSelector(state => state.wallet)
  // 币种汇率
  const { exchangeBalance } = useSelector(state => state.hash)
  const { t_to_u_o = 0, t_to_c_o = 0 } = exchangeBalance || {}
  // 确定当前选中的币种：优先使用表单值，否则使用Redux中的currency
  const selectedCurrency = values?.currency || String(currentCurrency) || '1'
  // 初始化表单字段：确保表单值和显示状态同步
  useEffect(() => {
    if (setFieldValue && values?.currency) {
      // 如果表单已有币种值，使用表单值
      return
    }

    if (setFieldValue) {
      // 如果表单没有币种值，使用Redux中的currency或默认值
      const defaultCurrency = String(currentCurrency) || '1'
      setFieldValue('currency', defaultCurrency)
    }
  }, [setFieldValue, currentCurrency, values.currency])

  // 获取可用的币种列表和余额
  const currencyOptions = [
    {
      key: '1',
      name: '余额支付',
      icon: '1',
      balance: account[CURRENCY_BALANCE['1']] || '0.0',
      displayName: '余额支付'
    },
    {
      key: '0',
      name: `1TRX≈${t_to_u_o}USDT`,
      icon: '0',
      balance: account[CURRENCY_BALANCE['0']] || '0.0',
      displayName: `1TRX≈${t_to_u_o}USDT`
    },
    {
      key: '3',
      name: `1TRX≈${t_to_c_o.toFixed(4)}CNY`,
      icon: '3',
      balance: account[CURRENCY_BALANCE['3']] || '0.0',
      displayName: `1TRX≈${t_to_c_o.toFixed(4)}CNY`
    }
  ]

  const handleCurrencySelect = currencyKey => {
    // 更新表单值
    if (setFieldValue) {
      setFieldValue('currency', String(currencyKey))
    }

    // 调用外部回调函数
    if (onCurrencyChange) {
      onCurrencyChange(String(currencyKey))
    }
  }
  return (
    <Container>
      <Title>请选择可用币种余额支付</Title>

      {currencyOptions.map(option => {
        const isSelected = selectedCurrency === option.key
        return (
          <CurrencyCard
            key={option.key}
            selected={isSelected}
            onClick={() => handleCurrencySelect(option.key)}
          >
            <CurrencyInfo>
              <IconContainer selected={isSelected}>
                <CurrencyIcon type={option.icon} width="20px" height="20px" />
              </IconContainer>
              <CurrencyName isSelected={isSelected}>
                {option.displayName}
              </CurrencyName>
            </CurrencyInfo>

            <BalanceInfo>
              <BalanceLabel isSelected={isSelected}>可用:</BalanceLabel>
              <BalanceAmount selected={isSelected}>
                {option.balance}
              </BalanceAmount>
            </BalanceInfo>

            {/* 勾选图标 - 右下角三角形 */}
            {isSelected && <CheckTriangle selected={isSelected} />}
          </CurrencyCard>
        )
      })}
    </Container>
  )
}
