import React, { useCallback, useEffect } from 'react'
import styled from 'styled-components'
import { useDispatch, useSelector } from 'react-redux'
import { Toast } from 'antd-mobile'
import { useLocation } from '@reach/router'
import { useTranslation } from 'react-i18next'
import {
  fetchNewAgentInfo,
  // fetchAgentBet,
  // fetchAgentDivFee,
  fetchThirdDivFet
} from 'slices/agent'
import {
  CenterFlex,
  BetweenFlex,
  Flex,
  Text
} from 'components/El'
import { ListLoading } from 'components/Loading'
import { parse } from 'query-string'
import CurrencyIcon from 'components/CurrencyIcon'

const Layout = styled.div`
  box-sizing: border-box;
  position: relative;
  padding: 10px 10px 40px;
  /* margin-top: 25px; */
`
// const SubTab = ({ data = [], subTabIndex = '0' }) => {
//   const { t } = useTranslation()
//   return (
//     <CenterFlex
//       height="auto"
//       bg="white"
//       padding="5px 10px"
//       style={{ position: 'fixed', top: '84px', zIndex: 1, maxWidth: '500px' }}
//     >
//       <CenterFlex height="28px" borderRadius="6px" bg="#f2f7ff">
//         {data.map((s, i) => {
//           const active = Number(subTabIndex) === i
//           return (
//             <CenterFlex
//               fontSize="12px"
//               borderRadius="6px"
//               key={i}
//               color={active ? '#fff' : '#575e71'}
//               bg={active ? 'active' : 'transparent'}
//               active={active}
//               onClick={() => {
//                 navigate(
//                   `/user/promote?tabIndex=AgencyDividend&subTabIndex=${i}`
//                 )
//               }}
//             >
//               {t(s.label)}
//             </CenterFlex>
//           )
//         })}
//       </CenterFlex>
//     </CenterFlex>
//   )
// }

const Performance = ({ currency }) => {
  const { t } = useTranslation()
  const { agent_bet } = useSelector(state => state.agent)

  return (
    <div>
      <BetweenFlex
        height="auto"
        margin="10px 0"
        pl="6px"
        borderLeft="3px solid #4080FF"
      >
        <Text fontSize="14px" fontWeight="bold" color="#575e71">
          {t('线路业绩')}
        </Text>
      </BetweenFlex>
      <BetweenFlex
        bg="#fff"
        borderRadius="8px"
        height="60px"
        boxShadow="0 0 12px 0 #cfdff0"
      >
        <CenterFlex flexDirection="column">
          <Text fontSize="14px" fontWeight="bold" color="active">
            <CurrencyIcon type={0} width="12px" height="auto" mr="5px" />

            {agent_bet?.team_np_amount}
          </Text>
          <Text fontSize="12px" color="#6476a0" mt="5px">
            {t('今日团队亏损量')}
          </Text>
        </CenterFlex>
        <CenterFlex width="1px" bg="#e7ebf9" height="18px" />
        <CenterFlex flexDirection="column">
          <Text fontSize="14px" fontWeight="bold" color="active">
            <CurrencyIcon type={0} width="12px" height="auto" mr="5px" />

            {agent_bet?.total_np_amount}
          </Text>
          <Text fontSize="12px" color="#6476a0" mt="5px">
            {t('所有团队总亏损')}
          </Text>
        </CenterFlex>
        <CenterFlex width="1px" bg="#e7ebf9" height="18px" />
        <CenterFlex flexDirection="column">
          <Text fontSize="14px" fontWeight="bold" color="active">
            <CurrencyIcon type={0} width="12px" height="auto" mr="5px" />

            {agent_bet?.div_fee}
          </Text>
          <Text fontSize="12px" color="#6476a0" mt="5px">
            {t('平台可分红金额')}
          </Text>
        </CenterFlex>
      </BetweenFlex>
    </div>
  )
}
const Total = ({ currency }) => {
  const { t } = useTranslation()
  const { agent_div_fee } = useSelector(state => state.agent)
  return (
    <div>
      <BetweenFlex
        height="auto"
        margin="10px 0"
        pl="6px"
        borderLeft="3px solid #4080FF"
      >
        <Text fontSize="14px" fontWeight="bold" color="#575e71">
          {t('分红结算')}
        </Text>
      </BetweenFlex>
      <BetweenFlex
        bg="#fff"
        borderRadius="8px"
        height="60px"
        boxShadow="0 0 12px 0 #cfdff0"
      >
        <CenterFlex flexDirection="column">
          <Text fontSize="14px" fontWeight="bold" color="active">
            <CurrencyIcon type={0} width="12px" height="auto" mr="5px" />

            {agent_div_fee?.ys_div_fee}
          </Text>
          <Text fontSize="12px" color="#6476a0" mt="5px">
            {t('昨日分红')}
          </Text>
        </CenterFlex>
        <CenterFlex width="1px" bg="#e7ebf9" height="18px" />
        <CenterFlex flexDirection="column">
          <Text fontSize="14px" fontWeight="bold" color="active">
            <CurrencyIcon type={0} width="12px" height="auto" mr="5px" />

            {agent_div_fee?.div_fee}
          </Text>
          <Text fontSize="12px" color="#6476a0" mt="5px">
            {t('今日预估分红')}
          </Text>
        </CenterFlex>
        <CenterFlex width="1px" bg="#e7ebf9" height="18px" />
        <CenterFlex flexDirection="column">
          <Text fontSize="14px" fontWeight="bold" color="active">
            <CurrencyIcon type={0} width="12px" height="auto" mr="5px" />

            {agent_div_fee?.total_div_fee}
          </Text>
          <Text fontSize="12px" color="#6476a0" mt="5px">
            {t('历史总分红')}
          </Text>
        </CenterFlex>
      </BetweenFlex>
    </div>
  )
}

const DividendInstructions = () => {
  const { t } = useTranslation()
  return (
    <div>
      <BetweenFlex
        height="auto"
        margin="10px 0"
        pl="6px"
        borderLeft="3px solid #4080FF"
      >
        <Text fontSize="14px" fontWeight="bold" color="#575e71">
          {t('分红说明')}
        </Text>
      </BetweenFlex>
      <Flex
        bg="#fff"
        borderRadius="8px"
        height="auto"
        padding="10px"
        flexDirection="column"
        boxShadow="0 0 12px 0 #cfdff0"
      >
        <Text fontSize="10px" color="#6476a0" lineHeight="20px">
          1.平台将当日总投注量的一定比例分红给所有当日亏损的一级招商代理
        </Text>
        <Text fontSize="10px" color="#6476a0" lineHeight="20px">
          2.当日亏损的一级招商代理可获得：当日的团队亏损量与当日平台所有亏损
          的团队亏损量的百分比，分平台将当日总投注量的一定比例
          例如平台当日用总投注量1亿，1亿x0.3%=30w
        </Text>
        <Text fontSize="10px" color="#6476a0" lineHeight="20px">
          A招商代理团队当天亏损总亏损10万。 整个平台有亏损的团队总亏损100
          万。那么A招商代理团队占所有招商代理团队总亏损的1/10。 a招商代理团
          队可得销量分红30wX1/10=3w
        </Text>
      </Flex>
    </div>
  )
}

const LotteryDividends = ({ currency }) => (
  <Layout>
    <Total currency={currency} />
    <Performance currency={currency} />
    <DividendInstructions />
  </Layout>
)

const TotalOfMonth = ({ currency, third_div_fee }) => {
  const { t } = useTranslation()
  return (
    <div>
      <BetweenFlex
        height="auto"
        margin="10px 0"
        pl="6px"
        borderLeft="3px solid #4080FF"
      >
        <Text fontSize="14px" fontWeight="bold" color="#575e71">
          {t('分红结算')}
        </Text>
      </BetweenFlex>
      <BetweenFlex
        bg="#fff"
        borderRadius="8px"
        height="60px"
        boxShadow="0 0 12px 0 #cfdff0"
      >
        <CenterFlex flexDirection="column">
          <Text fontSize="14px" fontWeight="bold" color="active">
            <CurrencyIcon type={0} width="12px" height="auto" mr="5px" />

            {third_div_fee?.prev_div_fee}
          </Text>
          <Text fontSize="12px" color="#6476a0" mt="5px">
            {t('上月分红')}
          </Text>
        </CenterFlex>
        <CenterFlex width="1px" bg="#e7ebf9" height="18px" />
        <CenterFlex flexDirection="column">
          <Text fontSize="14px" fontWeight="bold" color="active">
            <CurrencyIcon type={0} width="12px" height="auto" mr="5px" />

            {third_div_fee?.team_loss}
          </Text>
          <Text fontSize="12px" color="#6476a0" mt="5px">
            {t('本月团队亏损量')}
          </Text>
        </CenterFlex>
        <CenterFlex width="1px" bg="#e7ebf9" height="18px" />
        <CenterFlex flexDirection="column">
          <Text fontSize="14px" fontWeight="bold" color="active">
            <CurrencyIcon type={0} width="12px" height="auto" mr="5px" />

            {third_div_fee?.expected_div_fee}
          </Text>
          <Text fontSize="12px" color="#6476a0" mt="5px">
            {t('今月预估分红')}
          </Text>
        </CenterFlex>
        <CenterFlex width="1px" bg="#e7ebf9" height="18px" />
        <CenterFlex flexDirection="column">
          <Text fontSize="14px" fontWeight="bold" color="active">
            <CurrencyIcon type={0} width="12px" height="auto" mr="5px" />

            {third_div_fee?.total_div_fee}
          </Text>
          <Text fontSize="12px" color="#6476a0" mt="5px">
            {t('历史总分红')}
          </Text>
        </CenterFlex>
      </BetweenFlex>
    </div>
  )
}
const DividendInstructionsOfMonth = () => {
  const { t } = useTranslation()

  return (
    <div>
      <BetweenFlex
        height="auto"
        margin="10px 0"
        pl="6px"
        borderLeft="3px solid #4080FF"
      >
        <Text fontSize="14px" fontWeight="bold" color="#575e71">
          {t('分红说明')}
        </Text>
      </BetweenFlex>
      <Flex
        bg="#fff"
        borderRadius="8px"
        height="auto"
        padding="10px"
        flexDirection="column"
        boxShadow="0 0 12px 0 #cfdff0"
      >
        <Text fontSize="10px" color="#6476a0" lineHeight="20px">
          当团队会员在真人及电子娱乐游戏中产生亏损时，招商代理可按下列标准
          获得当月分红：
        </Text>
        <Text fontSize="10px" color="#6476a0" lineHeight="20px">
          当月亏损额低于 20 万时，可获得当月亏损额 10% 的分红。
        </Text>
        <Text fontSize="10px" color="#6476a0" lineHeight="20px">
          当月亏损额达到 20 万（含）以上但不足 50 万，可获得当月亏损额
          15%的分红。
        </Text>
        <Text fontSize="10px" color="#6476a0" lineHeight="20px">
          当月亏损额达到 50 万（含）以上但不足 100 万，可获得当月亏损额
          20%的分红。
        </Text>
        <Text fontSize="10px" color="#6476a0" lineHeight="20px">
          当月亏损额达到 100 万（含）以上，可获得当月亏损额 25% 的分红。
        </Text>
        <Text fontSize="10px" color="#4080FF" lineHeight="20px">
          注：分红仅针对当月的亏损额独立计算，不与其他月份累计。
        </Text>
      </Flex>
    </div>
  )
}
const EntertainmentMonthlyDividends = ({ currency }) => {
  const { third_div_fee } = useSelector(state => state.agent)

  return (
    <Layout>
      <TotalOfMonth third_div_fee={third_div_fee} currency={currency} />
      <DividendInstructionsOfMonth currency={currency} />
    </Layout>
  )
}
const MAP = {
  LotteryDividends,
  EntertainmentMonthlyDividends
}
const MyCommission = () => {
  const location = useLocation()
  const { subTabIndex = '0' } = parse(location.search)

  const dispatch = useDispatch()
  const { loading } = useSelector(state => state.agent)
  const { currency } = useSelector(state => state.wallet)
  const getAgent = useCallback(() => {
    dispatch(fetchNewAgentInfo({ filters: {} })).catch(error => {
      error && Toast.fail(error.message, 1.5)
    })
    // dispatch(fetchAgentBet({ filters: {} })).catch(error => {
    //   error && Toast.fail(error.message, 1.5)
    // })
    // dispatch(fetchAgentDivFee({ filters: {} })).catch(error => {
    //   error && Toast.fail(error.message, 1.5)
    // })
    dispatch(fetchThirdDivFet()).catch(error => {
      error && Toast.fail(error.message, 1.5)
    })
  }, [dispatch])

  useEffect(() => {
    getAgent()
  }, [getAgent])

  const tabData = [
    // {
    //   label: '彩票分红',
    //   value: 'LotteryDividends'
    // },
    {
      label: '娱乐月分红',
      value: 'EntertainmentMonthlyDividends'
    }
  ]
  const Component = MAP[tabData[subTabIndex]?.value]

  return (
    <CenterFlex>
      {loading && <ListLoading />}
      {/* <SubTab data={tabData} subTabIndex={subTabIndex} /> */}
      <Component currency={currency} />
    </CenterFlex>
  )
}
export default MyCommission
