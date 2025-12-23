import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { useLocation } from '@reach/router'
import { copyTextToClipboard, formatDateTime, numberFiexd } from 'utils'
import { Toast } from 'antd-mobile'
import { Header } from 'components/Header'
import { CenterFlex, BetweenFlex, StartFlex, Text, Img } from 'components/El'
import { CURRENCY_UNIT } from 'enum'
import CurrencyIcon from 'components/CurrencyIcon'
import {
  LOGTYPEENUMS3,
  SOURCEENUMS2
} from 'components/EnvelopeCenter/components/EnvelopeForm/EnumData'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 44px 10px 60px;
  overflow: hidden;
  background: rgba(243, 247, 255, 1);
`

export const Item = ({ item }) => {
  const { t } = useTranslation()

  return (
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
            {t(LOGTYPEENUMS3[item.type])}
          </Text>
        </StartFlex>
      </BetweenFlex>
      {/* 充值货币 */}
      <BetweenFlex height="36px" borderBottom="1px solid #f6f9fe">
        <Text fontSize="12px" color="#909fbb">
          {t('充值货币')}
        </Text>
        <StartFlex width="auto">
          <CurrencyIcon type={item.currency} width="12px" height="auto" />
          <Text fontSize="12px" color="#575e71">
            {CURRENCY_UNIT[item.currency]}
          </Text>
        </StartFlex>
      </BetweenFlex>
      {/* 方式 */}
      <BetweenFlex height="36px" borderBottom="1px solid #f6f9fe">
        <Text fontSize="12px" color="#909fbb">
          {t('方式')}
        </Text>
        <CenterFlex width="auto">
          <Text fontSize="12px" color="#575e71" ml="5px" lineHeight="12px">
            {SOURCEENUMS2[item.extra.recv_source]}
          </Text>
        </CenterFlex>
      </BetweenFlex>
      {/* 金额 */}
      <BetweenFlex height="36px" borderBottom="1px solid #f6f9fe">
        <Text fontSize="12px" color="#909fbb">
          {t('金额')}
        </Text>
        <CenterFlex width="auto">
          <Text
            fontSize="12px"
            color={item.amount < 0 ? '#ff3636' : '#24b3a2'}
            ml="5px"
          >
            {item.amount > 0 ? '+' : ''}
            {numberFiexd(item.amount)}
          </Text>
        </CenterFlex>
      </BetweenFlex>
      {/* 时间 */}
      <BetweenFlex height="36px" borderBottom="1px solid #f6f9fe">
        <Text fontSize="12px" color="#909fbb">
          {t('时间')}
        </Text>
        <StartFlex width="auto">
          <Text fontSize="12px" color="#575e71">
            {formatDateTime(item.created)}
          </Text>
        </StartFlex>
      </BetweenFlex>
      {/* 红包编号 */}
      <BetweenFlex height="36px">
        <Text fontSize="12px" color="#909fbb">
          {t('红包编号')}
        </Text>
        <StartFlex width="auto" style={{ maxWidth: '80%' }}>
          <StartFlex
            width="auto"
            onClick={() => {
              copyTextToClipboard(item.extra.order_no)
              Toast.success('复制成功', 1.5)
            }}
          >
            <Text
              fontSize="12px"
              color={'#575e71'}
              style={{
                maxWidth: '75%',
                overflow: 'hidden',
                whiteSpace: 'nowrap',
                textOverflow: 'ellipsis'
              }}
            >
              {item.extra.order_no}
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
      {/* 分享链接 */}
      <BetweenFlex height="36px" borderBottom="1px solid #f6f9fe">
        <Text fontSize="12px" color="#909fbb">
          {t('分享链接')}
        </Text>
        <StartFlex width="auto">
          <Text fontSize="12px" color={'#4080ff'}>
            {item.extra.link}
          </Text>
        </StartFlex>
      </BetweenFlex>
      {/* 红包类型 */}
      {/* <BetweenFlex height="36px" borderBottom="1px solid #f6f9fe">
        <Text fontSize="12px" color="#909fbb">
          {t('红包类型')}
        </Text>
        <CenterFlex width="auto">
          <Text fontSize="12px" color={'#575e71'} ml="5px">
            {SOURCEENUMS[item.extra.recv_source]}
          </Text>
        </CenterFlex>
      </BetweenFlex> */}
      {/* 领取状态 */}
      {/* <BetweenFlex height="36px" borderBottom="1px solid #f6f9fe">
        <Text fontSize="12px" color="#909fbb">
          {t('领取状态')}
        </Text>
        <CenterFlex width="auto">
          <Text fontSize="12px" color={'#575e71'} ml="5px">
            {STATUSENUMS[item.status]}
          </Text>
        </CenterFlex>
      </BetweenFlex> */}
    </StartFlex>
  )
}

export default () => {
  const { t } = useTranslation()
  const location = useLocation()
  const { item = {} } = location?.state

  return (
    <Layout>
      <Header
        title={t('红包详情')}
        bgc={'white'}
        textColor={'#333'}
        serverColor={'#4080FF'}
      />
      <Item item={item} />
    </Layout>
  )
}
