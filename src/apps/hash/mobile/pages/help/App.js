import React from 'react'
import styled from 'styled-components'
import Routers from './routers'
import { AuthConsumer } from 'helpers/AuthContext'

const Layout = styled.div``

const Main = () => (
  <Layout>
    <Routers />
  </Layout>
)

export default () => <AuthConsumer>{() => <Main />}</AuthConsumer>
