import React, { useEffect, useState, useMemo, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { useSelector, useDispatch } from 'react-redux'
import { fetchProfit } from 'slices/hash'
import { CURRENCY_UNIT } from 'enum'
import { CenterFlex, BetweenFlex, StartFlex, Text, Img } from 'components/El'
import NoData from 'components/NoData'
import CurrencyIcon from 'components/CurrencyIcon'
import { ListLoading } from 'components/Loading'

const ProfitTemplate = () => {
  const { t } = useTranslation()
  const { profit } = useSelector(state => state.hash)
  const { currency: defaultCurrency } = useSelector(state => state.wallet)
  const [profitType, setProfitType] = useState('day')
  const [currency, setCurrency] = useState(defaultCurrency)
  const dispatch = useDispatch()
  const [loading, setLoading] = useState(false)
  const fetchData = useCallback(async () => {
    setLoading(true)
    try {
      await dispatch(fetchProfit(profitType, currency))
    } catch (error) {
      console.warn(error)
    } finally {
      setLoading(false)
    }
  }, [profitType, currency, dispatch])

  useEffect(() => {
    fetchData()
  }, [fetchData])
  const fields = useMemo(
    () => [
      {
        label: '排名',
        width: '30%'
      },
      {
        label: '地址/玩家',
        width: '40%'
      },
      {
        label: '盈利',
        width: '30%'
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
    <BetweenFlex
      flexDirection="column"
      height="auto"
      style={{ position: 'relative' }}
    >
      <CenterFlex
        bg="#fff"
        padding="0 10px 10px"
        height="auto"
        style={{ gap: '50px' }}
      >
        <StartFlex width="auto" height="34px" style={{ gap: '15px' }}>
          {profit_type_list.map((s, i) => {
            const active = s.value === profitType
            return (
              <CenterFlex
                key={i}
                width="40px"
                fontSize="16px"
                borderRadius="8px"
                color={active ? '#5180f6' : '#909fbb'}
                border={`1px solid ${active ? '#5180f6' : 'transparent'}`}
                fontWeight={active ? '600' : 'normal'}
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  !active && setProfitType(s.value)
                }}
              >
                {s.label}
              </CenterFlex>
            )
          })}
        </StartFlex>
        <StartFlex width="auto" height="34px" style={{ gap: '15px' }}>
          {currency_list.map((s, i) => {
            const active = Number(s) === Number(currency)
            return (
              <CenterFlex
                key={i}
                width="60px"
                fontSize="16px"
                borderRadius="8px"
                color={active ? '#5180f6' : '#909fbb'}
                border={`1px solid ${active ? '#5180f6' : 'transparent'}`}
                fontWeight={active ? '600' : 'normal'}
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  !active && setCurrency(s)
                }}
              >
                {CURRENCY_UNIT[s]}
              </CenterFlex>
            )
          })}
        </StartFlex>
      </CenterFlex>
      <BetweenFlex
        bg="#fff"
        height="50px"
        borderBottom="1px solid #e7ebf9"
        padding="0 20px"
      >
        {fields.map((s, i) => (
          <CenterFlex
            key={i}
            width={s.width}
            justifyContent={
             i===fields.length-1
                ? 'flex-end'
                : i===0
                ? 'flex-start'
                : 'center'
            }
          >
            <Text Text color="#575e71" fontSize="18px">
              {t(s.label)}
            </Text>
          </CenterFlex>
        ))}
      </BetweenFlex>
      {profit?.length > 0 ? (
        <StartFlex
          flexDirection="column"
          height="auto"
          minHeight="250px"
          bg="#fff"
        >
          {profit.map((s, i) => (
            <BetweenFlex
              key={i}
              height="50px"
              bg={i % 2 === 0 ? '#fff' : '#f6f9fe'}
              padding="0 20px"
            >
              <CenterFlex width={'30%'} justifyContent="flex-start">
                {i < 3 ? (
                  <Img
                    src={require(`assets/icons/r${i + 1}.png`)}
                    width="16px"
                    height="16px"
                  />
                ) : (
                  <Text color="#575e71" fontSize="14px" textAlign="center">
                    {i + 1}
                  </Text>
                )}
              </CenterFlex>
              <Text
                color="#909fbb"
                fontSize="16px"
                textAlign="center"
                width={'40%'}
              >
                {s.address}
              </Text>
              <CenterFlex width={'30%'} justifyContent="flex-end">
                <Text
                  color="active"
                  fontSize="16px"
                  textAlign="center"
                  mr="4px"
                  fontWeight="600"
                >
                  {s.payout_amount}
                </Text>
                <CurrencyIcon type={s.currency} width="14px" />
              </CenterFlex>
            </BetweenFlex>
          ))}
        </StartFlex>
      ) : (
        <CenterFlex height="250px" bg="#fff">
          <NoData height="250px" text={loading ? '加载中' : '暂无数据'} />
        </CenterFlex>
      )}
      {loading && <ListLoading color="#4080ff" relativeParent="absolute" />}
    </BetweenFlex>
  )
}

export default ProfitTemplate
