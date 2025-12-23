/**
 *
 * 存款成功之后的组件
 */

import React from 'react'
import styled from 'styled-components'
import { navigate } from '@reach/router'
import { formatDateTime } from 'utils/timezone'
import { CommonSpan } from '../Text'
import { BetweenFlex, ColumnFlex } from '../Flex'
import Icon from '../IconFont'
import { DepositBottomHelp } from './DepositTip'
import { copyTextToClipboard } from 'utils/utils'
import Toast from '../Toast'

const IMAGES = {
  copy: require('../../assets/img/copy.png')
}
const Block = styled.div`
  border-radius: 10px;
  overflow: hidden;
  margin: 10px 0;
  background: ${props => props.theme.colors.navy};
`
const BlockItemLayout = styled(BetweenFlex)`
  padding: 0 10px;
  height: 40px;
  background: ${p => p.bgc || p.theme.colors.navy};
`
const ConfirmButton = styled.button.attrs({
  type: 'button'
})`
  background-color: ${props => props.theme.colors.active};
  display: block;
  width: 100%;
  height: 40px;
  border: none;
  border-radius: 6px;
  color: ${props => props.theme.colors.primaryText};
`
const DarkButton = styled.button.attrs({
  type: 'button'
})`
  background-color: ${p => p.theme.colors.tableBgColor};
  display: block;
  width: 49%;
  height: 40px;
  border: none;
  border-radius: 6px;
  color: #fff;
`
const SubmitSuccess = () => (
  <Block>
    <ColumnFlex>
      <Icon
        className="icon-duigou"
        active
        style={{ fontSize: '40px', margin: '10px' }}
      />
      <CommonSpan color="active" fontSize="12px">
        提交成功
      </CommonSpan>
      <CommonSpan color="light-gray" fontSize="12px" style={{ margin: '10px' }}>
        正在核对存款资料，预计2-5分钟到账
      </CommonSpan>
    </ColumnFlex>
  </Block>
)
const DepositInfo = ({ data, ...props }) => {
  return (
    <Block>
      {data.map((s, i) => (
        <BlockItemLayout key={i} bgc={i % 2 === 0 ? 'none' : '#f2f2f2'}>
          <CommonSpan color="silver">{s.label}</CommonSpan>
          <CommonSpan color="active">{s.value}</CommonSpan>
        </BlockItemLayout>
      ))}
    </Block>
  )
}
const ButtonContent = ({ resetJump, setStep, ...props }) => {
  return (
    <ColumnFlex>
      <ConfirmButton onClick={() => resetJump()}>继续充值</ConfirmButton>
      <BetweenFlex mt="10px">
        <DarkButton onClick={() => navigate('/')}>回到首页</DarkButton>
        <DarkButton onClick={() => setStep && setStep('Credential')}>
          返回订单
        </DarkButton>
      </BetweenFlex>
    </ColumnFlex>
  )
}
const Copy = styled.img`
  width: 100%;
  max-width: 13px;
  margin-right: 7px;
  vertical-align: middle;
`
export const BankRecharge = ({ ...props }) => {
  const {
    credential,
    amount,
    created,
    channel_alias,
    order_no,
    actualAmount
  } = props
  const data = [
    {
      label: '存入银行',
      value: `${credential.data && credential.data.open_bank_name}`
    },
    {
      label: '存入金额',
      value: `￥${amount}`
    },
    {
      label: '实际到账',
      value: `￥${actualAmount && actualAmount.toFixed(2)}`
    },
    {
      label: '存款时间',
      value: `${formatDateTime(created)}`
    },
    {
      label: '存款方式',
      value: channel_alias
    },
    {
      label: '订单编号',
      value: (
        <>
          <Copy
            src={IMAGES.copy}
            onClick={() => {
              copyTextToClipboard(order_no)
              Toast.success('复制成功')
            }}
          />
          {order_no}
        </>
      )
    }
  ]
  return (
    <div style={{ margin: '60px 10px 0' }}>
      <SubmitSuccess />
      <DepositInfo {...props} data={data} />
      <ButtonContent {...props} />
      <DepositBottomHelp />
    </div>
  )
}
export const UsdtRecharge = ({ ...props }) => {
  const data = [
    {
      label: '存入金额',
      value: `￥${props.credential.data[0].rmb}`
    },
    {
      label: '交易数量',
      value: `${props.credential.data[0].usdt} USDT`
    },
    {
      label: '汇率',
      value: `￥${props.credential.data[0].exchange_rate}/1 USDT`
    },
    {
      label: '实际到账',
      value: `￥${props.actualAmount}`
    },
    {
      label: '存款方式',
      value: `数字货币`
    },
    {
      label: '存款状态',
      value: `处理中`
    },
    {
      label: '存款时间',
      value: `${formatDateTime(props.created)}`
    },
    {
      label: '订单编号',
      value: `${props.order_no}`
    }
    // {
    //   label:'附言',
    //   value:`${props.description}`
    // }
  ]
  return (
    <div style={{ margin: '60px 10px 0' }}>
      <SubmitSuccess />
      <DepositInfo {...props} data={data} />
      <ButtonContent {...props} />
      <DepositBottomHelp />
    </div>
  )
}
export const QRCodeRecharge = ({ ...props }) => {
  return (
    <div style={{ margin: '60px 10px 0' }}>
      <Block>
        <ColumnFlex>
          <Icon
            className="icon-duigou"
            active
            style={{ fontSize: '40px', margin: '10px' }}
          />
          <CommonSpan color="active" fontSize="12px">
            提交成功
          </CommonSpan>
          <CommonSpan
            color="light-gray"
            textAlign="center"
            fontSize="12px"
            lineHeight="20px"
            style={{ margin: '10px', width: '80%' }}
          >
            系统审核通过后,将会及时到账，请确保您的通讯畅通，以便客服与您联系！
          </CommonSpan>
        </ColumnFlex>
      </Block>
      <ButtonContent {...props} />
      <DepositBottomHelp />
    </div>
  )
}
