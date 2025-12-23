import React from 'react'
import styled from 'styled-components'
import Routers from './routers'
import { AuthConsumer } from 'helpers/AuthContext'
const Layout = styled.div`
  display: flex;
`
const Main = () => (
  <Layout>
    <Routers />
  </Layout>
)

const App = () => {
  return <AuthConsumer>{() => <Main />}</AuthConsumer>
}
export default App
