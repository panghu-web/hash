/**
 * 存款成功率组件
 */
import React from 'react'
import styled from 'styled-components'
import { StartFlex } from '../Flex'

const Layout = styled(StartFlex)`
  width: 94%;
  height: 35px;
  margin: auto;
  padding: 10px 0;
`
const RateLayout = styled(StartFlex)`
  width: 70%;
`

const Font = styled.div`
  color: rgb(161, 161, 161);
  font-size: 12px;
`

const VeryHighLayout = styled.div`
  width: 38px;
  height: 20px;
  font-size: 10px;
  border-radius: 10px;
  color: #006600;
  line-height: 20px;
  text-align: center;
  background-color: rgba(102, 255, 0, 1);
`
const HighLayout = styled(VeryHighLayout)`
  background-color: rgba(102, 204, 51, 1);
`
const GeneralLayout = styled(VeryHighLayout)`
  color: #cc3300;
  background-color: rgba(255, 204, 0, 1);
`
const WaveLayout = styled(VeryHighLayout)`
  color: #990000;
  background-color: rgba(255, 51, 0, 1);
`
const Margin = () => <div style={{ marginRight: '12px' }} />

const VeryHigh = () => <VeryHighLayout>极高</VeryHighLayout>
const High = () => <HighLayout>高</HighLayout>
const General = () => <GeneralLayout>一般</GeneralLayout>
const Wave = () => <WaveLayout>波动</WaveLayout>

export const SuccessRateComponent = ({ rating }) => {
  const A = {
    1: VeryHigh,
    2: High,
    3: General,
    4: Wave
  }
  const Component = A[rating] || A['1']
  return <Component />
}

const DepositSuccessRate = () => (
  <Layout>
    <Font>当前成功率：</Font>
    <RateLayout>
      <VeryHigh />
      <Margin />
      <High />
      <Margin />
      <General />
      <Margin />
      <Wave />
    </RateLayout>
  </Layout>
)

export default DepositSuccessRate
