import React, { useEffect } from 'react'
import { ThemeProvider } from 'styled-components'
import { Location } from '@reach/router'
import { AuthProvider } from 'helpers/AuthContext'
import 'antd-mobile/dist/antd-mobile.css'
import './index.css'
import 'assets/font/numberFont/numberFont.css'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import 'rc-pagination/assets/index.css'
import theme from './theme'
import Routers from './routers'
import Footer from './components/Footer'
import Fetch from 'components/Fetch'
import GoLogin from 'components/GoLogin'
import PopupKit from 'components/PopupKit'
import ModalKit from 'components/ModalKit'
import IframeLaunchGame from 'components/IframeLaunchGame'
import RouteRedirect from 'components/RouteRedirect'
import { WsProvider } from 'helpers/WsContext'
import { Toast } from 'antd-mobile'
import ReceiveRed from './components/ReceiveRed'
import WinningModal from 'apps/hash/mobile/pages/welfare/LuckyArrange5/WinningModal'
import 'antd/es/tooltip/style/css'
import { useDispatch, useSelector } from 'react-redux'
import { setShowModal } from 'slices/ui'
import { handleEmpty, isInAppWebView } from 'utils'
// import WebsocketState from 'components/WebsocketState'

Toast.config({ duration: 2, mask: false })

export default () => {
  const dispatch = useDispatch()
  const { app_download_enabled } = useSelector(state => state.hash)
  const noFooterRouter = ['/install', '/login', '/register', '/slot-search']
  useEffect(() => {
    handleEmpty(app_download_enabled, false) &&
      isInAppWebView() &&
      dispatch(setShowModal({ type: 'AppleOfficialVersionInstall' }))
  }, [app_download_enabled, dispatch])
  return (
    <Location>
      {({ location }) => {
        const { pathname } = location

        const hideFooter = noFooterRouter.includes(pathname)
        return (
          <AuthProvider>
            <ThemeProvider theme={theme}>
              <WsProvider>
                <RouteRedirect />
                <GoLogin />
                <PopupKit />
                <ModalKit />
                <IframeLaunchGame />
                <Routers />
                {!hideFooter && <Footer />}
                <Fetch />
                <ReceiveRed />
                <WinningModal />
                {/* <WebsocketState/> */}
              </WsProvider>
            </ThemeProvider>
          </AuthProvider>
        )
      }}
    </Location>
  )
}
