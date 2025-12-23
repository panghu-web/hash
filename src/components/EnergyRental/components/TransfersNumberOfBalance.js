import React, { useState } from 'react'
import {
  ColumnFlex,
  BetweenFlex,
  Text,
  StartFlex,
  Button,
  CenterFlex
} from 'components/El'
import { Title } from '../Balance'
import FormField from 'components/FormField'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import { useEnergyRentalDynamic } from 'hooks/useEnergyRental'
import Icon from 'components/IconFont2'
import Checkbox from 'components/Form/Checkbox'
import { Tooltip } from 'antd'
import IconFont from 'components/IconFont'

export default function TransfersNumberOfBalance({
  errors,
  touched,
  setFieldValue,
  values // 添加values参数
}) {
  const { t } = useTranslation()
  const { config } = useSelector(state => state.energy) || {}
  const { energy_nums = 0 } = config || {}

  const { discountU, dynamicPrices } = useEnergyRentalDynamic(values)
  // 使用 useEnergyRental 获取单笔价格

  const [isShowPens, setIsShowPens] = useState(true)

  // 获取能量数量购买的相关数据
  const energyQuantityData = dynamicPrices?.energyQuantityData || null
  const estimatedTransactions = energyQuantityData?.estimatedTransactions || 0

  // 处理购买方式切换
  const handlePurchaseTypeToggle = () => {
    const newIsShowPens = !isShowPens
    setIsShowPens(newIsShowPens)
    // 设置购买类型：true=按笔数购买(0), false=按能量数量购买(1)
    setFieldValue('buy_type', newIsShowPens ? 0 : 1)
    // 切换购买方式时重置相关字段
    if (newIsShowPens) {
      // 切换到按笔数购买时，重置energy为0
      setFieldValue('energy', 0)
    } else {
      // 切换到按能量数量购买时，重置pens为1
      setFieldValue('pens', 1)
    }
  }
  return (
    <ColumnFlex style={{ gap: '5px' }}>
      {/* 转账笔数 */}
      {isShowPens ? (
        <ColumnFlex style={{ gap: '5px' }}>
          <BetweenFlex>
            <StartFlex width="auto" style={{ gap: '5px' }}>
              <Title>转账笔数</Title>
              <Tooltip
                title={
                  <>
                    1. 如果转出的目的地址已有USDT：
                    <br />
                    能量需求：64,285 能量(无能量需要燃烧大约13.5TRX)
                    <br />
                    带宽需求：350 带宽
                    <br />
                    2. 如果转出的目的地址没有USDT：
                    <br />
                    能量需求：130,285能量(无能量需要燃烧大约27.7TRX)
                    <br />
                    带宽需求：350 带宽
                  </>
                }
              >
                <IconFont
                  className="icon-wwc"
                  color="active"
                  style={{ fontSize: '14px' }}
                />
              </Tooltip>
            </StartFlex>
            <Text color="#909FBB" fontSize="12px">
              1笔={energy_nums}能量 转USDT节约{discountU}TRX
            </Text>
          </BetweenFlex>
          <StartFlex
            height="auto"
            style={{
              position: 'relative'
            }}
          >
            <FormField
              placeholder={t('请输入转账笔数')}
              name="pens"
              type="number"
              style={{
                color: '#4080FF'
              }}
              inputType="positiveInt"
              errors={errors}
              touched={touched}
              pattern="[0-9]*"
              suffix="custom"
              min={1}
              max={10000}
            />
            <CenterFlex
              width="auto"
              height="38px"
              borderRadius="0 8px 8px 0"
              padding="0 5px"
              onClick={handlePurchaseTypeToggle}
              style={{
                border: '1px solid #E7EBF9',
                background: '#E1F1FF',
                position: 'absolute',
                right: '1px',
                top: '1px',
                gap: '5px'
              }}
            >
              <Text fontSize="12px" color="#5180F6">
                {t('笔数')}
              </Text>
              <Icon
                className="icon-qiehuan"
                style={{ fontSize: '10px' }}
                color="#5180F6"
              />
            </CenterFlex>
          </StartFlex>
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
      ) : (
        /* 能量数量 */
        <ColumnFlex style={{ gap: '5px' }}>
          <BetweenFlex>
            <StartFlex width="auto" style={{ gap: '5px' }}>
              <Title>能量数量</Title>
              <Tooltip
                title={
                  <>
                    1. 如果转出的目的地址已有USDT：
                    <br />
                    能量需求：64,285 能量(无能量需要燃烧大约13.5TRX)
                    <br />
                    带宽需求：350 带宽
                    <br />
                    2. 如果转出的目的地址没有USDT：
                    <br />
                    能量需求：130,285能量(无能量需要燃烧大约27.7TRX)
                    <br />
                    带宽需求：350 带宽
                  </>
                }
              >
                <IconFont
                  className="icon-wwc"
                  color="active"
                  style={{ fontSize: '14px' }}
                />
              </Tooltip>
            </StartFlex>
            <Text color="#909FBB" fontSize="12px">
              {t('预估可转账')}
              {estimatedTransactions}
              {t('次')}
            </Text>
          </BetweenFlex>
          <StartFlex
            height="auto"
            style={{
              position: 'relative'
            }}
          >
            <FormField
              placeholder={t('单笔50,000~2000,000,000')}
              name="energy"
              type="number"
              inputType="positiveInt"
              style={{
                color: '#4080FF'
              }}
              errors={errors}
              touched={touched}
              suffix="custom"
              min={50000}
              max={640000000}
            />
            <CenterFlex
              width="auto"
              height="38px"
              borderRadius="0 8px 8px 0"
              padding="0 5px"
              onClick={handlePurchaseTypeToggle}
              style={{
                border: '1px solid #E7EBF9',
                background: '#E1F1FF',
                position: 'absolute',
                right: '1px',
                top: '1px',
                gap: '5px'
              }}
            >
              <Text fontSize="12px" color="#5180F6">
                {t('能量')}
              </Text>
              <Icon
                className="icon-qiehuan"
                style={{ fontSize: '10px' }}
                color="#5180F6"
              />
            </CenterFlex>
          </StartFlex>
          <StartFlex style={{ gap: '10px' }}>
            {[6.4, 10, 100, 1000].map(item => {
              return (
                <Button
                  key={item}
                  height="auto"
                  padding="5px"
                  bg="#E1F1FF"
                  onClick={() => {
                    setFieldValue('energy', item * 10000)
                  }}
                  style={{
                    borderRadius: '4px'
                  }}
                >
                  <Text color="active">
                    {item}
                    {t('万')}
                  </Text>
                </Button>
              )
            })}
          </StartFlex>
        </ColumnFlex>
      )}
      {isShowPens && (
        <StartFlex style={{ gap: '5px' }}>
          <Checkbox
            checked={values?.include_bd}
            onChange={() => {
              setFieldValue('include_bd', !values?.include_bd)
            }}
          />
          <Text fontSize="14px" color="#4080FF">
            {t('同时购买带宽')},{t('单笔')}
            <Text margin="0 5px" color="#FF3636" fontSize="14px">
              0.3TRX
            </Text>
            ({t('含手续费')})
          </Text>
        </StartFlex>
      )}
    </ColumnFlex>
  )
}
