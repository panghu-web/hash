import React from 'react'
import { ColumnFlex, BetweenFlex, Text } from 'components/El'
import { Title } from '../Balance'
import { useTranslation } from 'react-i18next'
import { useBandwidthRental } from 'hooks/useBandwidthRental'

export default function BandwidthOrderInformation({ values }) {
  const { t } = useTranslation()
  const { amount } = useBandwidthRental(values)

  // 获取当前选择币种的价格信息
  const currentCurrencyPrice = amount().find(item => {
    switch(values.currency) {
      case '0': return item.unit === 'USDT'
      case '1': return item.unit === 'TRX'  
      case '3': return item.unit === 'CNY'
      default: return item.unit === 'TRX'
    }
  })

  return (
    <ColumnFlex style={{ gap: '10px' }}>
      <BetweenFlex>
        <Title>{t('订单信息')}</Title>
      </BetweenFlex>
      
      <ColumnFlex 
        style={{ 
          gap: '10px', 
          padding: '15px', 
          background: '#F6F9FE', 
          borderRadius: '8px',
          border: '1px solid #E7EBF9'
        }}
      >
        <BetweenFlex style={{ borderBottom: '1px solid #E7EBF9', paddingBottom: '10px' }}>
          <Text color="#575E71" fontSize="14px">{t('带宽数量')}</Text>
          <Text color="active" fontSize="14px" fontWeight="600">
            {values.bandwidthQuantity || 0}
          </Text>
        </BetweenFlex>
        
        <BetweenFlex style={{ borderBottom: '1px solid #E7EBF9', paddingBottom: '10px' }}>
          <Text color="#575E71" fontSize="14px">{t('租用时间')}</Text>
          <Text color="active" fontSize="14px" fontWeight="600">
            {values.time === 60
              ? `1${t('小时')}`
              : values.time >= 1440
              ? `${Math.ceil(values.time / 1440)}${t('天')}`
              : `${values.time || 60}${t('分钟')}`}
          </Text>
        </BetweenFlex>
        
        <BetweenFlex>
          <Text color="#575E71" fontSize="14px">{t('支付金额')}</Text>
          <ColumnFlex width="auto" style={{ alignItems: 'flex-end' }}>
            <Text color="active" fontSize="16px" fontWeight="600">
              {currentCurrencyPrice?.price?.toFixed(3) || '0.000'} {currentCurrencyPrice?.unit || 'TRX'}
            </Text>
            <Text color="#909FBB" fontSize="12px" style={{ textDecoration: 'line-through' }}>
              {t('原价')}: {((currentCurrencyPrice?.price || 0) * 1.2)?.toFixed(3)} {currentCurrencyPrice?.unit || 'TRX'}
            </Text>
          </ColumnFlex>
        </BetweenFlex>
      </ColumnFlex>
    </ColumnFlex>
  )
} 