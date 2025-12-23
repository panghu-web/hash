import React, { useMemo } from 'react'
import { ColumnFlex, BetweenFlex, Text, StartFlex, Button } from 'components/El'
import { Title } from '../Balance'
import FormField from 'components/FormField'
import { useTranslation } from 'react-i18next'
import Select from 'components/Select'

export default function BandwidthQuantity({
  errors,
  touched,
  setFieldValue,
  values,
  currentBandwidthPrice
}) {
  const { t } = useTranslation()

  const timeOptions = [
    { label: '1小时', value: 60 },
    ...Array.from({ length: 30 }, (_, i) => {
      const days = i + 1
      return {
        label: `${days}天`,
        value: days * 1440 // 1天 = 1440分钟
      }
    })
  ]

  const suffixText = useMemo(() => {
    return `单价${currentBandwidthPrice()} sun`
  }, [currentBandwidthPrice])

  return (
    <ColumnFlex style={{ gap: '5px' }}>
      <BetweenFlex>
        <Title>带宽数量</Title>
        <Text color="#909FBB" fontSize="12px">
          单价: {currentBandwidthPrice()} sun
        </Text>
      </BetweenFlex>
      <FormField
        placeholder={t('单笔5,000~10,000,000')}
        name="bandwidthQuantity"
        type="number"
        inputType="positiveInt"
        style={{
          color: '#4080FF'
        }}
        errors={errors}
        touched={touched}
        suffixText={suffixText}
        suffix="custom"
        min={5000}
        max={10000000}
      />
      <StartFlex style={{ gap: '10px' }}>
        {[
          { label: '5000', value: 5000 },
          { label: '1万', value: 10000 },
          { label: '5万', value: 50000 },
          { label: '10万', value: 100000 }
        ].map(item => {
          return (
            <Button
              key={item.value}
              height="auto"
              padding="5px"
              bg="#E1F1FF"
              onClick={() => {
                setFieldValue('bandwidthQuantity', item.value)
              }}
              style={{
                borderRadius: '4px'
              }}
            >
              <Text color="active">{item.label}</Text>
            </Button>
          )
        })}
      </StartFlex>
      
      <BetweenFlex style={{ marginTop: '10px' }}>
        <Title>{t('租用时间')}</Title>
      </BetweenFlex>
      <Select
        value={values.time}
        onChange={value => {
          setFieldValue('time', value)
        }}
        style={{ width: '100%', marginBottom: 0 }}
        options={timeOptions}
      />
    </ColumnFlex>
  )
} 