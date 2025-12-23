import React, { useMemo } from 'react'
import { ColumnFlex, StartFlex, BetweenFlex, Text } from 'components/El'
import { useTranslation } from 'react-i18next'
import Select from 'components/Select'
import { useFormikContext } from 'formik'
import { useEnergyRentalDynamic } from '../../../hooks/useEnergyRental'
import { useEnergyRentalContext } from '../contexts/EnergyRentalContext'
import Icon from 'components/IconFont'
import { QRCodeCanvas } from 'qrcode.react'
import { Toast } from 'antd-mobile'
import { useDispatch } from 'react-redux'
import { setShowModal } from 'slices/ui'

export default function OrderInformation() {
  const dispatch = useDispatch()
  const { setFieldValue, values } = useFormikContext()
  const formValues = useEnergyRentalContext()
  const { type = 'balance' } = formValues
  // 使用动态价格计算hook
  // 合并表单值，优先使用 values 中的最新值
  const mergedValues = { ...formValues, ...values }
  const {
    days,
    config,
    dynamicPrices,
    energyUnitPrice,
    transferBuy = {},
    validAddressCount
  } = useEnergyRentalDynamic(mergedValues)

  const { transfer_address = '' } = config
  const { t } = useTranslation()
  const timeOptions = [
    { label: '1小时', value: 60 },
    ...(type !== 'transfer'
      ? [
          ...Array.from({ length: 30 }, (_, i) => {
            const days = i + 1
            return {
              label: `${days}天`,
              value: days * 1440 // 1天 = 1440分钟
            }
          })
        ]
      : [])
  ]
  return useMemo(() => {
    return (
      <>
        {type === 'balance' && (
          <StartFlex>
            <Text color="#FF3636" fontSize="12px">
              {t(
                '注意：转账目标地址无USDT, 需要2笔能量。接收到能量后，请在1小时内使用！'
              )}
            </Text>
          </StartFlex>
        )}
        {type === 'transfer' && (
          <StartFlex
            style={{
              flexDirection: 'column',
              gap: '5px',
              alignItems: 'flex-start'
            }}
          >
            <Text color="#FF3636" fontSize="12px">
              {t('注意：')}
            </Text>
            <Text color="#FF3636" fontSize="12px">
              {t(
                '1、转账目标地址无USDT, 需要2笔能量。接收到能量后，请在1小时内使用！'
              )}
            </Text>
            <Text color="#FF3636" fontSize="12px">
              {t('2、请确认接收能量的地址已经被激活，否则不能接收能量。')}
            </Text>
          </StartFlex>
        )}
        {type === 'intelligent' && (
          <StartFlex
            style={{
              flexDirection: 'column',
              gap: '5px',
              alignItems: 'flex-start'
            }}
          >
            <Text color="#FF3636" fontSize="12px">
              {t('注意')}
            </Text>
            <Text color="#FF3636" fontSize="12px">
              {t('1、如长期不转账，1天扣除2次笔数作为占用费，有转账则不收取')}
            </Text>
            <Text color="#FF3636" fontSize="12px">
              {t('2、转账间隔不要太短，能量可能还未到账，建议间隔不小于1分钟')}
            </Text>
          </StartFlex>
        )}
        {!['activation', 'intelligent'].includes(type) && (
          <BetweenFlex style={{ gap: '10px', flex: 1 }}>
            <ColumnFlex
              style={{
                alignItems: 'flex-start',
                gap: '5px'
              }}
            >
              <Text color="#575E71" fontWeight="600">
                能量单价
              </Text>
              <StartFlex
                height="40px"
                bg="#F5F8FF"
                padding="5px"
                borderRadius="8px"
              >
                {energyUnitPrice.toFixed(0)} sun{' '}
                {mergedValues.include_bd ? `(${t('含带宽')})` : ''}
              </StartFlex>
            </ColumnFlex>
            <ColumnFlex
              style={{
                alignItems: 'flex-start',
                gap: '5px'
              }}
            >
              <Text color="#575E71" fontWeight="600">
                {t('租用时间')}
              </Text>
              <Select
                value={mergedValues.time}
                onChange={value => {
                  setFieldValue('time', value)
                }}
                style={{
                  width: '100%',
                  marginBottom: 0
                }}
                options={timeOptions}
              />
            </ColumnFlex>
          </BetweenFlex>
        )}
        {['balance', 'activation', 'intelligent', 'bandwidth'].includes(
          type
        ) && (
          <>
            <BetweenFlex
              style={{
                borderBottom: '1px solid #E7EBF9',
                paddingBottom: '10px'
              }}
            >
              <Text color="#575E71">{t('订单信息')}</Text>
              {['balance'].includes(type) && (
                <ColumnFlex width="auto" style={{ alignItems: 'flex-end' }}>
                  <Text color="active">
                    {mergedValues.pens || 1}
                    {t('笔能量')}, {t('租用时间')}:{' '}
                    {mergedValues.time === 60
                      ? `1${t('小时')}`
                      : mergedValues.time >= 1440
                      ? `${Math.ceil(mergedValues.time / 1440)}${t('天')}`
                      : `${mergedValues.time || 60}${t('分钟')}`}
                  </Text>
                  {validAddressCount > 1 && (
                    <Text color="#666" fontSize="12px">
                      {validAddressCount}个有效地址
                    </Text>
                  )}
                </ColumnFlex>
              )}
              {['activation'].includes(type) && (
                <Text color="active">{t('地址激活')}</Text>
              )}
              {['intelligent'].includes(type) && (
                <ColumnFlex width="auto" style={{ alignItems: 'flex-end' }}>
                  <Text color="active">{t('自动补充一笔能量')}</Text>
                </ColumnFlex>
              )}
              {['bandwidth'].includes(type) && (
                <ColumnFlex width="auto" style={{ alignItems: 'flex-end' }}>
                  <Text color="active">
                    {t('带宽租赁')}, {t('租用时间')}:{' '}
                    {mergedValues.time === 60
                      ? `1${t('小时')}`
                      : mergedValues.time >= 1440
                      ? `${Math.ceil(mergedValues.time / 1440)}${t('天')}`
                      : `${mergedValues.time || 60}${t('分钟')}`}
                  </Text>
                  {validAddressCount > 1 && (
                    <Text color="#666" fontSize="12px">
                      {validAddressCount}个有效地址
                    </Text>
                  )}
                </ColumnFlex>
              )}
            </BetweenFlex>
            <BetweenFlex>
              <Text color="#575E71">{t('支付金额')}</Text>
              <ColumnFlex width="auto">
                <Text color="active">{dynamicPrices.formattedTotalPrice}</Text>
                <Text
                  color="#909FBB"
                  fontSize="12px"
                  style={{
                    textDecoration: 'line-through'
                  }}
                >
                  {dynamicPrices.formattedOriginalPrice}
                </Text>
              </ColumnFlex>
            </BetweenFlex>
          </>
        )}
        {['transfer'].includes(type) && (
          <ColumnFlex>
            <StartFlex height="auto">
              <Text
                color="#575E71"
                fontSize="12px"
                style={{
                  borderLeft: '3px solid #5180F6',
                  paddingLeft: '5px'
                }}
              >
                {t('请确认接受能量的地址已经被激活，否则不能接受能量。')}
              </Text>
            </StartFlex>
            <ColumnFlex
              bg="#F6F9FE"
              padding="10px"
              style={{ gap: '10px', marginTop: '10px' }}
            >
              <StartFlex>
                <Text color="#575E71" fontSize="12px">
                  {t('向下方地址转账')}
                </Text>
              </StartFlex>
              <ColumnFlex>
                <Text fontSize="18px" color="active">
                  {transferBuy.TRX}
                  <Icon
                    className="icon-copy"
                    style={{
                      fontSize: '16px',
                      marginLeft: '5px'
                    }}
                    onClick={() => {
                      Toast.success(t('复制成功'))
                      navigator.clipboard.writeText(transferBuy.TRX)
                    }}
                  />
                </Text>
                <Text>{t('或')}</Text>
                <Text color="active" fontSize="18px">
                  {transferBuy.USDT}
                  <Icon
                    className="icon-copy"
                    style={{
                      fontSize: '16px',
                      marginLeft: '5px'
                    }}
                    onClick={() => {
                      Toast.success(t('复制成功'))
                      navigator.clipboard.writeText(transferBuy.USDT)
                    }}
                  />
                </Text>
                <Text color="#909FBB" fontSize="12px">
                  ({t('原价')}: {transferBuy.originalPrice})
                </Text>
              </ColumnFlex>
              <BetweenFlex>
                <Text color="#575E71" fontWeight="600">
                  {t('订单信息')}
                </Text>
                <Text color="active" fontSize="12px">
                  {mergedValues.pens || 1}
                  {t('笔能量')},
                  {days === 1
                    ? `${mergedValues.time || 60}${t('分钟')}`
                    : `${days}${t('天')}`}
                </Text>
              </BetweenFlex>
              <BetweenFlex>
                <Text color="#575E71" fontWeight="600">
                  {t('平台地址')}
                </Text>
                <Text
                  onClick={() => {
                    dispatch(
                      setShowModal({
                        type: 'PreBindingAddress',
                        extra: {
                          entrance: 'exchange',
                          title: '转账兑换前必读',
                          activeTab: '转账兑换前必读',
                          hideTab: true,
                          directClose: true,
                          values: {}
                        } // mine(个人中心)、register(注册)
                      })
                    )
                  }}
                  color="#FF3636"
                  fontSize="12px"
                >
                  {t('请勿使用交易所提到该地址')}
                </Text>
              </BetweenFlex>
              <BetweenFlex bg="#fff" borderRadius="8px" padding="10px">
                <Text color="#575E71" fontSize="12px">
                  {transfer_address}
                </Text>
                <Icon
                  className="icon-copy"
                  color="active"
                  onClick={() => {
                    Toast.success(t('复制成功'))
                    navigator.clipboard.writeText(transfer_address)
                  }}
                  style={{
                    fontSize: '16px',
                    marginLeft: '5px'
                  }}
                />
              </BetweenFlex>
              <QRCodeCanvas
                size={130}
                value={transfer_address}
                style={{ margin: '0 auto' }}
              />
            </ColumnFlex>
          </ColumnFlex>
        )}
      </>
    )
  }, [
    days,
    dispatch,
    dynamicPrices.formattedOriginalPrice,
    dynamicPrices.formattedTotalPrice,
    energyUnitPrice,
    mergedValues.include_bd,
    mergedValues.pens,
    mergedValues.time,
    setFieldValue,
    t,
    timeOptions,
    transferBuy.TRX,
    transferBuy.USDT,
    transferBuy.originalPrice,
    transfer_address,
    type,
    validAddressCount
  ])
}
