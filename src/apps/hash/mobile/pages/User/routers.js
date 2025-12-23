import React, { Suspense, lazy } from 'react'
import { Router } from '@reach/router'
import SkeletonLoading from 'components/SkeletonLoading'

import Home from 'components/User/Home'
import Recharge from 'components/User/Recharge'
import FiatCredential from 'components/User/Recharge/Fiat/Credential'
import FiatRechargeInfo from 'components/User/Recharge/Fiat/RechargeInfo'
import Withdraw from 'components/User/Withdraw'
import BetRecord from './BetRecord'

// const Home = lazy(() => import('components/User/Home'))
// const Recharge = lazy(() => import('components/User/Recharge'))
// const FiatCredential = lazy(() =>
//   import('components/User/Recharge/Fiat/Credential')
// )
// const FiatRechargeInfo = lazy(() =>
//   import('components/User/Recharge/Fiat/RechargeInfo')
// )
const Transfer = lazy(() => import('components/User/Transfer'))
const CommissionFlow = lazy(() => import('components/Exchange/Commision'))
const Safety = lazy(() => import('components/User/Safety'))
const SetEmail = lazy(() => import('components/User/SetEmail'))
const EmailBound = lazy(() => import('components/User/SetEmail/EmailBound'))
const ChangeOldPassword = lazy(() =>
  import('components/User/ChangeOldPassword')
)
const ResetPassword = lazy(() => import('components/User/ResetPassword'))
const SetFundPassword = lazy(() => import('components/User/SetFundPassword'))
const SetAddress = lazy(() => import('components/User/SetAddress'))
const AddressBound = lazy(() =>
  import('components/User/SetAddress/AddressBound')
)
const Telegram = lazy(() => import('components/User/Telegram'))
const CardsBound = lazy(() => import('components/User/CardsBound'))
const TransferVerification = lazy(() =>
  import('components/User/TransferVerification')
)
const ResetWp = lazy(() => import('components/User/ResetWp'))
const RiskyUsersAddress = lazy(() =>
  import('components/User/RiskyUsersAddress')
)
const BindingAddressSuccess = lazy(() =>
  import('components/User/RiskyUsersAddress/BindingAddressSuccess')
)
const Authenticator = lazy(() => import('components/User/Authenticator/index'))
const SecurityForm = lazy(() =>
  import('components/User/Authenticator/SecurityForm')
)
const SwitchForm = lazy(() =>
  import('components/User/Authenticator/SwitchForm')
)
const Email = lazy(() => import('components/User/Authenticator/Email'))
const AccountManage = lazy(() => import('components/User/AccountManage'))
const AddAccountForm = lazy(() =>
  import('components/User/AccountManage/AddForm')
)
const EditAccountForm = lazy(() =>
  import('components/User/AccountManage/EditForm')
)
const FundDetails = lazy(() => import('../FundDetails'))
const ExchangeDetails = lazy(() =>
  import('components/User/FundDetails/ExchangeDetails')
)
const RechargeDetails = lazy(() =>
  import('components/User/FundDetails/RechargeDetails')
)
const TransferDetails = lazy(() =>
  import('components/User/FundDetails/TransferDetails')
)
const EnvelopeDetail = lazy(() =>
  import('components/User/FundDetails/EnvelopeDetail')
)
// const Withdraw = lazy(() => import('components/User/Withdraw'))
const WithdrawalDetail = lazy(() =>
  import('components/User/Withdraw/WithdrawalDetail')
)
const Codingvolume = lazy(() => import('components/User/Withdraw/Codingvolume'))
const EnvelopeCenter = lazy(() => import('components/EnvelopeCenter'))
const GuidelineTg = lazy(() =>
  import('components/EnvelopeCenter/components/GuidelineTg')
)
const EnvelopeRecord = lazy(() =>
  import('components/EnvelopeCenter/components/EnvelopeRecord')
)
const CommissionRecord = lazy(() =>
  import('components/EnvelopeCenter/components/CommissionRecord')
)
const Agent = lazy(() => import('./Agent'))

// const BetRecord = lazy(() => import('./BetRecord'))
const BetRecordDetail = lazy(() =>
  import('./BetRecord/LotteryRecord/BetRecordDetail')
)
const ChaseNumberBetDetails = lazy(() =>
  import('./BetRecord/LotteryRecord/ChaseNumberBetDetails')
)
const ChaseNumberBetDetailsList = lazy(() =>
  import('./BetRecord/LotteryRecord/ChaseNumberBetDetailsList')
)
const GamingRecordDetail = lazy(() =>
  import('./BetRecord/GamingRecord/GamingRecordDetail')
)

const ChangeSecurityFirstStep = lazy(() =>
  import('components/User/ChangeSecurity/ChangeSecurityFirstStep')
)
const ChangeSecuritySecondStep = lazy(() =>
  import('components/User/ChangeSecurity/ChangeSecuritySecondStep')
)

const SecretSecurity = lazy(() =>
  import('components/User/Authenticator/SecretSecurity')
)
const RealName = lazy(() => import('components/User/Authenticator/RealName'))
const Phone = lazy(() => import('components/User/Authenticator/Phone'))
const WpPassword = lazy(() =>
  import('components/User/Authenticator/WpPassword')
)
const Password = lazy(() => import('components/User/Authenticator/Password'))
const FindBackPassword = lazy(() =>
  import('components/User/Authenticator/FindBackPassword')
)
const FixedRateWallet = lazy(() => import('components/FixedRateWallet'))
const EnergyRental = lazy(() => import('components/EnergyRental'))
export default () => {
  return (
    <Suspense fallback={<SkeletonLoading/>}>
      <Router style={{ width: '100%' }}>
        <Home path="home" />
        <TransferVerification path="/transfer_verification" />
        <ResetPassword path="/reset_password" />
        <ChangeOldPassword path="/change_old_password" />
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
        <Email path="/email" />
        <EnergyRental path="/energy_rental" />
        <SecretSecurity path="/secret_security" />
        <RealName path="/name" />
        <Phone path="/phone" />
        <WpPassword path="/wp_password" />
        <Password path="/password" />
        <FindBackPassword path="/find_back_password" />
        <AccountManage path="/accountManage" />
        <AddAccountForm path="/accountForm" />
        <EditAccountForm path="/editAccountForm" />
        <FundDetails path="/fund_details" />
        <WithdrawalDetail path="/withdrawal_details" />
        <ExchangeDetails path="/exchange_details" />
        <RechargeDetails path="/recharge_details" />
        <TransferDetails path="/transfer_details" />
        <EnvelopeDetail path="/envelope_details" />
        <Withdraw path="/withdraw" />
        <Codingvolume path="/volume" />
        <Agent path="/promote" />
        <EnvelopeCenter path="/envelope" />
        <FixedRateWallet path="/fixed_rate_wallet" />
        <EnvelopeRecord path="/envelope_record" />
        <CommissionRecord path="/commission_record" />
        <GuidelineTg path="/guidelines" />
        <BetRecord path="/betRecord" />
        <BetRecordDetail path="/betRecordDetail" />
        <ChaseNumberBetDetails path="/chaseNumberBetDetails" />
        <ChaseNumberBetDetailsList path="/chaseNumberBetDetailsList" />
        <GamingRecordDetail path="/gamingRecordDetail" />
        <ChangeSecurityFirstStep path="/changeSecurityFirstStep" />
        <ChangeSecuritySecondStep path="/changeSecuritySecondStep" />
      </Router>
    </Suspense>
  )
}
