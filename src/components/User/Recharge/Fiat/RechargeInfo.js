import React, { Fragment } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import { navigate } from '@reach/router'
import { Toast } from 'antd-mobile'
import { Header } from 'components/Header'
import { copyTextToClipboard, formatDateTime } from 'utils'
import { CenterFlex, StartFlex, BetweenFlex, Text, Img } from 'components/El'
import Icon from 'components/IconFont'
import { FAIT_INFO } from 'enum'

const statusMap = {
  pending: '等待到账',
  settled: '成功',
  canceled: '已取消'
}

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 44px 10px 60px;
  overflow: hidden;
  background: #f3f6fe;
`
const View = styled.div`
  width: 100%;
  height: auto;
  flex-direction: column;
  padding: 15px 10px;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 0 12px 0 #cfdff0;
  margin-top: 10px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
`

const RechargeInfoButtonGroup = props => {
  const { t } = useTranslation()
  const { channel = {}, recharge = {} } = props
  return (
    <BetweenFlex
      height="60px"
      bg="#fff"
      style={{
        position: 'fixed',
        bottom: 0,
        maxWidth: '500px',
        zIndex: 4,
        left: '50%',
        transform: 'translateX(-50%)'
      }}
      boxShadow="0 0 12px 0 #cfdff0"
      padding="0 10px"
    >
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
    <Fragment>
      <View>
        <CenterFlex flexDirection="column" height="auto" padding="10px 0">
          <Icon
            className="icon-xuanze"
            color="active"
            style={{ fontSize: '60px' }}
          />
          <Text color="#575e71" fontSize="14px" mt="10px">
            {t('提交成功，请耐心等待到账')}
          </Text>
        </CenterFlex>
      </View>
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
        bg="#fff"
        borderRadius="8px"
        boxShadow="0 0 12px 0 #cfdff0"
        flexDirection="column"
        padding="0 10px"
      >
        <BetweenFlex height="38px" borderBottom="1px solid #e7ebf9">
          <Text color="#909fbb" fontSize="14px">
            {t('交易类型')}
          </Text>
          <StartFlex width="auto">
            <Text color="#575e71" fontSize="14px">
              CNY{t('充值')}
            </Text>
          </StartFlex>
        </BetweenFlex>
        <BetweenFlex height="38px" borderBottom="1px solid #e7ebf9">
          <Text color="#909fbb" fontSize="14px">
            {t('交易方式')}
          </Text>
          <StartFlex width="auto">
            <Text color="#575e71" fontSize="14px">
              {channel.alias}
            </Text>
          </StartFlex>
        </BetweenFlex>
        <BetweenFlex height="38px" borderBottom="1px solid #e7ebf9">
          <Text color="#909fbb" fontSize="14px">
            {t('交易时间')}
          </Text>
          <StartFlex width="auto">
            <Text color="#575e71" fontSize="14px">
              {formatDateTime(recharge.order_time)}
            </Text>
          </StartFlex>
        </BetweenFlex>
        <BetweenFlex height="38px" borderBottom="1px solid #e7ebf9">
          <Text color="#909fbb" fontSize="14px">
            {t('交易金额')}
          </Text>
          <StartFlex width="auto">
            <Text color="#575e71" fontSize="14px">
              {recharge.amount}&nbsp;{FAIT_INFO[channel?.name]?.unit}
            </Text>
          </StartFlex>
        </BetweenFlex>
        <BetweenFlex height="38px" borderBottom="1px solid #e7ebf9">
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
            {t('交易状态')}
          </Text>
          <StartFlex width="auto">
            <Text color="active" fontSize="14px">
              {t(statusMap[recharge.status])}
            </Text>
          </StartFlex>
        </BetweenFlex>
        <BetweenFlex height="38px">
          <Text color="#909fbb" fontSize="14px">
            {t('订单编号')}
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
      </StartFlex>
      <RechargeInfoButtonGroup {...props} />
    </Fragment>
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
  const { t } = useTranslation()
  const { channels = [] } = useSelector(state => state.channel)
  const { recharge = {} } = useSelector(state => state.recharge)
  const credential = recharge?.credential || {}
  const channel = channels.find(s => s.name === recharge?.channel_name) || {}
  return (
    <Layout>
      <Header
        title={t('充值')}
        bgc={'white'}
        right={
          <CenterFlex
            width="auto"
            height="24px"
            color="active"
            fontSize="12px"
            onClick={() => {
              navigate('/user/fund_details?tabIndex=withdrawal')
            }}
          >
            {t('充值记录')}
          </CenterFlex>
        }
      />
      <StepRecharge
        recharge={recharge}
        credential={credential}
        channel={channel}
      />
    </Layout>
  )
}
