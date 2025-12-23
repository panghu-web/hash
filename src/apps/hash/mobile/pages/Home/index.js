import React, { useCallback, useEffect, useContext } from 'react'
import styled from 'styled-components'
import Banner from './components/Banner'
import Reserve from './components/Reserve'
import Wallet from './components/Wallet'
import { StartFlex } from 'components/El'
import Header from './components/Header'
import Weight from './components/Weight'
import Cate from './Cate'
import Rank from './/Rank'
import { AddToolsMemoized } from 'components/AddTools'
import { fetGameStatistics } from 'slices/web'
import { useDispatch } from 'react-redux'
import { Toast } from 'antd-mobile'
import useInterval from 'hooks/useInterval'
import { parse } from 'query-string'
import { useLocation } from '@reach/router'
import WsContext from 'helpers/WsContext'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 0 0 100px;
  background-color: #f6f9fe;
`
const Home = () => {
  const dispatch = useDispatch()
  const location = useLocation()
  const { cate_tab} = parse(location.search)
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
      <Reserve />
      <Cate />
      <StartFlex height="auto" flexDirection="column" padding="0 10px">
        <Rank />
        <Wallet />
      </StartFlex>
      <Weight />
      <AddToolsMemoized />
    </Layout>
  )
}
export default Home
