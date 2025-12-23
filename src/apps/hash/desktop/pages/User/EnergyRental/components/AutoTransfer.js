import React from 'react'
import { ColumnFlex, StartFlex } from 'components/El'
import { Title } from '../Balance'
import FormField from 'components/FormField'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'

export default function AutoTransfer({ errors, touched }) {
  const { t } = useTranslation()
  const { config = {} } = useSelector(state => state.energy) || {}
  return (
    <ColumnFlex style={{ gap: '5px' }}>
      <StartFlex>
        <Title>剩余可转账笔数少于</Title>
      </StartFlex>
      <FormField
        placeholder={t('请输入转账笔数')}
        max={2}
        min={1}
        inputType="positiveInt"
        name="pens"
        type="number"
        style={{
          color: '#4080FF'
        }}
        errors={errors}
        touched={touched}
        suffix="custom"
        suffixText={`${t('笔')},${t('自动补足')},${t('每笔单价')}:${
          config?.monitor_price
        }TRX`}
      />
    </ColumnFlex>
  )
}
