import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import { navigate } from '@reach/router'
import { Toast } from 'antd-mobile'
import { copyTextToClipboard, formatDateTime } from 'utils'
import { CenterFlex, StartFlex, BetweenFlex, Text, Img } from 'components/El'
import Icon from 'components/IconFont'
import { FAIT_INFO } from 'enum'
import CurrencyTab from 'components/CurrencyTab'
import UserHeader from '../../../../components/desktop/UserHeader'
import UserPageLayout from '../../../../components/desktop/UserPageLayout'
import Assets from '../Assets'
import PaymentChannel from '../FiatRefactor/PaymentChannel'

const statusMap = {
  pending: '等待到账',
  settled: '成功',
  canceled: '已取消'
}
const Layout = styled.div`
  position: relative;
  box-sizing: border-box;
  margin: 0 auto;
  max-width: 460px;
  width: 100%;
`

const RechargeInfoButtonGroup = props => {
  const { t } = useTranslation()
  const { channel = {}, recharge = {} } = props
  return (
    <BetweenFlex height="auto" bg="#fff" padding="20px 0">
      <CenterFlex
        height="40px"
        width="48%"
        borderRadius="8px"
        bg={'#e1f1ff'}
        onClick={() => {
          navigate('/hashGame?tab=尾数单双')
        }}
      >
        <Text fontSize="14px" color={'active'}>
          {t('马上游戏')}
        </Text>
      </CenterFlex>
      <CenterFlex
        height="40px"
        width="48%"
        borderRadius="8px"
        bg="active"
        onClick={() => {
          navigate('/user/recharge', {
            state: {
              kkpaybillNo: channel?.name === 'kkpay' ? recharge?.bill_no : ''
            }
          })
        }}
      >
        <Text color="white" fontSize="14px" ml="4px">
          {t('继续充值')}
        </Text>
      </CenterFlex>
    </BetweenFlex>
  )
}

const DefaultRechargeInfo = props => {
  const { t } = useTranslation()
  const { channel = {}, recharge = {} } = props
  return (
    <Layout>
      <CenterFlex flexDirection="column" height="auto" padding="0 0">
        <Icon
          className="icon-xuanze"
          color="active"
          style={{ fontSize: '40px' }}
        />
        <Text color="#575e71" fontSize="14px" mt="10px">
          {t('提交成功，请耐心等待到账')}
        </Text>
      </CenterFlex>
      <StartFlex
        margin="12px 0"
        height="auto"
        fontSize="14px"
        fontWeight="600"
        color="#575e71"
        pl="6px"
        borderLeft="3px solid #4080ff"
      >
        {t('充值信息')}
      </StartFlex>
      <StartFlex
        height="auto"
        borderRadius="8px"
        flexDirection="column"
        padding="0 10px"
        border="1px solid  #e7ebf9"
      >
        <BetweenFlex height="38px" borderBottom="1px solid  #e7ebf9">
          <Text color="#909fbb" fontSize="14px">
            {t('交易类型')}
          </Text>
          <StartFlex width="auto">
            <Text color="#575e71" fontSize="14px">
              CNY{t('充值')}
            </Text>
          </StartFlex>
        </BetweenFlex>
        <BetweenFlex height="38px" borderBottom="1px solid  #e7ebf9">
          <Text color="#909fbb" fontSize="14px">
            {t('交易方式')}
          </Text>
          <StartFlex width="auto">
            <Text color="#575e71" fontSize="14px">
              {channel.alias}
            </Text>
          </StartFlex>
        </BetweenFlex>

        <BetweenFlex height="38px" borderBottom="1px solid  #e7ebf9">
          <Text color="#909fbb" fontSize="14px">
            {t('交易金额')}
          </Text>
          <StartFlex width="auto">
            <Text color="#575e71" fontSize="14px">
              {recharge.amount}&nbsp;{FAIT_INFO[channel?.name]?.unit}
            </Text>
          </StartFlex>
        </BetweenFlex>
        <BetweenFlex height="38px" borderBottom="1px solid  #e7ebf9">
          <Text color="#909fbb" fontSize="14px">
            {t('实际到账')}
          </Text>
          <StartFlex width="auto">
            <Text color="#575e71" fontSize="14px">
              {recharge.amount_paid}&nbsp;CNY
            </Text>
          </StartFlex>
        </BetweenFlex>
        <BetweenFlex height="38px" borderBottom="1px solid  #e7ebf9">
          <Text color="#909fbb" fontSize="14px">
            {t('状态')}
          </Text>
          <StartFlex width="auto">
            <Text color="active" fontSize="14px">
              {t(statusMap[recharge.status])}
            </Text>
          </StartFlex>
        </BetweenFlex>
        <BetweenFlex height="38px" borderBottom="1px solid  #e7ebf9">
          <Text color="#909fbb" fontSize="14px">
            {t('订单号')}
          </Text>
          <StartFlex
            width="auto"
            onClick={() => {
              copyTextToClipboard(recharge.bill_no)
              Toast.success('复制成功', 1.5)
            }}
          >
            <Text color="#575e71" fontSize="14px">
              {recharge.bill_no}
            </Text>
            <Img
              src={require('assets/agent/copy.png')}
              width="12px"
              height="auto"
              ml="5px"
            />
          </StartFlex>
        </BetweenFlex>
        <BetweenFlex height="38px">
          <Text color="#909fbb" fontSize="14px">
            {t('下单时间')}
          </Text>
          <StartFlex
            width="auto"
            onClick={() => {
              copyTextToClipboard(recharge.bill_no)
              Toast.success('复制成功', 1.5)
            }}
          >
            <Text color="#575e71" fontSize="14px">
              {formatDateTime(recharge.order_time)}
            </Text>
          </StartFlex>
        </BetweenFlex>
      </StartFlex>
      <RechargeInfoButtonGroup {...props} />
    </Layout>
  )
}
const Maps = {
  bopay: DefaultRechargeInfo,
  gopay: DefaultRechargeInfo,
  topay: DefaultRechargeInfo,
  okpay: DefaultRechargeInfo
}
const StepRecharge = props => {
  const { channel } = props
  const Com = Maps[channel?.name] || DefaultRechargeInfo
  return <Com {...props} />
}
export default () => {
  const { channels = [] } = useSelector(state => state.channel)
  const { recharge = {} } = useSelector(state => state.recharge)
  const credential = recharge?.credential || {}
  const channel = channels.find(s => s.name === recharge?.channel_name) || {}
  // const dispatch = useDispatch()
  return (
    <UserPageLayout>
      <UserHeader title="我的资产" />
      <Assets />
      <BetweenFlex height="40px">
        <Text fontSize="16px" color="#575e71" fontWeight="bold">
          充值中心
        </Text>
        <Text
          fontSize="14px"
          color="active"
          style={{ cursor: 'pointer' }}
          onClick={() => {
            navigate('/user/fund_details?tabIndex=withdrawal')
          }}
        >
          充值记录
        </Text>
      </BetweenFlex>
      <CurrencyTab
        customStyle={{
          padding: '10px 0',
          cursor: 'pointer'
        }}
      />
      <PaymentChannel
        options={channels}
        selected={channel?.name}
        onSelected={s => {
          // dispatch(setChannel(s))
        }}
      />
      <StepRecharge
        recharge={recharge}
        credential={credential}
        channel={channel}
      />
    </UserPageLayout>
  )
}
