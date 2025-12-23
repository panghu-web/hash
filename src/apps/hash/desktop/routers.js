import React, { Suspense, lazy } from 'react'
// import { useSelector } from 'react-redux'
// import { Redirect, useLocation } from '@reach/router'
import { Router } from '@reach/router'
import ScrollToTop from 'components/ScrollToTop'
import Loading from 'components/Loading'
import { Redirect } from '@reach/router'
import { useSelector } from 'react-redux'
// import { useSelector } from 'react-redux'
// import { Redirect } from '@reach/router'
import { parse } from 'query-string'
import { useLocation } from '@reach/router'
import useRouteGuard from 'hooks/useRouteGuard'
import usePrefetchModules from 'hooks/usePrefetchModules'
import Home from './pages/Home'

const Tutorial = lazy(() => import('./pages/Tutorial'))
const WinningInquiryTutorial = lazy(() =>
  import('./pages/WinningInquiryTutorial')
)
const VerifyBalance = lazy(() => import('./pages/VerifyBalance'))
const PageNotFound = lazy(() => import('./pages/PageNotFound'))
const PromotionConsultation = lazy(() =>
  import('./pages/PromotionConsultation')
)
const Welfare = lazy(() => import('./pages/welfare'))
const Download = lazy(() => import('./pages/Download'))
const Help = lazy(() => import('./pages/help'))
// const Home = lazy(() => import('./pages/Home'))
const UserPage = lazy(() => import('./pages/User'))
const LongDragon = lazy(() => import('./pages/BetPage/LongDragon'))
const HashLottery = lazy(() => import('./pages/BetPage/HashLottery'))
const HashLotteryChart = lazy(() =>
  import('./pages/BetPage/HashLottery/TrendChart/HashLotteryChart')
)
const EnvelopeReceive = lazy(() =>
  import('./pages/User/EnvelopeCenter/Receive')
)
const HashGame = lazy(() => import('./pages/BetPage/HashGame'))
const Login = lazy(() => import('./pages/Login'))
const TgLogin = lazy(() => import('components/TgLogin'))
const Register = lazy(() => import('./pages/Register'))
const PrizePool = lazy(() => import('./pages/PrizePool/index'))
const RetrievePassword = lazy(() => import('components/RetrievePassword'))
const RegisterAndRetrieveAccountVerifyAddress = lazy(() =>
  import('components/RegisterAndRetrieveAccountVerifyAddress')
)

const EnergyRentalConfirm = lazy(() =>
  import('components/EnergyRental/Confirm')
)

// const RetrieveAccount = lazy(() => import('components/RetrieveAccount'))
const RetrieveAccountResetPws = lazy(() =>
  import('components/RetrieveAccountResetPws')
)
const Install = lazy(() => import('./pages/Install'))
const AntiHijackingTutorial = lazy(() =>
  import('./pages/AntiHijackingTutorial')
)

const Unauthorized = () => {
  return <Redirect to={'/?login=1'} from={''} noThrow />
}

const ProtectedRoute = ({ component: Component, ...props }) => {
  const { isAuthenticated } = useSelector(state => state.user)

  if (!isAuthenticated) {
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
  // 使用路由守卫
  useRouteGuard([
    '/user',
    '/energy_rental_confirm',
    '/welfare',
    '/prize_pool',
    '/longDragon',
    '/hashLottery',
    '/hashLotteryChart'
  ])
  usePrefetchModules([
    // () => import('./pages/Home'),
    () => import('./pages/BetPage/HashLottery'),
    () => import('./pages/BetPage/HashGame'),
    () => import('./pages/BetPage/LongDragon'),
    () => import('./pages/User'),
    () => import('./pages/welfare')
  ])
  return (
    <Suspense fallback={<Loading />}>
      <Router>
        <ScrollToTop path={'/'}>
          <Home path="/" />
          <Install path="/install" />
          {/* 防劫持教程 */}
          <AntiHijackingTutorial path="/anti_hijacking_tutorial" />
          <EnergyRentalConfirm path="/energy_rental_confirm" />
          <Tutorial path="/tutorial" />
          <Login path="/login" />
          <TgLogin path="/telegram-login" />
          <Register path="/register" />
          <RetrievePassword path="/change_password" />
          <WinningInquiryTutorial path="/winning_inquiry_tutorial" />
          <VerifyBalance path="/verify_balance" />
          <PromotionConsultation path="/promotion_consultation" />
          <ProtectedRoute path="/welfare" component={Welfare} />
          <PrizePool path="/prize_pool" />
          <Download path="/download" />
          {/* <Exchange path="/exchange" /> */}
          <UserPage path="/user/*" />
          <Help path="/help/*" />
          {/* 新版 */}

          <HashGame path="/hashGame" />
          {/* 长龙投注 */}
          <LongDragon path="/longDragon" />
          {/* 彩票路由 */}
          <HashLottery path="/hashLottery" />
          <HashLotteryChart path="/hashLotteryChart" />

          {/* <Chart path="/hashLotteryChart" /> */}
          {/* <ShopCart path="/hashLotteryShopCart" /> */}

          {/* <BetDetails path="/betDetails" /> */}
          {/* <GamesTotalRecord path="/gamesTotalRecord" />
        <GamesRecord path="/gamesRecord" />
        <GamingRecord path="/gamingRecord" /> */}
          {/* <LotteryRecord path="/lotteryRecord" /> */}
          {/* <ChaseNumberBetDetails path="/chaseNumberBetDetails" />
        <ChaseNumberBetDetailsList path="/chaseNumberBetDetailsList" /> */}
          <RegisterAndRetrieveAccountVerifyAddress path="/verify_address" />
          {/* <RetrieveAccount path="/retrieve_account" /> */}
          <RetrieveAccountResetPws path="/retrieve_account_reset_pws" />
          <EnvelopeReceive path="/receive" />
          <PageNotFound default />
        </ScrollToTop>
      </Router>
    </Suspense>
  )
}
