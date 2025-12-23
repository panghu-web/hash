import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { Field, ErrorMessage } from 'formik'
import withField from 'hoc/withField'
import { StartFlex, BetweenFlex, Text, CenterFlex } from 'components/El'
import CurrencyIcon from 'components/CurrencyIcon'
import Icon from 'components/IconFont'
import { useSelector } from 'react-redux'
import { CURRENCY_UNIT, FAIT_INFO } from 'enum'

const Amount = styled(Field)`
  border: 1px solid #e7ebf9;
  background: #f6f9fe;
  height: 40px;
  width: 100%;
  border-radius: 8px;
  padding: 0 10px;
  box-sizing: border-box;
  font-size: 12px;
  color: #333;
  ::placeholder {
    color: #aab7cf;
    font-size: 12px;
  }
`
const ErrorText = styled.div`
  color: red;
  position: absolute;
  bottom: -2px;
  left: 10px;
  font-size: 12px;
`
const AmountField = withField(Amount)

export default props => {
  const { t } = useTranslation()
  const { channel, values, setFieldValue, setFieldTouched } = props
  const { currency } = useSelector(state => state.wallet)
  const amountList =
    channel.amount_list?.split(',')?.filter(s => Boolean(s)) || []
  const isBopay = channel?.name === 'bopay'
  const { bopayData } = useSelector(state => state.recharge)
  const [cny, setCny] = useState(0)
  useEffect(() => {
    setCny(values.amount)
  }, [values, channel])
  return (
    <StartFlex height="auto" flexDirection="column">
      <BetweenFlex height="40px">
        <Text fontSize="12px" color="#333">
          {t('支付金额')}
        </Text>
        {isBopay && (
          <CenterFlex
            width="auto"
            height="auto"
            onClick={() => {
              bopayData.url && window._open(bopayData.url, '_blank')
            }}
          >
            <Text fontSize="12px" color="active" mr="2px">
              {t('购买')}
              {FAIT_INFO[channel?.name]?.unit}
            </Text>
            <Icon
              className={'icon-fanhui'}
              color="active"
              style={{
                lineHeight: '12px',
                fontSize: '10px',
                transform: 'rotate(180deg)'
              }}
            />
          </CenterFlex>
        )}
      </BetweenFlex>
      <CenterFlex style={{ position: 'relative' }}>
        <Field
          name="amount"
          component={AmountField}
          placeholder={`${channel.amount_min || ''} - ${channel.amount_max ||
            ''}`}
          type="number"
        />
        <ErrorMessage component={ErrorText} name={'amount'} />
        <CenterFlex
          width="auto"
          height="20px"
          style={{
            position: 'absolute',
            top: '10px',
            right: '10px'
          }}
        >
          <CurrencyIcon type={channel?.name} width="12px" />
          <Text
            color="#575e71"
            fontSize="12px"
            fontWeight="600"
            lineHeight="20px"
            ml="4px"
          >
            {FAIT_INFO?.[channel?.name]?.unit}
          </Text>
        </CenterFlex>
      </CenterFlex>
      {amountList.length > 0 && (
        <StartFlex flexWrap="wrap" height="auto" mt="10px">
          {amountList.map((s, i) => {
            const active = Number(s) === values.amount
            return (
              <CenterFlex
                key={i}
                width="19%"
                height="28px"
                borderRadius="8px"
                mb="5px"
                bg={active ? 'active' : '#e7ebf9'}
                mr={(i + 1) % 5 === 0 ? '0' : '1.25%'}
                onClick={() => {
                  setFieldValue('amount', Number(s))
                  setFieldTouched('amount', true)
                }}
              >
                <Text
                  fontSize="12px"
                  lineHeight="28px"
                  color={active ? '#fff' : '#575e71'}
                >
                  {s}
                </Text>
              </CenterFlex>
            )
          })}
        </StartFlex>
      )}
      <BetweenFlex height="30px">
        <Text fontSize="12px" color="#333">
          {t('您将得到')}
        </Text>
      </BetweenFlex>
      <CenterFlex style={{ position: 'relative' }}>
        <Field
          component={AmountField}
          placeholder={'0.00'}
          // number='cny'
          type="text"
          value={cny}
          readOnly={true}
          onChange={e => {
            console.log(e.target.value)
          }}
        />
        <CenterFlex
          width="auto"
          height="20px"
          style={{
            position: 'absolute',
            top: '10px',
            right: '10px'
          }}
        >
          <CurrencyIcon width="12px" />
          <Text
            color="#575e71"
            fontSize="12px"
            fontWeight="600"
            lineHeight="20px"
            ml="4px"
          >
            {CURRENCY_UNIT[currency]}
          </Text>
        </CenterFlex>
      </CenterFlex>
    </StartFlex>
  )
}
