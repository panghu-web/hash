import React, { useEffect, useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useSelector, useDispatch } from 'react-redux'
import { fetchProfit } from 'slices/hash'
import { CURRENCY_UNIT } from 'enum'
import { CenterFlex, BetweenFlex, StartFlex, Text, Img } from 'components/El'
import NoData from 'components/NoData'
import CurrencyIcon from 'components/CurrencyIcon'

const ProfitTemplate = () => {
  const { t } = useTranslation()
  const { profit } = useSelector(state => state.hash)
  const { currency: defaultCurrency } = useSelector(state => state.wallet)
  const [profitType, setProfitType] = useState('day')
  const [currency, setCurrency] = useState(defaultCurrency)
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(fetchProfit(profitType, currency)).catch(console.warn)
  }, [profitType, currency, dispatch])

  const fields = useMemo(
    () => [
      {
        label: '排名',
        width: '20%'
      },
      {
        label: '地址/玩家',
        width: '45%'
      },
      {
        label: '盈利',
        width: '35%'
      }
    ],
    []
  )
  const profit_type_list = useMemo(
    () => [
      {
        label: '日',
        value: 'day'
      },
      {
        label: '月',
        value: 'month'
      },
      {
        label: '周',
        value: 'week'
      }
    ],
    []
  )
  const currency_list = useMemo(() => Object.keys(CURRENCY_UNIT), [])
  return (
    <BetweenFlex flexDirection="column" height="auto">
      <BetweenFlex bg="#fff" padding="10px 10px 0" height="auto">
        <StartFlex width="auto" height="34px" style={{ gap: '5px' }}>
          {profit_type_list.map((s, i) => {
            const active = s.value === profitType
            return (
              <CenterFlex
                key={i}
                width="34px"
                fontSize="14px"
                borderRadius="8px"
                color={active ? '#5180f6' : '#909fbb'}
                border={`1px solid ${active ? '#5180f6' : 'transparent'}`}
                fontWeight={active ? '600' : 'normal'}
                onClick={() => {
                  !active && setProfitType(s.value)
                }}
              >
                {s.label}
              </CenterFlex>
            )
          })}
        </StartFlex>
        <StartFlex width="auto" height="34px" style={{ gap: '5px' }}>
          {currency_list.map((s, i) => {
            const active = Number(s) === Number(currency)
            return (
              <CenterFlex
                key={i}
                width="52px"
                fontSize="14px"
                borderRadius="8px"
                color={active ? '#5180f6' : '#909fbb'}
                border={`1px solid ${active ? '#5180f6' : 'transparent'}`}
                fontWeight={active ? '600' : 'normal'}
                onClick={() => {
                  !active && setCurrency(s)
                }}
              >
                {CURRENCY_UNIT[s]}
              </CenterFlex>
            )
          })}
        </StartFlex>
      </BetweenFlex>
      <BetweenFlex
        bg="#fff"
        height="30px"
        borderBottom="1px solid #e7ebf9"
        padding="0 10px"
      >
        {fields.map((s, i) => (
          <CenterFlex
            key={i}
            width={s.width}
            justifyContent={
              s.label === '盈利'
                ? 'flex-end'
                : s.label === '排名'
                ? 'flex-start'
                : 'center'
            }
          >
            <Text color="#575e71" fontSize="12px" textAlign="center">
              {t(s.label)}
            </Text>
          </CenterFlex>
        ))}
      </BetweenFlex>
      {profit?.length > 0 ? (
        <StartFlex
          flexDirection="column"
          height="auto"
          minHeight="220px"
          bg="#fff"
          padding="10px 0"
        >
          {profit.map((s, i) => (
          
            <BetweenFlex key={i} height="40px" bg={i % 2 === 0 ? '#fff' : '#f6f9fe'} padding="0 10px">
              <CenterFlex width={'20%'} justifyContent="flex-start">
                {i < 3 ? (
                  <Img
                    src={require(`assets/icons/r${i + 1}.png`)}
                    width="12px"
                    height="12px"
                  />
                ) : (
                  <Text color="#575e71" fontSize="12px" textAlign="center">
                    {i + 1}
                  </Text>
                )}
              </CenterFlex>
              <Text
                color="#909fbb"
                fontSize="14px"
                textAlign="center"
                width={'45%'}
              >
                {s.address}
              </Text>
              <CenterFlex width={'35%'} justifyContent="flex-end">
                <Text
                  color="active"
                  fontSize="12px"
                  textAlign="center"
                  mr="4px"
                  fontWeight="600"
                >
                  {s.payout_amount}
                </Text>
                <CurrencyIcon type={s.currency} width="12px" />
              </CenterFlex>
            </BetweenFlex>
          ))}
        </StartFlex>
      ) : (
        <CenterFlex height="220px" bg="#fff">
          <NoData height="220px" />
        </CenterFlex>
      )}
    </BetweenFlex>
  )
}

export default ProfitTemplate
