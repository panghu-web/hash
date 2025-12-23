import React, { useMemo } from 'react'
import { ColumnFlex, BetweenFlex, Text, StartFlex, Button } from 'components/El'
import { Title } from '../Balance'
import FormField from 'components/FormField'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import { useEnergyRental, useEnergyRentalDynamic } from 'hooks/useEnergyRental'

export default function TransfersNumber({
  errors,
  touched,
  setFieldValue,
  values // 添加values参数
}) {
  const { t } = useTranslation()
  const { config } = useSelector(state => state.energy) || {}
  const { energy_nums = 0 } = config || {}

  const { discountU } = useEnergyRentalDynamic(values)
  // 使用 useEnergyRental 获取单笔价格
  const { singleTrxPrice } = useEnergyRental(values)

  const suffixText = useMemo(() => {
    return `笔x单价${Number(singleTrxPrice).toFixed(3)}TRX`
  }, [singleTrxPrice])
  return (
    <ColumnFlex style={{ gap: '5px' }}>
      <BetweenFlex>
        <Title>转账笔数</Title>
        <Text color="#909FBB" fontSize="12px">
          1笔={energy_nums}能量 转USDT节约{discountU}TRX
        </Text>
      </BetweenFlex>
      <FormField
        placeholder={t('请输入转账笔数')}
        name="pens"
        type="number"
        style={{
          color: '#4080FF'
        }}
        errors={errors}
        touched={touched}
        suffixText={suffixText}
        suffix="custom"
        inputType="positiveInt"
        min={1}
        max={10000}
      />
      <StartFlex style={{ gap: '10px' }}>
        {[2, 5, 10, 20].map(item => {
          return (
            <Button
              key={item}
              height="auto"
              padding="5px"
              bg="#E1F1FF"
              onClick={() => {
                setFieldValue('pens', item)
              }}
              style={{
                borderRadius: '4px'
              }}
            >
              <Text color="active">
                {item}
                {t('笔')}
              </Text>
            </Button>
          )
        })}
      </StartFlex>
    </ColumnFlex>
  )
}
