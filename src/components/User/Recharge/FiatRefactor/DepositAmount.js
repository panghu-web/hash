import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { Field, ErrorMessage } from 'formik'
import { navigate } from '@reach/router'
import { useSelector, useDispatch } from 'react-redux'
import withField from 'hoc/withField'
import { StartFlex, BetweenFlex, Text, CenterFlex } from 'components/El'
import CurrencyIcon from 'components/CurrencyIcon'
import CustomerIconRadio from '../components/CustomerIconRadio'
import Textfield from './Textfield'
import CustomerIconTab from '../components/CustomerIconTab'
import CustomerTab from '../components/CustomerTab'
import TutorialButton from '../components/TutorialButton'
import { setChannel } from 'slices/channel'
import { FAIT_INFO } from 'enum'
import { dealGrants } from 'utils'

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
  bottom: -15px;
  left: 0;
  font-size: 12px;
`
const AmountField = withField(Amount)

export default props => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const {
    channel,
    channels = [],
    values,
    setFieldValue,
    setFieldTouched
  } = props
  //   const { currency } = useSelector(state => state.wallet)
  const amountList =
    channel.amount_list?.split(',')?.filter(s => Boolean(s)) || []
  //   const isBopay = channel?.name === 'bopay'
  const { bopayData } = useSelector(state => state.recharge)
  const [cny, setCny] = useState(0)
  useEffect(() => {
    setCny(dealGrants(values.amount, channel?.grants))
  }, [values, channel])

  const handleToPage = type => {
    navigate(
      `/help/fiat_tutorial?channelName=${
        channel?.name === 'rgalipay' ? 'alipay' : channel?.name
      }&type=${type}`
    )
  }

  return (
    <StartFlex
      flexDirection="column"
      height="auto"
      px="15px"
      pb="10px"
      borderRadius="8px"
      bg="#fff"
    >
      {/* 微信、QQ、数字人民币显示 */}
      {['alipay', 'rgalipay', 'wxpay', 'qqpay', 'dceppay', 'bank'].includes(
        channel?.name
      ) && (
        <CustomerIconRadio
          name={channel?.name}
          label="充值方式"
          unit={['wxpay'].includes(channel?.name) ? '扫码' : ''}
          options={channel?.items || []}
          selected={channel}
          onSelected={s => dispatch(setChannel(s))}
          onPage={() =>
            navigate(
              `/help/fiat_tutorial?channelName=${
                channel?.name === 'rgalipay' ? 'alipay' : channel?.name
              }&type=inside`
            )
          }
        />
      )}
      {['rgalipay', 'kkpay'].includes(channel?.name) && (
        <Textfield {...props} />
      )}

      <BetweenFlex height="40px">
        <Text fontSize="14px" color="#575e71">
          {channel?.name === 'bopay' ? t('使用波币余额充值') : t('支付金额')}
        </Text>
        <StartFlex
          width="auto"
          height="auto"
          onClick={() => {
            bopayData.url && window._open(bopayData.url, '_blank')
          }}
        >
          <Text fontSize="14px" color="#909fbb" mr="2px">
            {t('预计到账')}
          </Text>
          <Text fontSize="14px" color="active">
            {cny}
          </Text>
        </StartFlex>
      </BetweenFlex>
      <CenterFlex mb="5px" style={{ position: 'relative' }}>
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
          <CurrencyIcon
            type={
              [
                'rgalipay',
                'alipay',
                'dceppay',
                'qqpay',
                'wxpay',
                'bank'
              ].includes(channel?.name)
                ? 'CNY'
                : channels.find(item => item.name === channel?.name)?.name
            }
            width="12px"
          />
          <Text
            color="#575e71"
            fontSize="12px"
            fontWeight="600"
            lineHeight="20px"
            ml="4px"
          >
            {FAIT_INFO[channel?.name]?.unit}
          </Text>
          {['bopay'].includes(channel?.name) && bopayData.balance >= 1 && (
            <Text
              color="active"
              fontSize="12px"
              lineHeight="20px"
              ml="4px"
              onClick={() => {
                setFieldValue('amount', Number(bopayData.balance))
                setFieldTouched('amount', true)
              }}
            >
              全部
            </Text>
          )}
        </CenterFlex>
      </CenterFlex>

      {amountList.length > 0 && !['bopay', 'kkpay'].includes(channel?.name) && (
          <CustomerTab
            values={values}
            amountList={amountList}
            setFieldValue={setFieldValue}
            setFieldTouched={setFieldTouched}
          />
        )}
      {amountList.length > 0 && ['kkpay', 'bopay'].includes(channel?.name) && (
        <CustomerIconTab
          values={values}
          channel={channel}
          amountList={amountList}
          setFieldValue={setFieldValue}
          setFieldTouched={setFieldTouched}
          onPage={type =>
            navigate(
              `/help/fiat_tutorial?channelName=${channel?.name}&type=${type}`
            )
          }
        />
      )}
      {!['bank'].includes(channel?.name) && (
        <TutorialButton
          type={
            ['kkpay', 'bopay', 'gopay', 'okpay', 'topay'].includes(
              channel?.name
            )
              ? 'recharge'
              : 'inside'
          }
          onPage={type => handleToPage(type)}
        />
      )}
    </StartFlex>
  )
}
