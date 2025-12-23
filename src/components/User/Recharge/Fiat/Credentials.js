import React, { Fragment, useRef } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { Toast } from 'antd-mobile'
import { QRCodeSVG } from 'qrcode.react'
import { toPng } from 'html-to-image'
import Countdown from 'react-countdown'
import { copyTextToClipboard, downloadImage, formatDateTime } from 'utils'
import { BetweenFlex, CenterFlex, StartFlex, Text, Img } from 'components/El'
import Icon from 'components/IconFont'
import Service from 'components/Service'
import KindTips from './KindTips'
import CurrencyIcon from 'components/CurrencyIcon'
import { FAIT_INFO } from 'enum'
import { useSelector, useDispatch } from 'react-redux'
import { FadingCircle } from 'styled-spinkit'
import { cancelRecharge, updateRecharge } from 'slices/recharge'
import { navigate } from '@reach/router'

const statusMap = {
  pending: '等待到账',
  settled: '成功',
  canceled: '已取消'
}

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
const CredentialButtonGroup = props => {
  const { recharge } = props
  const { t } = useTranslation()
  const { rechargeLoading: loading } = useSelector(state => state.recharge)
  const dispatch = useDispatch()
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
          if (loading) return
          dispatch(cancelRecharge(recharge.id))
            .then(res => {
              Toast.success('订单已取消', 1.5)
              dispatch(updateRecharge({ status: 'canceled' }))
              navigate('/user/recharge')
            })
            .catch(error => {
              error && Toast.fail(error.message, 2)
            })
        }}
      >
        {loading ? (
          <>
            <CenterFlex width="18px" height="18px">
              <FadingCircle size={16} color={'active'} />
            </CenterFlex>
            <Text fontSize="14px" color="active" ml="5px">
              {t('取消中')}...
            </Text>
          </>
        ) : (
          <Text fontSize="14px" color={'active'}>
            {t('取消订单')}
          </Text>
        )}
      </CenterFlex>
      <CenterFlex
        height="40px"
        width="48%"
        borderRadius="8px"
        bg="active"
        onClick={() => {
          navigate('/user/fiat_recharge_info')
        }}
      >
        <Text color="white" fontSize="14px" ml="4px">
          {t('我已付款')}
        </Text>
      </CenterFlex>
    </BetweenFlex>
  )
}
const OrderEffectiveTime = props => {
  const { t } = useTranslation()
  const { recharge } = props
  return (
    <CenterFlex
      height="30px"
      bg="#ffe8e8"
      maxWidth="500px"
      style={{
        position: 'fixed',
        top: '44px',
        zIndex: 2,
        left: '50%',
        transform: 'translateX(-50%)'
      }}
    >
      <Countdown
        date={new Date(recharge.expired_time)}
        renderer={time => {
          const { formatted, total } = time
          const { hours, minutes, seconds } = formatted
          return (
            <CenterFlex height="auto">
              {recharge.status === 'canceled' ? (
                <Text color="#ff3636" fontSize="12px">
                  {t('订单已取消')}
                </Text>
              ) : total > 0 ? (
                <Text color="#ff3636" fontSize="12px">
                  {t('请在')}
                  {hours}:{minutes}:{seconds}
                  {t('内完成充值')}
                </Text>
              ) : (
                <Text color="#ff3636" fontSize="12px">
                  {t('订单已超时，请重新下单')}！
                </Text>
              )}
            </CenterFlex>
          )
        }}
      />
    </CenterFlex>
  )
}
//扫码支付
export const QRCodeCredential = props => {
  const { channel = {}, recharge = {} } = props
  const { credential = {} } = recharge
  const { t } = useTranslation()
  const ref = useRef()
  return (
    <Fragment>
      <CenterFlex height="30px" />
      <View ref={ref}>
        <Text color="#575e71" fontSize="12px" lineHeight="20px">
          {t('请使用')}
          {channel.alias}
          {t('扫码付款')}
        </Text>
        <CenterFlex
          width="auto"
          height="auto"
          onClick={() => {
            copyTextToClipboard(recharge.amount)
            Toast.success('复制成功', 1.5)
          }}
        >
          <Text color="active" fontSize="30px">
            {recharge.amount}
          </Text>
          <Img
            src={require('assets/agent/copy.png')}
            width="12px"
            height="auto"
            ml="10px"
          />
        </CenterFlex>
        <Text color="#909fbb" fontSize="12px" lineHeight="20px">
          {t('如已完成支付，请点击')}
          <Text color="active" fontSize="12px" lineHeight="20px">
            “{t('我已转账')}”
          </Text>
          {t('按钮')}
        </Text>
        <CenterFlex
          height="180px"
          bg="white"
          borderRadius="8px"
          padding="10px"
          mt="5px"
        >
          {credential?.meta?.transform && credential?.url ? (
            <QRCodeSVG value={credential?.url} size={160} />
          ) : credential?.url ? (
            <Img src={credential?.url} width="160px" height="auto" />
          ) : null}
        </CenterFlex>
        <CenterFlex height="auto" mt="10px">
          <Img
            src={require('assets/icons/tip.png')}
            width="14px"
            height="auto"
            mr="5px"
          />
          <Text color="#ff3636" fontSize="12px">
            {t('收款账户不定时更新，请与15分钟内完成转账')}
          </Text>
        </CenterFlex>
        <CenterFlex
          width="110px"
          height="30px"
          bg="#f6f9fe"
          borderRadius="8px"
          margin="10px 0 5px"
          onClick={() => {
            toPng(ref.current, { quality: 1, pixelRatio: 1 })
              .then(dataUrl => {
                downloadImage(dataUrl, '充值地址二维码.png')
                Toast.success('保存成功', 1.5)
              })
              .catch(console.warn)
          }}
        >
          <Img
            src={require('assets/icons/save.png')}
            width="12px"
            height="auto"
          />
          <Text color="active" fontSize="12px" ml="5px" lineHeight="30px">
            {t('保存二维码')}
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
      <Service />
      <KindTips {...props} />
      <OrderEffectiveTime {...props} />
      <CredentialButtonGroup {...props} />
    </Fragment>
  )
}
//跳转支付
export const RedirectCredential = props => {
  const { channel = {}, recharge = {} } = props
  const { t } = useTranslation()
  return (
    <Fragment>
      <CenterFlex height="40px" />
      <BetweenFlex
        height="auto"
        bg="#fff"
        borderRadius="8px"
        boxShadow="0 0 12px 0 #cfdff0"
        padding="10px"
      >
        <StartFlex flexDirection="column" alignItems="flex-start" width="40%">
          <StartFlex width="auto" height="auto">
            <Text fontSize="12px" color="#909fbb" mr="4px">
              {t('充值金额')}
            </Text>
            <CurrencyIcon type={channel?.name} width="12px" height="auto" />
            <Text fontSize="12px" color="#575e71" fontWeight="600" ml="4px">
              {FAIT_INFO[channel?.name]?.unit}
            </Text>
          </StartFlex>
          <StartFlex
            width="auto"
            height="auto"
            onClick={() => {
              copyTextToClipboard(recharge.amount)
              Toast.success('复制成功', 1.5)
            }}
          >
            <Text color="#575e71" fontSize="24px">
              {recharge.amount}
            </Text>
            <Img
              src={require('assets/agent/copy.png')}
              width="12px"
              height="auto"
              ml="6px"
            />
          </StartFlex>
        </StartFlex>
        <Img src={require('assets/icons/to.png')} width="16px" height="auto" />
        <StartFlex flexDirection="column" alignItems="flex-end" width="40%">
          <StartFlex width="auto" height="auto">
            <Text fontSize="12px" color="#909fbb" mr="4px">
              {t('您将获得')}
            </Text>
            <CurrencyIcon type={3} width="12px" height="auto" />
            <Text fontSize="12px" color="#575e71" fontWeight="600" ml="4px">
              CNY
            </Text>
          </StartFlex>
          <StartFlex
            width="auto"
            height="auto"
            onClick={() => {
              copyTextToClipboard(recharge.amount_paid)
              Toast.success('复制成功', 1.5)
            }}
          >
            <Text color="active" fontSize="24px">
              {recharge.amount_paid}
            </Text>
          </StartFlex>
        </StartFlex>
      </BetweenFlex>
      <BetweenFlex height="auto" margin="12px 0">
        <StartFlex
          fontSize="14px"
          fontWeight="600"
          color="#575e71"
          pl="6px"
          height="auto"
          borderLeft="3px solid #4080ff"
          width="auto"
        >
          {t('充值信息')}
        </StartFlex>
        <StartFlex
          width="auto"
          onClick={() => {
            navigate(`/help/fiat_tutorial?channelName=${channel?.name}`)
          }}
        >
          <Text fontSize="12px" color="active" mr="3px">
            {t('充值教程')}
          </Text>
          <Icon
            className={'icon-fanhui'}
            color="active"
            style={{
              lineHeight: '12px',
              fontSize: '10px',
              transform: 'rotate(180deg)'
            }}
          />
        </StartFlex>
      </BetweenFlex>
      <StartFlex
        height="auto"
        bg="#fff"
        borderRadius="8px"
        boxShadow="0 0 12px 0 #cfdff0"
        flexDirection="column"
        padding="0 10px"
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
      <Service />
      <KindTips {...props} />
      <OrderEffectiveTime {...props} />
      <CredentialButtonGroup {...props} />
    </Fragment>
  )
}
