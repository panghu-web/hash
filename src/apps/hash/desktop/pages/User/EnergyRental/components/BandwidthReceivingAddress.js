import React from 'react'
import { ColumnFlex, BetweenFlex } from 'components/El'
import { Title } from '../Balance'
import FormField from 'components/FormField'
import { useTranslation } from 'react-i18next'

export default function BandwidthReceivingAddress({
  errors,
  touched,
  setFieldValue
}) {
  const { t } = useTranslation()

  return (
    <ColumnFlex style={{ gap: '5px' }}>
      <BetweenFlex>
        <Title>{t('接收地址')}</Title>
      </BetweenFlex>
      <ColumnFlex>
        <FormField
          placeholder={t('请输入接收地址')}
          name="to_address"
          type="text"
          errors={errors}
          touched={touched}
        />
      </ColumnFlex>
    </ColumnFlex>
  )
} 