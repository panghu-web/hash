import React, { useEffect, useMemo } from 'react'
import styled from 'styled-components'
import { Toast } from 'antd-mobile'
import { AuthConsumer } from 'helpers/AuthContext'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { useLocation } from '@reach/router'
import { parse } from 'query-string'
import Investment from './Investment'
import Commission from './Commission'
import PageTab from './components/PageTab'
import Links from './Links'
import LotteryShare from './Salary/LotteryShare'
import OpenAccount from './OpenAccount'
import Realtime from './Salary/Realtime'
import MyTeam from './MyTeam'
import AgencyDividend from './AgencyDividend'
import DailySettlement from './Salary/DailySettlement'
import {
  fetchAgentCommissionFeeConfs,
  fetchHashAgentCommissionFeeConfs,
  fetchRealtimeRate
} from 'slices/agent'
import UserHeader from '../../../components/desktop/UserHeader'
import UserPageLayout from '../../../components/desktop/UserPageLayout'
import useStartBehavior from 'hooks/useStartBehavior'

const MAP = {
  Investment,
  LotteryShare,
  Links,
  OpenAccount,
  Realtime,
  DailySettlement,
  Commission,
  MyTeam,
  AgencyDividend
}
const Layout = styled.div`
  position: relative;
  box-sizing: border-box;
  /* overflow: hidden; */
  border-radius: 8px;
`

const Agent = () => {
  const { t } = useTranslation()
  const location = useLocation()
  const { real_rate, rate } = useSelector(state => state.agent)
  const { is_merchant } = useSelector(state => state.user)
  const {
    tabIndex = real_rate ? 'MyTeam' : is_merchant ? 'MyTeam' : 'Realtime'
  } = parse(location.search)

  const tabData = useMemo(
    () => [
      {
        label: '我的团队',
        value: 'MyTeam',
        showTab: true,
        paddingTop: '84px'
      },
      ...(is_merchant
        ? [
            {
              label: '代理分红',
              value: 'AgencyDividend',
              showTab: true,
              paddingTop: '84px'
            }
          ]
        : []),
      ...(rate?.lott_real_rate >= 0.02
        ? [
            {
              label: '彩票占成',
              value: 'LotteryShare',
              showTab: true,
              paddingTop: '122px'
            }
          ]
        : []),

      {
        label: '链接管理',
        value: 'Links',
        showTab: true,
        paddingTop: '84px'
      },
      {
        label: '开户中心',
        value: 'OpenAccount',
        showTab: true,
        paddingTop: '84px'
      }
    ],
    [is_merchant, rate.lott_real_rate]
  )

  const item = tabData?.find(s => s.value === tabIndex) || tabData[0]

  const { value, showTab = false, title = '我的团队' } = item

  const Component = MAP[value]

  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(fetchAgentCommissionFeeConfs()).catch(error => {
      error && Toast.fail(error?.message, 1.5)
    })
    dispatch(fetchHashAgentCommissionFeeConfs()).catch(error => {
      error && Toast.fail(error?.message, 1.5)
    })
    dispatch(fetchRealtimeRate()).catch(error => {
      error && Toast.fail(error?.message, 1.5)
    })
  }, [dispatch])

  return (
    <UserPageLayout style={{}}>
      <UserHeader
        title={t(title)}
        style={{ borderBottom: '1px solid #e7ebf9' }}
      />
      <Layout>
        {showTab && (
          <PageTab data={tabData.filter(s => s.showTab)} tabIndex={tabIndex} />
        )}
        <Component />
      </Layout>
    </UserPageLayout>
  )
}

const Unauthorized = () => {
  const { startLogin } = useStartBehavior()
  startLogin()
  return null
}


export default () => (
  <AuthConsumer>
    {({ isAuthenticated }) => (isAuthenticated ? <Agent /> : <Unauthorized />)}
  </AuthConsumer>
)
