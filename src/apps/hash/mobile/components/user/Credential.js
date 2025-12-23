/**
 * 存款 Credential
 */
import React, { useRef } from 'react'
import styled from 'styled-components'
import QRCode from 'qrcode.react'
import { Field } from 'formik'
import { useTranslation } from 'react-i18next'
import withField from 'hoc/withField'
import { downloadImage, copyTextToClipboard } from 'utils/utils'
import Toast from '../Toast'
import { toPng } from 'html-to-image'
import { OrderEffectiveTime } from '../form/DepositForm'
import { RedirectForm } from 'components/Credential'
import CenterFlex, { ColumnFlex, BetweenFlex, StartFlex } from '../Flex'
import FillImg from '../Img'
import { CommonSpan } from '../Text'
// import BankLogo from 'components/BankLogo'
// import bankInfo from 'data/bankInfo'
const TurnImg = {
  turn: require('../../assets/img/deposit/turn.gif'),
  choose: require('../../assets/img/deposit/choose.png'),
  copy: require('../../assets/img/deposit/copy.svg'),
  close: require('../../assets/img/home/cancel.png')
}
const Block = styled.div`
  border-radius: 10px;
  overflow: hidden;
  margin: 10px 0;
  box-sizing: border-box;
  background: ${props => props.theme.colors.navy};
`
const BlockItemLayout = styled(BetweenFlex)`
  padding: 0 10px;
  height: 40px;
  background: ${p => p.bgc || p.theme.colors.navy};
  ${p => p.borderBottom && `border-bottom:1px solid #f2f2f2;`}
`

const BankInfoBox = styled.div`
  height: auto;
  position: relative;
`
const All = styled.div`
  width: 100%;
`
const Turn = styled(CenterFlex)`
  height: 73px;
  width: 73px;
  margin: 20px auto;
`
const TextJump = styled.div`
  height: 20px;
  text-align: center;
  margin: 10px 0;
`
const Input = styled.input`
  border: none;
  text-align: left;
  font-size: 12px;
  padding-left: 10px;
  color: ${props => props.theme.colors.active};
  background: none;
  ::placeholder {
    color: ${props => props.theme.colors.silver};
    font-size: 12px;
  }
`
const DescriptionInput = withField(Input)
const DescriptionField = ({ ...props }) => (
  <Field
    name={'description'}
    component={DescriptionInput}
    {...props}
    autoFocus={true}
    placeholder={'请输入后四位数字'}
  />
)
const InputField = ({ field, label, ...props }) => (
  <Field
    name={field}
    component={DescriptionInput}
    {...props}
    placeholder={label}
  />
)
const fieldsMap = {
  description: DescriptionField
}
const ExchangeField = ({ ...props }) => (
  <Field
    name={'description'}
    maxLength={10}
    component={DescriptionInput}
    {...props}
    autoFocus={true}
    placeholder={'请输入附言'}
    style={{ width: '250px' }}
  />
)
//补充订单信息
const CompleteFields = ({
  fields = [],
  meta = {},
  alias,
  bgc = 'transparent',
  ...props
}) =>
  meta.completed === false ? (
    <BlockItemLayout bgc={bgc}>
      <div>
        <CommonSpan color="#EC808D" fontSize="12px">
          ※
        </CommonSpan>
        <CommonSpan color="light-gray" fontSize="12px" ml="1">
          付款凭证
        </CommonSpan>
      </div>
      {fields.map((s, i) => {
        let A = fieldsMap[s.field] || InputField
        return (
          <div key={i} style={{ flex: '1' }}>
            <A {...props} />
          </div>
        )
      })}
    </BlockItemLayout>
  ) : null
const QRImage = ({ url }) => (
  <img src={url} alt={''} style={{ width: '151px', height: '151px' }} />
)
const QRTransformer = ({ url }) => <QRCode value={url} size={151} />

const PayTypeMaps = {
  wx: '微信',
  alipay: '支付宝',
  union: '云闪付',
  xlpay: '闲聊支付'
}
//公共扫码类型 订单
export const QRCodeCredential = ({
  meta = { transform: false },
  url,
  data,
  recharge,
  handleChange,
  setCountdownLoading,
  setText,
  ...props
}) => {
  const time = new Date(recharge.time_expired).getTime() - Date.now()
  const validPeriod = time > 0 ? parseInt(time) : 0
  return (
    <>
      <Block style={{ padding: '10px' }}>
        <ColumnFlex>
          <CommonSpan color="light-gray" fontSize="12px">
            支付金额
          </CommonSpan>
          <CommonSpan
            active
            fontWeight="bold"
            fontSize="20px"
            lineHeight="40px"
          >
            ￥{recharge.amount}
          </CommonSpan>
          <CenterFlex height="40px">
            <CommonSpan color="silver" fontSize="12px">
              实际到账：
            </CommonSpan>
            <CommonSpan active fontSize="12px">
              ￥{props.actualAmount}
            </CommonSpan>
          </CenterFlex>
        </ColumnFlex>
      </Block>
      <Block style={{ padding: '10px' }}>
        <ColumnFlex>
          <CommonSpan color="light-gray">
            请使用{PayTypeMaps[recharge.pay_type]}扫描二维码进行支付
          </CommonSpan>
          <QRBox>
            {meta.transform ? (
              <QRTransformer url={url} />
            ) : (
              <QRImage url={url} />
            )}
          </QRBox>
          <CommonSpan color="#EC808D" fontSize="12px">
            温馨提示：收款账户不定期更新，请于15分钟内完转账
          </CommonSpan>
        </ColumnFlex>
      </Block>
      <Block>
        <BlockItemLayout>
          <CommonSpan color="silver">订单号：</CommonSpan>
          <CommonSpan color="active">{recharge.order_no}</CommonSpan>
        </BlockItemLayout>
        <CompleteFields
          alias={recharge.channel_alias}
          {...recharge.credential}
        />
        <BlockItemLayout>
          <OrderEffectiveTime
            validPeriod={validPeriod}
            setCountdownLoading={setCountdownLoading}
            setText={setText}
          />
        </BlockItemLayout>
      </Block>
    </>
  )
}
const CopyItem = ({ title, value }) => {
  const { t } = useTranslation()
  return (
    <BetweenFlex
      height="40px"
      style={{ borderBottom: '1px solid #f2f2f2', padding: '0 10px' }}
    >
      <CommonSpan color="AAA" fontSize="12px">
        {title}
      </CommonSpan>
      <CommonSpan
        color="dark-gray"
        fontWeight="700"
        fontSize="12px"
        mr="3"
        style={{ flex: '1', textAlign: 'right' }}
      >
        {value}
      </CommonSpan>
      <BetweenFlex
        width="46px"
        onClick={() => {
          copyTextToClipboard(value)
          Toast.success(t('复制成功'))
        }}
      >
        <FillImg style={{ width: '14px', height: '14px' }} src={TurnImg.copy} />
        <CommonSpan fontSize="12px" color="#02a7f0">
          {t('复制')}
        </CommonSpan>
      </BetweenFlex>
    </BetweenFlex>
  )
}
//跳转第三方支付 界面显示
export const RedirectCredential = props => (
  <div style={{ margin: '72px 0  22px' }}>
    <All>
      <Turn>
        <FillImg src={TurnImg.turn}></FillImg>
      </Turn>
      <TextJump>
        <CommonSpan active>正在跳转...</CommonSpan>
      </TextJump>
    </All>
    <RedirectForm {...props} />
  </div>
)
//支付宝收款方信息
const BankInfoSave = ({ credential }) => {
  const { data } = credential
  return (
    <BankInfoBox>
      {data.open_bank && <CopyItem title={'银行'} value={data.open_bank} />}
      <CopyItem title={'收款人姓名：'} value={data.name} />
      <CopyItem title={'收款人账号：'} value={data.account} />
      <CopyItem title={'支付方式：'} value={'支付宝账号（无需添加好友）'} />
    </BankInfoBox>
  )
}
//支付宝个人转账银行存款订单
export const AlipayCredential = ({
  recharge,
  actualAmount,
  resetJump,
  setStep,
  setModel,
  credential,
  handleNext,
  setCountdownLoading,
  setText,
  ...props
}) => {
  const time = new Date(recharge.time_expired).getTime() - Date.now()
  const validPeriod = time > 0 ? parseInt(time) : 0
  return (
    <div>
      <Block>
        <BlockItemLayout justifyContent="center">
          <CommonSpan color="light-gray">付款详情</CommonSpan>
        </BlockItemLayout>
        <BlockItemLayout bgc="transparent">
          <CommonSpan color="silver">汇款人姓名：</CommonSpan>
          <CommonSpan color="active">{recharge.open_name}</CommonSpan>
        </BlockItemLayout>
        <BlockItemLayout>
          <CommonSpan color="silver">存入金额：</CommonSpan>
          <CommonSpan color="active">￥{recharge.amount}</CommonSpan>
        </BlockItemLayout>
        <BlockItemLayout bgc="transparent">
          <CommonSpan color="silver">实际到账：</CommonSpan>
          <CommonSpan color="active">￥{actualAmount.toFixed(2)}</CommonSpan>
        </BlockItemLayout>
        <BlockItemLayout>
          <CommonSpan color="silver">支付方式：</CommonSpan>
          <CommonSpan color="active">支付宝转账</CommonSpan>
        </BlockItemLayout>
      </Block>
      <Block>
        <BlockItemLayout justifyContent="center">
          <CommonSpan color="light-gray">收款账户</CommonSpan>
        </BlockItemLayout>
        {/* <BankInfo credential={recharge.credential} /> */}
        <BankInfoSave credential={recharge.credential} />
        <BlockItemLayout>
          <OrderEffectiveTime
            validPeriod={validPeriod}
            setCountdownLoading={setCountdownLoading}
            setText={setText}
          />
        </BlockItemLayout>
      </Block>
    </div>
  )
}
//支付宝转账银行卡存款订单
export const BankToAlipayCredential = ({
  recharge,
  actualAmount,
  resetJump,
  setStep,
  setModel,
  credential,
  handleNext,
  setCountdownLoading,
  setText,
  ...props
}) => {
  const time = new Date(recharge.time_expired).getTime() - Date.now()
  const validPeriod = time > 0 ? parseInt(time) : 0
  return (
    <div>
      <Block>
        <BlockItemLayout justifyContent="center">
          <CommonSpan color="light-gray">付款详情</CommonSpan>
        </BlockItemLayout>
        <BlockItemLayout bgc="transparent">
          <CommonSpan color="silver">汇款人姓名：</CommonSpan>
          <CommonSpan color="active">{recharge.open_name}</CommonSpan>
        </BlockItemLayout>
        <BlockItemLayout>
          <CommonSpan color="silver">存入金额：</CommonSpan>
          <CommonSpan color="active">￥{recharge.amount}</CommonSpan>
        </BlockItemLayout>
        <BlockItemLayout bgc="transparent">
          <CommonSpan color="silver">实际到账：</CommonSpan>
          <CommonSpan color="active">￥{actualAmount.toFixed(2)}</CommonSpan>
        </BlockItemLayout>
      </Block>
      <Block>
        <BlockItemLayout justifyContent="center">
          <CommonSpan color="light-gray">收款账户</CommonSpan>
        </BlockItemLayout>
        <BankInfo credential={recharge.credential} />
        <BlockItemLayout>
          <OrderEffectiveTime
            validPeriod={validPeriod}
            setCountdownLoading={setCountdownLoading}
            setText={setText}
          />
        </BlockItemLayout>
      </Block>
    </div>
  )
}
//银行卡转账收款信息
const BankInfo = ({ credential }) => {
  const { data } = credential
  // const { open_bank /*, open_bank_code */} = data
  // const bankColor = bankInfo[open_bank_code]?.color || 'red'
  return (
    <BankInfoBox>
      {/* {open_bank_code && (
        <StartFlex>
          <CommonSpan
            color={bankColor}
            fontSize="20px"
            textAlign="center"
            lineHeight="30px"
            style={{
              width: '30px',
              height: '30px',
              background: '#fff',
              borderRadius: '50%'
            }}
          >
            <BankLogo code={open_bank_code} />
          </CommonSpan>
          <CommonSpan color="#fff" fontSize="18px" ml="2">
            {open_bank}
          </CommonSpan>
        </StartFlex>
      )} */}
      {data.open_bank && (
        <CopyItem title={'收款银行：'} value={data.open_bank} />
      )}
      <CopyItem title={'收款人姓名：'} value={data.name} />
      <CopyItem title={'收款卡号：'} value={data.account} />
      <CopyItem title={'收款支行：'} value={data.sub_bank} />
    </BankInfoBox>
  )
}
//银行卡存款订单信息
export const BankCredential = ({
  recharge,
  actualAmount,
  resetJump,
  setStep,
  setModel,
  credential,
  handleNext,
  setCountdownLoading,
  setText,
  ...props
}) => {
  const time = new Date(recharge.time_expired).getTime() - Date.now()
  const validPeriod = time > 0 ? parseInt(time) : 0
  return (
    <div>
      <Block>
        <BlockItemLayout borderBottom>
          <CommonSpan color="dark-gray">付款详情</CommonSpan>
        </BlockItemLayout>
        <BlockItemLayout bgc="transparent" borderBottom>
          <CommonSpan fontSize="12px" color="AAA">
            汇款人姓名：
          </CommonSpan>
          <CommonSpan fontSize="12px" color="dark-gray">
            {recharge.open_name}
          </CommonSpan>
        </BlockItemLayout>
        <BlockItemLayout borderBottom>
          <CommonSpan fontSize="12px" color="AAA">
            存入金额：
          </CommonSpan>
          <CommonSpan fontSize="12px" color="dark-gray">
            ￥{recharge.amount}
          </CommonSpan>
        </BlockItemLayout>
        <BlockItemLayout bgc="transparent">
          <CommonSpan fontSize="12px" color="AAA">
            实际到账：
          </CommonSpan>
          <CommonSpan fontSize="12px" color="dark-gray">
            ￥{actualAmount.toFixed(2)}
          </CommonSpan>
        </BlockItemLayout>
      </Block>
      <Block>
        <BlockItemLayout borderBottom>
          <CommonSpan color="dark-gray">收款账户</CommonSpan>
        </BlockItemLayout>
        <BankInfo credential={recharge.credential} />
        <BlockItemLayout borderBottom>
          <OrderEffectiveTime
            validPeriod={validPeriod}
            setCountdownLoading={setCountdownLoading}
            setText={setText}
          />
        </BlockItemLayout>
        <CommonSpan
          color="AAA"
          textAlign="center"
          lineHeight="40px"
          fontSize="12px"
          style={{ display: 'block' }}
        >
          请登录网上银行或手机银行完成转账
        </CommonSpan>
      </Block>
    </div>
  )
}
const QRBox = styled(CenterFlex)`
  width: 170px;
  height: 170px;
  margin: 15px auto;
  background: #fff;
`
const Mess = styled(StartFlex)`
  height: 36px;
  width: 100%;
  border: 1px solid ${props => props.theme.colors.active};
  border-radius: 6px;
  margin-top: 15px;
`
const MessTip = styled(CenterFlex)`
  height: 36px;
  width: 70px;
  background: ${props => props.theme.colors.active};
  border-top-left-radius: 6px;
  border-bottom-left-radius: 6px;
`
const InputBox = styled(CenterFlex)`
  height: 36px;
`
//USDT存款订单附言字段
export const UsdtFields = ({ fields = [], meta = {}, alias, ...props }) =>
  meta.completed === false ? (
    <Mess>
      <MessTip>
        <CommonSpan color="primaryText">※</CommonSpan>
        <CommonSpan color="primaryText">附言:</CommonSpan>
      </MessTip>
      {fields.map((s, i) => {
        let A = fieldsMap[s.field] || InputField
        if (meta.ui === 'usdt') {
          A = ExchangeField
        }
        return (
          <InputBox key={i}>
            <A {...props} />
          </InputBox>
        )
      })}
    </Mess>
  ) : null
//USDT存款订单
export const UsdtCredential = ({
  meta = { transform: false },
  url,
  data,
  recharge,
  protocol = '',
  handleChange,
  setFieldValue,
  setCountdownLoading,
  setText,
  ...props
}) => {
  const dom = useRef()
  const protocolData = data.find(s => s.protocol === protocol) || data[0]
  const time = new Date(recharge.time_expired).getTime() - Date.now()
  const validPeriod = time > 0 ? parseInt(time) : 0
  return (
    <>
      <Block>
        <CenterFlex style={{ padding: '10px' }}>
          <CommonSpan fontSize="12px" color="light-gray">
            支付数量(USDT)：
          </CommonSpan>
          <CommonSpan fontSize="12px" color="silver">
            不含手续费
          </CommonSpan>
        </CenterFlex>
        <CenterFlex>
          <CommonSpan fontSize="24px" color="active" fontWeight="bold">
            {protocolData.usdt}
          </CommonSpan>
          <BetweenFlex
            width="42px"
            ml="2"
            onClick={() => {
              copyTextToClipboard(protocolData.usdt)
              Toast.success('复制成功')
            }}
          >
            <FillImg
              style={{ width: '14px', height: '14px' }}
              src={TurnImg.copy}
            />
            <CommonSpan fontSize="12px" color="#02a7f0">
              复制
            </CommonSpan>
          </BetweenFlex>
        </CenterFlex>
        <BetweenFlex style={{ padding: '10px' }}>
          <CenterFlex>
            <CommonSpan fontSize="12px" color="silver">
              参考汇率：
            </CommonSpan>
            <CommonSpan active fontSize="12px">
              ￥{protocolData.exchange_rate}/USDT
            </CommonSpan>
          </CenterFlex>
          <CenterFlex>
            <CommonSpan fontSize="12px" color="silver">
              预计到账≈人民币：
            </CommonSpan>
            <CommonSpan active fontSize="12px">
              ￥{(protocolData.exchange_rate * protocolData.usdt).toFixed(2)}
            </CommonSpan>
          </CenterFlex>
        </BetweenFlex>
      </Block>
      <Block style={{ padding: '10px' }} ref={dom}>
        <CommonSpan
          style={{ display: 'block' }}
          lineHeight="20px"
          fontSize="12px"
          color="light-gray"
        >
          1、请勿向右方二维码支付任何非{' '}
          <CommonSpan active>
            USDT-{protocolData.protocol.toUpperCase()}
          </CommonSpan>{' '}
          协议的资产，否则资金无法到账及找回
        </CommonSpan>
        <CommonSpan
          style={{ display: 'block' }}
          lineHeight="20px"
          fontSize="12px"
          color="light-gray"
        >
          2、充值前务必确认地址及币种协议信息无误，否则无法到账。
        </CommonSpan>
        <CenterFlex>
          <QRBox>
            {protocolData.transform ? (
              <QRTransformer url={protocolData.address} />
            ) : (
              <QRImage url={protocolData.address} />
            )}
          </QRBox>
        </CenterFlex>
        <BetweenFlex
          style={{
            width: '80%',
            background: 'transparent',
            height: '24px',
            margin: '0 auto',
            borderRadius: '4px',
            padding: '0 10px'
          }}
          onClick={() => {
            copyTextToClipboard(protocolData.address)
            Toast.success('复制成功')
          }}
        >
          <CommonSpan
            fontSize="12px"
            color="silver"
            style={{
              width: '100%',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}
          >
            {protocolData.address}
          </CommonSpan>
          <BetweenFlex width="48px">
            <FillImg
              style={{ width: '14px', height: '14px' }}
              src={TurnImg.copy}
            />
            <CommonSpan fontSize="12px" color="#02a7f0">
              复制
            </CommonSpan>
          </BetweenFlex>
        </BetweenFlex>
        <CenterFlex style={{ margin: '10px 0' }}>
          <CommonSpan color="light-gray" fontSize="12px">
            请用
          </CommonSpan>
          <CommonSpan active fontSize="12px">
            钱包APP
          </CommonSpan>
          <CommonSpan color="light-gray" fontSize="12px">
            扫描二维码完成付款
          </CommonSpan>
        </CenterFlex>
        <CenterFlex
          style={{
            width: '100px',
            height: '32px',
            margin: '0 auto',
            background: '#8E8E99',
            borderRadius: '6px'
          }}
          onClick={() => {
            dom &&
              dom.current &&
              toPng(dom.current)
                .then(dataUrl => {
                  downloadImage(dataUrl, '二维码信息.png')
                })
                .catch(console.warn)
          }}
        >
          <CommonSpan fontSize="12px" color="#fff">
            保存二维码
          </CommonSpan>
        </CenterFlex>
        {/* <UsdtFields alias={recharge.channel_alias} {...recharge.credential} /> */}
      </Block>
      <Block>
        <BlockItemLayout>
          <OrderEffectiveTime
            validPeriod={validPeriod}
            setCountdownLoading={setCountdownLoading}
            setText={setText}
          />
        </BlockItemLayout>
      </Block>
    </>
  )
}
//云闪付转账存款订单
export const UnionTransferCredential = ({
  meta = { transform: false },
  url,
  data,
  recharge,
  handleChange,
  setCountdownLoading,
  setText,
  ...props
}) => {
  const time = new Date(recharge.time_expired).getTime() - Date.now()
  const validPeriod = time > 0 ? parseInt(time) : 0
  return (
    <>
      <Block style={{ padding: '10px' }}>
        <ColumnFlex>
          <CommonSpan color="light-gray" fontSize="12px">
            支付金额
          </CommonSpan>
          <CommonSpan
            active
            fontWeight="bold"
            fontSize="20px"
            lineHeight="40px"
          >
            ￥{recharge.amount}
          </CommonSpan>
          <CenterFlex height="40px">
            <CommonSpan color="silver" fontSize="12px">
              实际到账：
            </CommonSpan>
            <CommonSpan active fontSize="12px">
              ￥{props.actualAmount}
            </CommonSpan>
          </CenterFlex>
        </ColumnFlex>
      </Block>
      <Block style={{ padding: '10px' }}>
        <ColumnFlex>
          <CommonSpan color="light-gray">
            请使用{PayTypeMaps[recharge.pay_type]}扫描二维码进行支付
          </CommonSpan>
          <QRBox>
            {meta.transform ? (
              <QRTransformer url={url} />
            ) : (
              <QRImage url={url} />
            )}
          </QRBox>
          <CommonSpan color="#EC808D" fontSize="12px">
            温馨提示：收款账户不定期更新，请于15分钟内完转账
          </CommonSpan>
        </ColumnFlex>
      </Block>
      <Block>
        <BlockItemLayout>
          <CommonSpan color="silver">订单号：</CommonSpan>
          <CommonSpan color="active">{recharge.order_no}</CommonSpan>
        </BlockItemLayout>
        <CompleteFields
          alias={recharge.channel_alias}
          {...recharge.credential}
        />
        <BlockItemLayout>
          <OrderEffectiveTime
            validPeriod={validPeriod}
            setCountdownLoading={setCountdownLoading}
            setText={setText}
          />
        </BlockItemLayout>
      </Block>
    </>
  )
}
//微信转手机存款订单
export const WxtoPhoneCredential = ({
  recharge,
  actualAmount,
  resetJump,
  setStep,
  setModel,
  credential,
  handleNext,
  setCountdownLoading,
  setText,
  channel = { payees: [{}] },
  ...props
}) => {
  const time = new Date(recharge.time_expired).getTime() - Date.now()
  const validPeriod = time > 0 ? parseInt(time) : 0
  return (
    <div>
      <Block>
        <BlockItemLayout justifyContent="center">
          <CommonSpan fontSize="12px" color="dark-gray">
            付款详情
          </CommonSpan>
        </BlockItemLayout>
        <BlockItemLayout bgc="transparent">
          <CommonSpan fontSize="12px" color="silver">
            订单号：
          </CommonSpan>
          <CommonSpan fontSize="12px" color="active">
            {recharge.order_no}
          </CommonSpan>
        </BlockItemLayout>
        <BlockItemLayout>
          <CommonSpan fontSize="12px" color="silver">
            存入金额：
          </CommonSpan>
          <CommonSpan fontSize="12px" color="active">
            ￥{recharge.amount}
          </CommonSpan>
        </BlockItemLayout>
        <BlockItemLayout bgc="transparent">
          <CommonSpan fontSize="12px" color="silver">
            实际到账：
          </CommonSpan>
          <CommonSpan fontSize="12px" color="active">
            ￥{actualAmount.toFixed(2)}
          </CommonSpan>
        </BlockItemLayout>
      </Block>
      <CenterFlex>
        <CommonSpan color="light-gray">
          请根据下方提供的收款信息进行付款
        </CommonSpan>
      </CenterFlex>
      <Block>
        <BlockItemLayout justifyContent="center">
          <CommonSpan fontSize="12px" color="light-gray">
            收款信息
          </CommonSpan>
        </BlockItemLayout>
        <BlockItemLayout
          bgc="transparent"
          onClick={() => {
            copyTextToClipboard(channel.payees[0].account)
            Toast.success('复制成功')
          }}
        >
          <div>
            <CommonSpan fontSize="12px" color="light-gray">
              收款手机号：
            </CommonSpan>
            <CommonSpan fontSize="12px" active>
              {channel.payees[0].account}
            </CommonSpan>
          </div>
          <BetweenFlex width="42px">
            <FillImg
              style={{ width: '14px', height: '14px' }}
              src={TurnImg.copy}
            />
            <CommonSpan fontSize="12px" color="#02a7f0">
              复制
            </CommonSpan>
          </BetweenFlex>
        </BlockItemLayout>
        <CompleteFields
          bgc="transparent"
          alias={recharge.channel_alias}
          {...recharge.credential}
        />
        <BlockItemLayout bgc="transparent">
          <OrderEffectiveTime
            validPeriod={validPeriod}
            setCountdownLoading={setCountdownLoading}
            setText={setText}
          />
        </BlockItemLayout>
      </Block>
    </div>
  )
}
//存款订单适配器
const renderCredential = ({
  BankCredential,
  QRCodeCredential,
  RedirectCredential,
  WxtoPhoneCredential,
  BankToAlipayCredential,
  UnionTransferCredential,
  AlipayCredential,
  UsdtCredential
}) => {
  const v2 = {
    bank: BankCredential,
    redirect: RedirectCredential,
    qrcode: QRCodeCredential,
    wx_phone: WxtoPhoneCredential,
    bankToAlipay: BankToAlipayCredential,
    union_transfer: UnionTransferCredential,
    alipay_account: AlipayCredential,
    usdt: UsdtCredential
  }
  return ({ type, ...props }) => {
    const newProps = { url: '', meta: {}, ...props }
    let Credential = v2[type]
    const meta = props.meta
    if (meta && meta.ui === 'union_transfer') {
      Credential = v2['union_transfer']
    }
    if (type === 'bank' && meta && meta.ui === 'alipay') {
      Credential = v2['bankToAlipay']
    }
    if (type === 'bank' && meta && meta.ui === 'alipay_account') {
      Credential = v2['alipay_account']
    }
    if (meta && meta.ui === 'usdt') {
      Credential = v2['usdt']
    }
    return <Credential {...newProps} />
  }
}
export default renderCredential
