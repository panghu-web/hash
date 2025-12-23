import React from 'react'
import { ThemeProvider } from 'styled-components'
import { Location } from '@reach/router'
import { AuthProvider } from 'helpers/AuthContext'
import 'antd-mobile/dist/antd-mobile.css'
import './index.css'
import 'assets/font/numberFont/numberFont.css'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import theme from './theme'
import Routers from './routers'
// import Footer from './components/Footer'
import Fetch from 'components/Fetch'
import GoLogin from 'components/GoLogin'
import PopupKit from 'components/PopupKit'
import IframeLaunchGame from 'components/IframeLaunchGame'
import RouteRedirect from 'components/RouteRedirect'
import { WsProvider } from 'helpers/WsContext'
import { Toast } from 'antd-mobile'
import 'antd/dist/antd.css'
import { ConfigProvider } from 'antd'
import zhCN from 'antd/lib/locale/zh_CN'
import 'moment/locale/zh-cn'
import ReceiveRed from './components/ReceiveRed'
import WinningModal from 'apps/hash/mobile/pages/welfare/LuckyArrange5/WinningModal'
// import WebsocketState from 'components/WebsocketState'

Toast.config({ duration: 2, mask: false })

export default () => {
  return (
    <Location>
      {({ location }) => (
        <AuthProvider>
          <ThemeProvider theme={theme}>
            <ConfigProvider locale={zhCN}>
              <WsProvider>
                <RouteRedirect />
                <GoLogin />
                <PopupKit />
                <IframeLaunchGame />
                <Routers />
                {/* <Footer /> */}
                <Fetch />
                <ReceiveRed />
                <WinningModal />
                {/* <WebsocketState/> */}
              </WsProvider>
            </ConfigProvider>
          </ThemeProvider>
        </AuthProvider>
      )}
    </Location>
  )
}
