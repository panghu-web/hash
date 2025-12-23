import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { useLocation } from '@reach/router'
import { copyTextToClipboard, formatDateTime, verifyBlockHash } from 'utils'
import { Toast } from 'antd-mobile'
import { Header } from 'components/Header'
import { CenterFlex, BetweenFlex, StartFlex, Text, Img } from 'components/El'
import { ACTIVITY_NAME, CURRENCY_UNIT, FAIT_INFO } from 'enum'
import CurrencyIcon from 'components/CurrencyIcon'

const statusMap = {
  pending: '等待到账',
  settled: '成功',
  canceled: '取消',
  approved: '成功',
  reviewing: '等待到账',
  denied: '失败'
}

const statusColorsMap = {
  pending: '#ef9d23',
  settled: '#24b3a2',
  canceled: '#aab7cf'
}
const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 44px 10px 60px;
  overflow: hidden;
  background: rgba(243, 247, 255, 1);
`

export default () => {
  const { t } = useTranslation()
  const location = useLocation()
  const { item = {} } = location?.state
  const handleToVerifyHash = value => {
    verifyBlockHash(value, { chain: 'tron' })
  }
  return (
    <Layout>
      <Header
        title={t('充值详情')}
        bgc={'white'}
        textColor={'#333'}
        serverColor={'#4080FF'}
      />
      <StartFlex
        bg="#fff"
        mt="10px"
        padding="0 10px"
        borderRadius="8px"
        flexDirection="column"
        style={{
          boxShadow: '0 0 12px 0 #cfdff0'
        }}
      >
        {/* 发起方向 */}
        <BetweenFlex height="36px" borderBottom="1px solid #f6f9fe">
          <Text fontSize="12px" color="#909fbb">
            {t('发起方向')}
          </Text>
          <StartFlex width="auto">
            <Text fontSize="12px" color="#24b3a2">
              {ACTIVITY_NAME[item?.channel_name]
                ? `活动 - ${ACTIVITY_NAME[item?.channel_name]}`
                : '充值'}
            </Text>
          </StartFlex>
        </BetweenFlex>
        {/* 充值货币 */}
        <BetweenFlex height="36px" borderBottom="1px solid #f6f9fe">
          <Text fontSize="12px" color="#909fbb">
            {t('充值货币')}
          </Text>
          <CenterFlex width="auto">
            <CurrencyIcon type={item.currency} width="14px" height="auto" />

            <Text fontSize="12px" color="#575e71" ml="5px" lineHeight="12px">
              {CURRENCY_UNIT[item?.currency]}
            </Text>
          </CenterFlex>
        </BetweenFlex>
        {/* 充值方式 */}
        {item.currency === 3 && (
          <BetweenFlex height="36px" borderBottom="1px solid #f6f9fe">
            <Text fontSize="12px" color="#909fbb">
              {t('充值方式')}
            </Text>
            {Boolean(item?.channel_name) && (
              <CenterFlex width="auto">
                <CurrencyIcon
                  type={item?.channel_name}
                  width="14px"
                  height="auto"
                />
                <Text
                  fontSize="12px"
                  color="#575e71"
                  ml="5px"
                  lineHeight="12px"
                >
                  {FAIT_INFO[item?.channel_name]?.alias}
                </Text>
              </CenterFlex>
            )}
          </BetweenFlex>
        )}
        {/* 充值额度 */}
        <BetweenFlex height="36px" borderBottom="1px solid #f6f9fe">
          <Text fontSize="12px" color="#909fbb">
            {t('充值额度')}
          </Text>
          <StartFlex width="auto">
            <Text fontSize="12px" color="active" ml="5px">
              {item?.amount}
            </Text>
          </StartFlex>
        </BetweenFlex>
        {/* 到账状态 */}
        <BetweenFlex height="36px" borderBottom="1px solid #f6f9fe">
          <Text fontSize="12px" color="#909fbb">
            {t('到账状态')}
          </Text>
          <StartFlex width="auto">
            <Text fontSize="12px" color={statusColorsMap[item?.status]}>
              {t(statusMap[item?.status])}
            </Text>
          </StartFlex>
        </BetweenFlex>
        {/* 到账额度 */}
        <BetweenFlex height="36px" borderBottom="1px solid #f6f9fe">
          <Text fontSize="12px" color="#909fbb">
            {t('到账额度')}
          </Text>
          <StartFlex width="auto">
            <Text fontSize="12px" color="active" ml="5px">
              {item?.amount_settled}
            </Text>
          </StartFlex>
        </BetweenFlex>
        {/* 交易哈希 */}
        {item.currency !== 3 && (
          <BetweenFlex height="36px" borderBottom="1px solid #f6f9fe">
            <Text fontSize="12px" color="#909fbb">
              {t('交易哈希')}
            </Text>
            <StartFlex width="auto">
              <StartFlex
                width="auto"
                onClick={() => {
                  copyTextToClipboard(item?.bill_no)
                  Toast.success('复制成功', 1.5)
                }}
              >
                <Text fontSize="12px" color={'active'}>
                  {item?.bill_no?.replace(/^(.{4}).+(.{4})$/, '$1......$2')}
                </Text>
                <Img
                  src={require('assets/agent/copy.png')}
                  width="12px"
                  height="auto"
                  ml="10px"
                />
              </StartFlex>
              <CenterFlex
                ml="10px"
                width="68px"
                height="24px"
                borderRadius="3px"
                bg="#e1f1ff"
                color="active"
                fontSize="12px"
                onClick={() => handleToVerifyHash(item?.bill_no)}
              >
                {t('点击验证')}
              </CenterFlex>
            </StartFlex>
          </BetweenFlex>
        )}

        {/* 充值时间 */}
        <BetweenFlex height="36px" borderBottom="1px solid #f6f9fe">
          <Text fontSize="12px" color="#909fbb">
            {t('充值时间')}
          </Text>
          <StartFlex width="auto">
            <Text fontSize="12px" color="#575e71">
              {formatDateTime(item?.created)}
            </Text>
          </StartFlex>
        </BetweenFlex>
        {/* 订单编号 */}
        <BetweenFlex height="36px">
          <Text fontSize="12px" color="#909fbb">
            {t('订单编号')}
          </Text>
          <StartFlex width="auto">
            <StartFlex
              width="auto"
              onClick={() => {
                copyTextToClipboard(item?.id)
                Toast.success('复制成功', 1.5)
              }}
            >
              <Text fontSize="12px" color={'active'}>
                {item?.id}
              </Text>
              <Img
                src={require('assets/agent/copy.png')}
                width="12px"
                height="auto"
                ml="10px"
              />
            </StartFlex>
          </StartFlex>
        </BetweenFlex>
      </StartFlex>
    </Layout>
  )
}
