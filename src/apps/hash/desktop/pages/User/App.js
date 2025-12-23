import React from 'react'
import styled from 'styled-components'
import Routers from './routers'
import { AuthConsumer } from 'helpers/AuthContext'
import { Flex } from 'components/El'
import Header from '../../components/desktop/Header'
import NavSidebar from './NavSidebar'
import Footer from '../../components/Footer/index'

const Layout = styled.div`
  position: absolute;
  width: 100%;
  min-height: 100vh;
  box-sizing: border-box;
  background-color: #f6f9fe;
  margin: 0 auto;
  top: 0;
  left: 0;
  padding-top: 100px;
`

const Content = styled.div`
  width: 960px;
  position: relative;
  background-color: #fff;
  box-sizing: border-box;
  box-shadow: 0 0 12px 0 #cfdff0;
  border-radius: 10px;
`

const Main = () => (
  <Layout>
    <Header />
    <Flex
      height="auto"
      width="1200px"
      paddingBottom="60px"
      margin="0 auto"
      justifyContent="space-between"
    >
      <NavSidebar />
      <Content>
        <Routers />
      </Content>
    </Flex>
    <Footer />
  </Layout>
)

const App = () => {
  return <AuthConsumer>{({ isAuthenticated }) => <Main />}</AuthConsumer>
}
export default App
