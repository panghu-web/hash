import React, { Suspense, lazy } from 'react'
import { Redirect, Router } from '@reach/router'
import { useSelector } from 'react-redux'
import ScrollToTop from 'components/ScrollToTop'
import { parse } from 'query-string'
import { useLocation } from '@reach/router'
import useRouteGuard from 'hooks/useRouteGuard'
import SkeletonLoading from 'components/SkeletonLoading'
import usePrefetchModules from 'hooks/usePrefetchModules'
import Home from './pages/Home'
import BandwidthConfirm from 'components/EnergyRental/Confirm/Bandwidth'

const Tutorial = lazy(() => import('./pages/Tutorial'))
const PromotionConsultation = lazy(() =>
  import('./pages/PromotionConsultation')
)

const Welfare = lazy(() => import('./pages/welfare'))
const WelfareDetail = lazy(() => import('./pages/welfare/Detail'))
const Download = lazy(() => import('./pages/Download'))
const Help = lazy(() => import('./pages/help'))
// const Home = lazy(() => import('./pages/Home'))
const Yule = lazy(() => import('./pages/Home/YuLe'))
const SlotSearch = lazy(() => import('./pages/Home/SlotSearch'))
const UserPage = lazy(() => import('./pages/User'))
const LongDragon = lazy(() => import('./pages/BetPage/LongDragon'))
const HashLottery = lazy(() => import('./pages/BetPage/HashLottery'))
const WinningInquiryTutorial = lazy(() =>
  import('./pages/WinningInquiryTutorial')
)
const VerifyBalance = lazy(() => import('./pages/VerifyBalance'))
const PageNotFound = lazy(() => import('./pages/PageNotFound'))
const HashGame = lazy(() => import('./pages/BetPage/HashGame'))
const BetDetails = lazy(() => import('components/BetDetails'))
const Login = lazy(() => import('./pages/Login'))
const TgLogin = lazy(() => import('components/TgLogin'))
const Register = lazy(() => import('components/Register'))
const PrizePool = lazy(() => import('components/PrizePool'))
const RetrievePassword = lazy(() => import('components/RetrievePassword')) //找回密码
const Exchange = lazy(() => import('components/Exchange')) //货币兑换
const RegisterAndRetrieveAccountVerifyAddress = lazy(() =>
  import('components/RegisterAndRetrieveAccountVerifyAddress')
) //注册和找回密码验证地址
// const RetrieveAccount = lazy(() => import('components/RetrieveAccount')) //地址验证找回账号
const RetrieveAccountResetPws = lazy(() =>
  import('components/RetrieveAccountResetPws')
) //地址找回账号重置密码
const EnvelopeReceive = lazy(() => import('components/EnvelopeCenter/Receive')) //领取红包
const Install = lazy(() => import('./pages/Install'))
const AntiHijackingTutorial = lazy(() =>
  import('./pages/AntiHijackingTutorial')
)
const SecurityRetrieveAccount = lazy(() =>
  import('components/SecurityRetrieveAccount')
)
const EnergyRentalConfirm = lazy(() =>
  import('components/EnergyRental/Confirm')
)
const IOSEazyInstall = lazy(() => import('./pages/IOSEazyInstall'))
const IOSFastInstall = lazy(() => import('./pages/IOSFastInstall'))
const EnergyRentalRecords = lazy(() =>
  import('components/EnergyRental/Records')
)

const Unauthorized = () => {
  const IS_Other_Device_Login =
    window.sessionStorage.getItem('IS_Other_Device_Login') === 'yes'
  return (
    <Redirect to={IS_Other_Device_Login ? '/' : '/login'} from={''} noThrow />
  )
}

const ProtectedRoute = ({ component: Component, ...props }) => {
  const { isAuthenticated } = useSelector(state => state.user)
  const location = useLocation()

  // 白名单（不需要鉴权的子路由）
  const whitelist = ['/user/energy_rental']

  if (!isAuthenticated && !whitelist.includes(location.pathname)) {
    return <Unauthorized />
  }

  return <Component {...props} />
}

export default () => {
  const location = useLocation()
  const { line = '' } = parse(location.search)
  if (line) {
    sessionStorage.setItem('line', line)
  }
  // 主bundle 加载完后，偷偷预加载所需页面 页面
  usePrefetchModules([
    // () => import('./pages/Home'),
    () => import('./pages/Home/YuLe'),
    () => import('./pages/BetPage/HashLottery'),
    () => import('./pages/BetPage/HashGame'),
    () => import('./pages/BetPage/LongDragon'),
    () => import('./pages/User'),
    () => import('./pages/welfare')
  ])
  // 使用路由守卫
  useRouteGuard([
    '/slot-search',
    '/discount',
    '/discount/detail',
    '/user',
    '/energy_rental_confirm'
  ])

  return (
    <Suspense fallback={<SkeletonLoading />}>
      <Router style={{ width: '100%', height: '100%' }}>
        <ScrollToTop path={'/'}>
          <Home path="/" />
          <Yule path="/yule" />
          <ProtectedRoute path="/slot-search" component={SlotSearch} />
          {/* 防劫持教程 */}
          <AntiHijackingTutorial path="/anti_hijacking_tutorial" />
          <Install path="/install" />
          <IOSEazyInstall path="/IOSEazyInstall" />
          <IOSFastInstall path="/IOSFastInstall" />
          <Tutorial path="/tutorial" />
          <Login path="/login" />
          <TgLogin path="/telegram-login" />
          <Register path="/register" />
          <EnergyRentalRecords path="/energy_rental_records" />
          <RetrievePassword path="/change_password" />
          <WinningInquiryTutorial path="/winning_inquiry_tutorial" />
          <VerifyBalance path="/verify_balance" />
          <PromotionConsultation path="/promotion_consultation" />
          <ProtectedRoute path="/discount" component={Welfare} />
          <ProtectedRoute path="/discount/detail" component={WelfareDetail} />
          <PrizePool path="/prize_pool" />
          <Download path="/download" />
          <Exchange path="/exchange" />
          <ProtectedRoute path="/user/*" component={UserPage} />
          <ProtectedRoute
            path="/energy_rental_confirm"
            component={EnergyRentalConfirm}
          />
          <ProtectedRoute
            path="/bandwidth_rental_confirm"
            component={BandwidthConfirm}
          />
          <Help path="/help/*" />
          {/* 新版 */}
          <HashGame path="/hashGame" />
          {/* 长龙投注 */}
          <LongDragon path="/longDragon" />
          {/* 彩票路由 */}
          <HashLottery path="/hashLottery" />
          <BetDetails path="/betDetails" />
          <RegisterAndRetrieveAccountVerifyAddress path="/verify_address" />
          <RetrieveAccountResetPws path="/retrieve_account_reset_pws" />
          <EnvelopeReceive path="/receive" />
          <SecurityRetrieveAccount path="/securityRetrieveAccount" />
          <PageNotFound default />
        </ScrollToTop>
      </Router>
    </Suspense>
  )
}
