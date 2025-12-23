import React from 'react'
import styled from 'styled-components'
import Routers from './routers'
import { AuthConsumer } from 'helpers/AuthContext'
import { Flex } from '../../../../../components/El'
import HelpNavSide from './HelpNavSide'
import Header from '../../components/desktop/Header'

const Layout = styled.div``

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
      margin="0 auto 0"
      justifyContent="space-between"
      style={{ paddingTop: '100px' }}
    >
      <HelpNavSide />
      <Content>
        <Routers />
      </Content>
    </Flex>
  </Layout>
)

export default () => <AuthConsumer>{() => <Main />}</AuthConsumer>
