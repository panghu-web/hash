import React, { useRef, useCallback, useEffect, useContext} from 'react'
import styled from 'styled-components'
import Header from '../../components/desktop/Header'
import Banner from './Banner'
import { CenterFlex } from 'components/El'
import Cate from './Cate'
import Rank from './Rank'
import Wallet from './Wallet'
import Footer from '../../components/Footer/index'
import Weiget from './Weiget'
import OpenScreen from '../../components/OpenScreen'
import { fetGameStatistics } from 'slices/web'
import { useDispatch } from 'react-redux'
import { Toast } from 'antd-mobile'
import useInterval from 'hooks/useInterval'
import { parse } from 'query-string'
import { useLocation } from '@reach/router'
import WsContext from 'helpers/WsContext'

const Layout = styled.div`
  width: 100%;
  min-width: 1300px;
  min-height: 100vh;
  box-sizing: border-box;
  background-color: #f6f9fe;
  padding-bottom: 60px;
  padding-top: 90px;
  position: relative;
`

export default () => {
  const refOpenScreen = useRef()
  const handleOpenOpenScreen = () => {
    if (refOpenScreen.current) {
      refOpenScreen.current.setVisible(true)
    }
  }
  const location = useLocation()
  const { cate_tab} = parse(location.search)
  const dispatch = useDispatch()
  const getGameStatisticsData = useCallback(() => {
    dispatch(fetGameStatistics()).catch(error => {
      error && Toast.fail(error.message, 1.5)
    })
  }, [dispatch])
  useInterval(getGameStatisticsData, 60 * 1000)
  const { leave } = useContext(WsContext)
  useEffect(()=>{
    if(['HotGames','HashGame'].includes(cate_tab) || !cate_tab){
     getGameStatisticsData()
    }
  }, [cate_tab,leave,getGameStatisticsData])
  return (
    <Layout>
      <Header />
      <Banner />
      <Weiget handleOpenOpenScreen={handleOpenOpenScreen} />
      <Cate />
      <CenterFlex
        width="1300px"
        height="auto"
        margin="0 auto"
        flexDirection="column"
      >
        {/* 排行榜 */}
        <Rank />
        {/* 官方推荐钱包 */}
        <Wallet />
      </CenterFlex>
      <Footer />
      {/*<Announcement />*/}
      <OpenScreen refOpenScreen={refOpenScreen} />
    </Layout>
  )
}
