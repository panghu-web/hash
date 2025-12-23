import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { useLocation } from '@reach/router'
import { copyTextToClipboard, formatDateTime, maskAccount } from 'utils'
import { Toast } from 'antd-mobile'
import { Header } from 'components/Header'
import { CenterFlex, BetweenFlex, StartFlex, Text, Img } from 'components/El'
import { CURRENCY_UNIT } from 'enum'
import CurrencyIcon from 'components/CurrencyIcon'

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

  return (
    <Layout>
      <Header
        title={t('转账详情')}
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
        {item?.type === 'transfer.balance' ? (
          <>
            {/* 发起方向 */}
            <BetweenFlex height="36px" borderBottom="1px solid #f6f9fe">
              <Text fontSize="12px" color="#909fbb">
                {t('发起方向')}
              </Text>
              <StartFlex width="auto">
                <Text fontSize="12px" color="#24b3a2">
                  转账-转出
                </Text>
              </StartFlex>
            </BetweenFlex>

            <BetweenFlex height="36px" borderBottom="1px solid #f6f9fe">
              <Text fontSize="12px" color="#909fbb">
                {t('收款账户')}
              </Text>
              <StartFlex width="auto">
                <Text fontSize="12px" color="#24b3a2">
                  {item?.extra?.to_username}
                </Text>
              </StartFlex>
            </BetweenFlex>
          </>
        ) : (
          <>
            {/* 发起方向 */}
            <BetweenFlex height="36px" borderBottom="1px solid #f6f9fe">
              <Text fontSize="12px" color="#909fbb">
                {t('发起方向')}
              </Text>
              <StartFlex width="auto">
                <Text fontSize="12px" color="#24b3a2">
                  转账-转入
                </Text>
              </StartFlex>
            </BetweenFlex>

            <BetweenFlex height="36px" borderBottom="1px solid #f6f9fe">
              <Text fontSize="12px" color="#909fbb">
                {t('转账来自')}
              </Text>
              <StartFlex width="auto">
                <Text fontSize="12px" color="#24b3a2">
                  {maskAccount(item?.extra?.from_username)}
                </Text>
              </StartFlex>
            </BetweenFlex>
          </>
        )}

        {/* 转账货币 */}
        <BetweenFlex height="36px" borderBottom="1px solid #f6f9fe">
          <Text fontSize="12px" color="#909fbb">
            {t('转账货币')}
          </Text>
          <CenterFlex width="auto">
            <CurrencyIcon type={item.currency} width="14px" height="auto" />

            <Text fontSize="12px" color="#575e71" ml="5px" lineHeight="12px">
              {CURRENCY_UNIT[item?.currency]}
            </Text>
          </CenterFlex>
        </BetweenFlex>

        {/* 转账金额 */}
        <BetweenFlex height="36px" borderBottom="1px solid #f6f9fe">
          <Text fontSize="12px" color="#909fbb">
            {t('转账金额')}
          </Text>
          <StartFlex width="auto">
            <Text fontSize="12px" color="active" ml="5px">
              {item?.amount}
            </Text>
          </StartFlex>
        </BetweenFlex>

        {/* 流水倍数 */}
        <BetweenFlex height="36px" borderBottom="1px solid #f6f9fe">
          <Text fontSize="12px" color="#909fbb">
            {t('流水倍数')}
          </Text>
          <StartFlex width="auto">
            <Text fontSize="12px" color="active" ml="5px">
              {item?.extra?.flow || 0}
            </Text>
          </StartFlex>
        </BetweenFlex>

        {/* 转账状态 */}
        <BetweenFlex height="36px" borderBottom="1px solid #f6f9fe">
          <Text fontSize="12px" color="#909fbb">
            {t('转账状态')}
          </Text>
          <StartFlex width="auto">
            <Text fontSize="12px" color={'#24b3a2'}>
              {t('成功')}
            </Text>
          </StartFlex>
        </BetweenFlex>

        {/* 转账时间 */}
        <BetweenFlex height="36px" borderBottom="1px solid #f6f9fe">
          <Text fontSize="12px" color="#909fbb">
            {t('转账时间')}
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
