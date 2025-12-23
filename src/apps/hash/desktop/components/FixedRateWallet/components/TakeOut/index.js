import React, { useState } from 'react'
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

const Row = React.memo(function Row({ row, inputs, handleChange, t }) {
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

    // 更新输入值
    handleChange(key, value, from)
    // 计算并更新输出值，保留两位小数
    const calculatedOutput = (value || 0) * rate
    handleChange(outputKey, Number(calculatedOutput.toFixed(2)), null)
  }

  // 处理右边输入框的变化
  const handleOutputChange = value => {
    // 检查余额是否为0
    if (from.limitEnd <= 0) {
      Toast.fail(`余额不足`, 2)
      return
    }
    // 更新输出值
    handleChange(outputKey, value, null)
    // 计算并更新输入值，保留两位小数
    const reverseRate = 1 / rate
    const calculatedInput = (value || 0) * reverseRate
    handleChange(key, Number(calculatedInput.toFixed(2)), from)
  }

  // 处理取出操作
  const handleTakeOut = async () => {
    if (!active) {
      Toast.fail(`${t('兑换限额')}: ${from.limitStart}-${from.limitEnd}`, 2)
      return
    }

    if (!inputVal) {
      Toast.fail(t('请输入金额'), 2)
      return
    }

    try {
      // USDT固率钱包取出到CNY余额：currency=4, to_currency=3
      // CNY固率钱包取出到USDT余额：currency=5, to_currency=0
      const fromCurrency = key === 'usdt' ? 4 : 5
      const toCurrency = key === 'usdt' ? 3 : 0

      const result = await dispatch(
        fetchExchangeFixed({
          amount: inputVal, // 使用左边输入框的值
          currency: fromCurrency,
          to_currency: toCurrency
        })
      ).catch(e => {
        e && Toast.fail(e.message || t('取出失败'), 2)
      })

      if (result) {
        Toast.success(t('取出成功'), 2)
        // 清空输入
        handleChange(key, '', from)
        handleChange(outputKey, '', null)
      }
    } catch (error) {
      error && Toast.fail(error.toString() || t('取出失败'), 2)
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
            {String(rate).slice(0, 5)}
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
          <CurrencyIcon type={key === 'usdt' ? 4 : 5} width="16px" />
        </InputWrapper>
        <CenterFlex width="30px" justifyContent="center">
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
          <CurrencyIcon type={key === 'usdt' ? 3 : 0} width="16px" />
        </InputWrapper>
        <CenterFlex width="48px" justifyContent="center">
          <CenterFlex
            width="48px"
            height="28px"
            bg={active ? '#4088f4' : '#e2f0ff'}
            borderRadius="8px"
            style={{ cursor: 'pointer' }}
            onClick={handleTakeOut}
          >
            <Text fontSize="14px" color={active ? '#fff' : '#4080ff'}>
              {t('取出')}
            </Text>
          </CenterFlex>
        </CenterFlex>
      </BetweenFlex>
    </>
  )
})

Row.displayName = 'FixedRateWithdrawRow'

export default () => {
  const { t } = useTranslation()
  const [inputs, setInputs] = useState({
    usdt: '',
    cny: '',
    usdt_output: '',
    cny_output: ''
  })
  const { exchangeBalance = {} } = useSelector(state => state.hash)
  const { cg_to_u_rate = 0, ug_to_c_rate = 0 } = exchangeBalance
  const { account } = useSelector(state => state.user)

  // 获取固率钱包余额
  const usdtFixedBalance = account ? account[CURRENCY_BALANCE[4]] || 0 : 0
  const cnyFixedBalance = account ? account[CURRENCY_BALANCE[5]] || 0 : 0

  const rows = [
    {
      key: 'usdt',
      title: t('您要取出的USDT固率余额'),
      from: {
        unit: 'USDT',
        icon: require('assets/currency/USDT.png'),
        limitStart: 1,
        limitEnd: usdtFixedBalance
      },
      to: {
        unit: 'CNY',
        icon: require('assets/currency/CNY.png')
      },
      rate: ug_to_c_rate
    },
    {
      key: 'cny',
      title: t('您要取出的CNY固率余额'),
      from: {
        unit: 'CNY',
        icon: require('assets/currency/CNY.png'),
        limitStart: 1,
        limitEnd: cnyFixedBalance
      },
      to: {
        unit: 'USDT',
        icon: require('assets/currency/USDT.png')
      },
      rate: cg_to_u_rate
    }
  ]

  const handleChange = (key, val, limits) => {
    // 确保val是字符串
    const strVal = String(val)
    // 只保留数字和小数点
    let v = strVal.replace(/[^\d.]/g, '')
    // 处理多个小数点的情况
    if (v.split('.').length > 2) {
      v = v.replace(/\.+$/, '')
    }
    // 处理小数点后超过2位的情况
    if (v.includes('.')) {
      const [integer, decimal] = v.split('.')
      v = `${integer}.${decimal.slice(0, 2)}`
    }
    let num = Number(v)
    // 处理NaN的情况
    if (isNaN(num)) {
      num = 0
    }
    // 如果有限制，则应用限制
    if (limits && num > limits.limitEnd) {
      num = limits.limitEnd
    }
    setInputs(prev => ({ ...prev, [key]: num || '' }))
  }

  return (
    <ColumnFlex padding="10px">
      <View>
        {rows.map(r => (
          <Row
            key={r.key}
            row={r}
            inputs={inputs}
            handleChange={handleChange}
            t={t}
          />
        ))}
        <ColumnFlex alignItems="flex-start" mt="15px">
          <Text color="#ff3636" lineHeight="20px" fontSize="14px" mb="10px">
            {t('温馨提示')}
          </Text>
          {[
            t('币种存取按固定汇率兑换'),
            t(
              '您获得的派奖，将以您投注时使用的相同币种，发放至您的固定汇率钱包中'
            ),
            t('您的工资等福利将会按相同币种发放到佣金钱包内'),
            t('该固定汇率钱包余额不可直接提现，如需提现，请将余额取出')
          ].map((tip, idx) => (
            <Text
              key={idx}
              color={idx === 3 ? '#ff3636' : '#575e71'}
              lineHeight="20px"
              fontSize="14px"
              style={{ display: 'flex', alignItems: 'flex-start' }}
              mt="8px"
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
