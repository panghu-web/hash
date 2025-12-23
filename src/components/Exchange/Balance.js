import React, { Fragment } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import {
  BetweenFlex,
  CenterFlex,
  StartFlex,
  Text,
  Img,
  ColumnFlex
} from 'components/El'
import Service from 'components/Service'
import { Dropdown } from './App'
import { Toast } from 'antd-mobile'
import { CURRENCY_UNIT } from 'enum'
import useExchangeBalance from 'hooks/useExchangeBalance'
import CurrencyIcon from 'components/CurrencyIcon'

const Input = styled.input`
  box-sizing: border-box;
  font-size: 14px;
  border: none;
  height: auto;
  color: ${p => p.theme.colors.active};
  ::placeholder {
    color: #aab7cf;
    font-size: 14px;
  }
`
const View = styled.div`
  width: 100%;
  height: auto;
  flex-direction: column;
  padding: 0;
  background-color: #fff;
  border-radius: 8px;
  box-sizing: border-box;
  display: flex;
  padding: 15px;
  align-items: center;
  border-radius: 8px;
`

export default () => {
  const { t } = useTranslation()
  const {
    info,
    input,
    setInput,
    from,
    setFrom,
    fromOptions,
    to,
    setTo,
    toOptions,
    get,
    active,
    handleSubmit,
    loading,
    currentBalance = 0
  } = useExchangeBalance()

  return (
    <Fragment>
      <View>
        <BetweenFlex height="auto">
          <Text fontSize="14px" color="#575e71">
            {t('兑换额度')}
          </Text>

          <Text color="#333" fontSize="14px">
            {t('汇率')}：
            <Text color="active" fontSize="14px">
              1 {info?.fromUnit} = {info?.rate} {info?.toUnit}
            </Text>
          </Text>
        </BetweenFlex>
        <StartFlex
          style={{
            gap: '5px'
          }}
        >
          <Text color="#333" fontSize="14px">
            {t('当前钱包余额')}
          </Text>
          <CurrencyIcon type={from} value={currentBalance} />
          <Text color="active" fontSize="14px">
            {currentBalance}
          </Text>
        </StartFlex>
        <StartFlex bg="#e7ebf9" borderRadius="8px" mt="10px">
          <ColumnFlex>
            <StartFlex
              bg="#fff"
              padding="10px"
              alignItems="flex-start"
              border="1px solid #e7ebf9"
              borderRadius="8px 8px 0 0"
              style={{ position: 'relative', gap: '10px' }}
            >
              <Text color="#575e71" fontSize="14px">
                {t('使用')}
              </Text>
              <Input
                type="number"
                placeholder={`${t('限额')}${info?.limitStart}-${
                  info?.limitEnd
                }`}
                value={input}
                onChange={e => {
                  let v = e.target.value.replace(/[^\d]/gi, '')
                  let value = v >= info?.limitEnd ? info?.limitEnd : v
                  e.target.value = value
                  setInput(value)
                }}
                autoFocus={true}
              />
              <Dropdown
                item={{
                  value: from,
                  unit: CURRENCY_UNIT[from]
                }}
                options={fromOptions}
                onChange={v => {
                  setFrom(v.value)
                  setInput('')
                }}
              />
            </StartFlex>

            <BetweenFlex
              padding="10px"
              bg="#fff"
              flexDirection="column"
              alignItems="flex-start"
              border="1px solid #e7ebf9"
              borderRadius="0 0 8px 8px"
              style={{ position: 'relative' }}
            >
              <StartFlex width="auto" height="auto" style={{ gap: '10px' }}>
                <Text color="#575e71" fontSize="14px">
                  {t('兑换')}
                </Text>
                <Text color="#575e71" fontSize="14px">
                  ≈&nbsp;
                </Text>
                <Text color="active" fontSize="14px">
                  {get?.toFixed(2)}
                </Text>
              </StartFlex>
              <Dropdown
                item={{
                  value: to,
                  unit: CURRENCY_UNIT[to]
                }}
                options={toOptions}
                onChange={v => {
                  setTo(v.value)
                  setInput('')
                }}
              />
            </BetweenFlex>
          </ColumnFlex>
          <Img
            margin="0 10px"
            src={require('assets/icons/exc.png')}
            width="20px"
            height="20px"
            onClick={() => {
              const _to = to
              const _from = from
              setFrom(_to)
              setTo(_from)
              setInput('')
            }}
          />
        </StartFlex>

        <Text color="#ff3636" lineHeight="20px" fontSize="14px" mt="5px">
          {t('兑换金额最低')}
          <Text color="active" lineHeight="20px" fontSize="14px">
            {info?.limitStart} {info?.fromUnit}
          </Text>
          ，{t('汇率为实时汇率')}
        </Text>
        <CenterFlex
          mt="10px"
          height="40px"
          borderRadius="8px"
          bg={active ? 'active' : '#c5cee0'}
          onClick={() => {
            if (loading) return
            if (!active) {
              Toast.fail(
                <CenterFlex flexDirection="column">
                  <Text fontSize="14px" color="#fff">
                    {t('兑换限额')}
                  </Text>
                  <Text fontSize="14px" color="#fff">
                    {info?.limitStart}-{info?.limitEnd} {info?.fromUnit}
                  </Text>
                </CenterFlex>,
                2
              )
            } else {
              handleSubmit()
            }
          }}
        >
          <Text fontSize="14px" color={active ? 'white' : '#909fbb'}>
            {t('确定兑换')}
          </Text>
        </CenterFlex>

        <Text color="#ff3636" lineHeight="20px" fontSize="14px" mt="10px">
          {t('实时汇率浮动，以兑换时实时汇率为准')}
        </Text>
      </View>
      <Service />
    </Fragment>
  )
}
