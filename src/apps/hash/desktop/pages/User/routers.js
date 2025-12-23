import React, { lazy, Suspense } from 'react'
import { Router } from '@reach/router'
// import Home from './Home' //我的

const Recharge = lazy(() => import('./Recharge')) //充值
const FiatCredential = lazy(() => import('./Recharge/Fiat/Credential')) //法币充值订单
const FiatRechargeInfo = lazy(() => import('./Recharge/Fiat/RechargeInfo')) //法币充值信息
const Transfer = lazy(() => import('./Transfer')) //转账
const CommissionFlow = lazy(() => import('components/Exchange/Commision')) //转账
const Safety = lazy(() => import('./Safety')) //安全中心
const ChangePassword = lazy(() => import('./Change_password/index')) //找回登录密码
const SetEmail = lazy(() => import('./SetEmail')) //设置邮箱
const EmailBound = lazy(() => import('./SetEmail/EmailBound')) //邮箱已绑定
const ChangeOldPassword = lazy(() => import('./ChangeOldPassword')) //旧密码重置密码
const ResetPassword = lazy(() => import('./ResetPassword')) //重置密码
const SetFundPassword = lazy(() => import('./SetFundPassword')) //设置资金密码
const SetAddress = lazy(() => import('./SetAddress')) //绑定TRC20地址
const AddressBound = lazy(() => import('./SetAddress/AddressBound')) //TRC20地址已绑定
const Telegram = lazy(() => import('./Telegram')) //telegram
const CardsBound = lazy(() => import('./CardsBound')) //钱包绑定
const TransferVerification = lazy(() => import('./TransferVerification')) //转账验证
const ResetWp = lazy(() => import('./ResetWp')) //找回资金密码
const RiskyUsersAddress = lazy(() => import('./RiskyUsersAddress')) //风险用户地址验证
const BindingAddressSuccess = lazy(() =>
  import('./RiskyUsersAddress/BindingAddressSuccess')
) // 绑定地址成
const Authenticator = lazy(() => import('./Authenticator/index')) //谷歌验证器
const SecurityForm = lazy(() => import('./Authenticator/SecurityForm')) //安全验证
const SwitchForm = lazy(() => import('./Authenticator/SwitchForm')) //安全验证
const AccountManage = lazy(() => import('./AccountManage')) //账户管理

const FundDetails = lazy(() => import('./FundDetails')) //账变记录
// import ExchangeDetails from './FundDetails/ExchangeDetails' // 兑换明细详情
// import RechargeDetails from './FundDetails/RechargeDetails' // 充值明细详情
// import EnvelopeDetail from './FundDetails/EnvelopeDetail' // 红包明细详情
const Withdraw = lazy(() => import('./Withdraw')) //提现页
// import Codingvolume from './Withdraw/Codingvolume' //打码量列表
const EnvelopeCenter = lazy(() => import('./EnvelopeCenter')) //红包中心
const GuidelineTg = lazy(() =>
  import('./EnvelopeCenter/components/GuidelineTg')
) //分享到Telegram指引
const Agent = lazy(() => import('./Agent')) //代理系统
const BetRecord = lazy(() => import('./BetRecord')) //投注记录
const ChangeSecurityFirstStep = lazy(() =>
  import('./ChangeSecurity/ChangeSecurityFirstStep')
) //修改密保 step1
const ChangeSecuritySecondStep = lazy(() =>
  import('./ChangeSecurity/ChangeSecuritySecondStep')
) //修改密保 step2
const Email = lazy(() => import('./Authenticator/Email'))
const SecretSecurity = lazy(() => import('./Authenticator/SecretSecurity'))
const RealName = lazy(() => import('./Authenticator/RealName'))
const Phone = lazy(() => import('./Authenticator/Phone'))
const WpPassword = lazy(() => import('./Authenticator/WpPassword'))
const Password = lazy(() => import('./Authenticator/Password'))
const FindBackPassword = lazy(() => import('./Authenticator/FindBackPassword'))
const EditAccountForm = lazy(() => import('./AccountManage/EditForm'))
// 能量租赁
const EnergyRental = lazy(() => import('./EnergyRental'))
// 兑换中心
const ExchangeCenter = lazy(() => import('./Exchange'))
const EnergyRentalRecords = lazy(() => import('./EnergyRental/Records'))
const LoadingFallback = () => (
  <div
    style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh'
    }}
  >
    加载中...
  </div>
)

export default () => (
  <Suspense fallback={<LoadingFallback />}>
    <Router style={{ width: '100%' }}>
      {/* <Home path="home" /> */}
      <Recharge path="home" />
      <Email path="/email" />
      <EditAccountForm path="/editAccountForm" />
      <EnergyRental path="/energy_rental" />
      <ExchangeCenter path="/exchange_center" />

      <SecretSecurity path="/secret_security" />
      <RealName path="/name" />
      <Phone path="/phone" />
      <WpPassword path="/wp_password" />
      <Password path="/password" />
      <FindBackPassword path="/find_back_password" />
      <TransferVerification path="/transfer_verification" />
      <ResetPassword path="/reset_password" />
      <ChangeOldPassword path="/change_old_password" />
      <ChangePassword path="/change_password" />
      <SetEmail path="/set_email" />
      <EmailBound path="/email_bound" />
      <Recharge path="/recharge" />
      <FiatCredential path="/fiat_credential" />
      <FiatRechargeInfo path="/fiat_recharge_info" />
      <Transfer path="/transfer" />
      <CommissionFlow path="/flow" />
      <Safety path="/safety" />
      <SetFundPassword path="/set_wp" />
      <SetAddress path="/set_address" />
      <CardsBound path="/cards_bound" />
      <AddressBound path="/address_bound" />
      <Telegram path="/telegram" />
      <ResetWp path="/reset_wp" />
      <RiskyUsersAddress path="/users_address" />
      <BindingAddressSuccess path="/binding_success" />
      <Authenticator path="/authenticator" />
      <SecurityForm path="/security" />
      <SwitchForm path="/switch_auth" />
      <AccountManage path="/accountForm" />
      <FundDetails path="/fund_details" />
      {/* <ExchangeDetails path="/exchange_details" /> */}
      {/* <RechargeDetails path="/recharge_details" /> */}
      {/* <EnvelopeDetail path="/envelope_details" /> */}
      <Withdraw path="/withdraw" />
      {/* <Codingvolume path="/volume" /> */}
      <EnvelopeCenter path="/envelope" />
      <GuidelineTg path="/guidelines" />
      <Agent path="/promote" />
      <ChangeSecurityFirstStep path="/changeSecurityFirstStep" />
      <ChangeSecuritySecondStep path="/changeSecuritySecondStep" />
      <BetRecord path="/betRecord" />
      <EnergyRentalRecords path="/energy_rental_records" />
    </Router>
  </Suspense>
)
