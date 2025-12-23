import React from 'react'
import styled from 'styled-components'
import { useLocation } from '@reach/router'
import { Header } from 'components/Header'
import { CenterFlex } from 'components/El'
import { GamingRecordDetailCom } from 'components/BetDetails'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 44px 10px 60px;
  overflow: hidden;
  background: rgba(243, 247, 255, 1);
`
export default () => {
  const location = useLocation()
  const { item, isTeam = false, modelType } = location?.state
  return (
    <Layout>
      <Header
        title={`${item?.game_name || item?.name}-注单详情`}
        right={<CenterFlex width="20px" />}
      />
      <GamingRecordDetailCom
        modelType={modelType}
        item={item}
        isTeam={isTeam}
      />
    </Layout>
  )
}
