import React, { useState, useRef } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { useSelector, useDispatch } from 'react-redux'
import { BetweenFlex, CenterFlex, Text, ColumnFlex } from 'components/El'
import { fetchExchangeFixed } from 'slices/hash'
import { Toast } from 'antd-mobile'
import CurrencyIcon from 'components/CurrencyIcon'
import { CURRENCY_BALANCE } from 'enum'

const Input = styled.input`
  box-sizing: border-box;
  font-size: 14px;
  border: none;
  height: auto;
  width: calc(100% - 24px);
  color: ${p => p.theme.colors.active};
  ::placeholder {
    color: #aab7cf;
    font-size: 14px;
  }
`
const View = styled(ColumnFlex)`
  width: 100%;
  max-width: 600px;
  min-width: 320px;
  margin: 0 auto;
  height: auto;
  flex-direction: column;
  background-color: #fff;
  border-radius: 8px;
  box-sizing: border-box;
  padding: 15px;
  align-items: center;
  box-shadow: 0px 0px 12px 0px #cfdff0;
`

const InputWrapper = styled(BetweenFlex)`
  padding: 12px;
  width: 42%;
  height: auto;
  border: 1px solid #e7ebf9;
  border-radius: 8px;
  background: #fff;
  gap: 8px;
`

const Row = React.memo(function Row({ row, inputs, handleChange, setInputs, t }) {
  const { key, title, from, to, rate } = row
  const inputVal = inputs[key]
  const outputKey = key === 'usdt' ? 'cny_output' : 'usdt_output'
  const outputVal = inputs[outputKey]
  const active =
    inputVal && inputVal >= from.limitStart && inputVal <= from.limitEnd
  const dispatch = useDispatch()

  // 处理左边输入框的变化
  const handleInputChange = value => {
    // 检查余额是否为0
    if (from.limitEnd <= 0) {
      Toast.fail(`余额不足`, 2)
      return
    }

    // 先处理输入值的限制和格式化
    const strVal = String(value)
    let v = strVal.replace(/[^\d.]/g, '')
    if (v.split('.').length > 2) {
      v = v.replace(/\.+$/, '')
    }
    if (v.includes('.')) {
      const [integer, decimal] = v.split('.')
      v = `${integer}.${decimal.slice(0, 2)}`
    }
    let num = Number(v)
    if (isNaN(num)) {
      num = 0
    }
    
    // 应用余额限制
    let finalValue = num
    if (num > from.limitEnd) {
      finalValue = Math.floor(from.limitEnd * 100) / 100
    }
    
    // 使用处理后的值计算汇率
    const calculatedOutput = finalValue * rate
    
    // 同时更新两个值，确保一致性，输出值保留两位小数
    setInputs(prev => ({
      ...prev,
      [key]: finalValue === 0 ? '' : finalValue,
      [outputKey]: calculatedOutput === 0 ? '' : Number(calculatedOutput.toFixed(2))
    }))
  }

  // 处理右边输入框的变化
  const handleOutputChange = value => {
    // 检查余额是否为0
    if (from.limitEnd <= 0) {
      Toast.fail(`余额不足`, 2)
      return
    }
    
    // 先处理输出值的格式化
    const strVal = String(value)
    let v = strVal.replace(/[^\d.]/g, '')
    if (v.split('.').length > 2) {
      v = v.replace(/\.+$/, '')
    }
    if (v.includes('.')) {
      const [integer, decimal] = v.split('.')
      v = `${integer}.${decimal.slice(0, 2)}`
    }
    let num = Number(v)
    if (isNaN(num)) {
      num = 0
    }
    
    // 计算对应的输入值
    const reverseRate = 1 / rate
    const calculatedInput = num * reverseRate
    
    // 应用输入值的余额限制
    let finalInputValue = calculatedInput
    let finalOutputValue = num
    
    if (calculatedInput > from.limitEnd) {
      finalInputValue = Math.floor(from.limitEnd * 100) / 100
      // 重新计算输出值以保持一致性
      finalOutputValue = finalInputValue * rate
    }
    
    // 同时更新两个值，确保一致性，输入值和输出值都保留两位小数
    setInputs(prev => ({
      ...prev,
      [key]: finalInputValue === 0 ? '' : Number(finalInputValue.toFixed(2)),
      [outputKey]: finalOutputValue === 0 ? '' : Number(finalOutputValue.toFixed(2))
    }))
  }

  // 处理存入操作
  const handleDeposit = async () => {
    if (!active) {
      Toast.fail(`${t('兑换限额')}: ${from.limitStart}-${from.limitEnd}`, 2)
      return
    }

    if (!inputVal) {
      Toast.fail(t('请输入金额'), 2)
      return
    }

    try {
      // USDT余额只能转入CNY固率钱包：currency=0, to_currency=5
      // CNY余额只能转入USDT固率钱包：currency=3, to_currency=4
      const fromCurrency = key === 'usdt' ? 0 : 3
      const toCurrency = key === 'usdt' ? 5 : 4

      const result = await dispatch(
        fetchExchangeFixed({
          amount: inputVal, // 使用左边输入框的值
          currency: fromCurrency,
          to_currency: toCurrency
        })
      ).catch(e => {
        e && Toast.fail(e.message || t('存入失败'), 2)
      })

      if (result) {
        Toast.success(t('存入成功'), 2)
        // 清空输入
        setInputs(prev => ({
          ...prev,
          [key]: '',
          [outputKey]: ''
        }))
      }
    } catch (error) {
      error && Toast.fail(error.toString() || t('存入失败'), 2)
    }
  }

  return (
    <>
      <BetweenFlex height="auto" mt="15px">
        <Text fontSize="14px" color="#575e71">
          {title}
        </Text>

        <Text color="#333" fontSize="14px">
          {t('汇率')}：
          <Text color="#4088f4" fontSize="14px">
            {rate}
          </Text>
        </Text>
      </BetweenFlex>
      <BetweenFlex
        height="auto"
        mt="10px"
        style={{ width: '100%', gap: '10px' }}
      >
        <InputWrapper>
          <Input
            type="number"
            placeholder={`${from.limitStart}-${from.limitEnd}`}
            value={inputVal}
            onChange={e => handleInputChange(e.target.value)}
          />
          <CurrencyIcon type={key === 'usdt' ? 0 : 3} width="16px" />
        </InputWrapper>
        <CenterFlex justifyContent="center" width="30px">
          <Text fontSize="24px" color="#575e71">
            =
          </Text>
        </CenterFlex>
        <InputWrapper>
          <Input
            type="number"
            placeholder={`${t('请输入')}${to.unit}${t('金额')}`}
            value={outputVal}
            onChange={e => handleOutputChange(e.target.value)}
          />
          <CurrencyIcon type={key === 'usdt' ? 5 : 4} width="16px" />
        </InputWrapper>
        <CenterFlex width="48px" justifyContent="center">
          <CenterFlex
            width="48px"
            height="28px"
            bg={active ? '#4088f4' : '#e2f0ff'}
            borderRadius="8px"
            style={{ cursor: 'pointer' }}
            onClick={handleDeposit}
          >
            <Text fontSize="14px" color={active ? '#fff' : '#4080ff'}>
              {t('存入')}
            </Text>
          </CenterFlex>
        </CenterFlex>
      </BetweenFlex>
    </>
  )
})

Row.displayName = 'FixedRateDepositRow'

export default () => {
  const { t } = useTranslation()
  const ref = useRef()
  const [inputs, setInputs] = useState({
    usdt: '',
    cny: '',
    usdt_output: '',
    cny_output: ''
  })
  const { exchangeBalance = {} } = useSelector(state => state.hash)
  const { u_to_cg_rate = 0, c_to_ug_rate = 0 } = exchangeBalance
  const { account } = useSelector(state => state.user)

  // 获取普通钱包余额
  const usdtBalance = account ? account[CURRENCY_BALANCE[0]] || 0 : 0
  const cnyBalance = account ? account[CURRENCY_BALANCE[3]] || 0 : 0

  const rows = [
    {
      key: 'usdt',
      title: t('您要存入的USDT余额'),
      from: {
        unit: 'USDT',
        icon: require('assets/currency/USDT.png'),
        limitStart: 1,
        limitEnd: usdtBalance
      },
      to: {
        unit: 'CNY',
        icon: require('assets/currency/CNY.png')
      },
      rate: u_to_cg_rate
    },
    {
      key: 'cny',
      title: t('您要存入的CNY余额'),
      from: {
        unit: 'CNY',
        icon: require('assets/currency/CNY.png'),
        limitStart: 1,
        limitEnd: cnyBalance
      },
      to: {
        unit: 'USDT',
        icon: require('assets/currency/USDT.png')
      },
      rate: c_to_ug_rate
    }
  ]

  const handleChange = (key, val) => {
    setInputs(prev => ({ ...prev, [key]: val }))
  }

  return (
    <ColumnFlex padding="10px">
      <View ref={ref}>
        {rows.map(r => (
          <Row
            key={r.key}
            row={r}
            inputs={inputs}
            handleChange={handleChange}
            setInputs={setInputs}
            t={t}
          />
        ))}
        <ColumnFlex alignItems="flex-start" mt="5px">
          <Text color="#ff3636" lineHeight="20px" fontSize="14px" mb="4px">
            {t('温馨提示')}
          </Text>
          {[
            t('USDT余额只能转入CNY固率钱包，CNY余额只能转入USDT固率钱包'),
            t('币种存取按固定汇率兑换'),
            t(
              '您获得的派奖，将以您投注时使用的相同币种，发放至您的固定汇率钱包中'
            ),
            t('您的工资等福利将会按相同币种发放到佣金钱包内'),
            t('该固定汇率钱包余额不可直接提现，如需提现，请将余额取出')
          ].map((tip, idx, arr) => (
            <Text
              key={idx}
              color={idx === arr.length - 1 ? '#ff3636' : '#575e71'}
              lineHeight="20px"
              fontSize="14px"
              style={{ display: 'flex', alignItems: 'flex-start' }}
              mt="4px"
            >
              <span style={{ marginRight: 4 }}>•</span>
              <span style={{ flex: 1 }}>{tip}</span>
            </Text>
          ))}
        </ColumnFlex>
      </View>
    </ColumnFlex>
  )
}
