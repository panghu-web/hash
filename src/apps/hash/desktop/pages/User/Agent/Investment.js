import React, { useCallback, useEffect } from 'react'
import styled from 'styled-components'
import { useDispatch, useSelector } from 'react-redux'
import { Toast } from 'antd-mobile'
import { useTranslation } from 'react-i18next'
import {
  fetchNewAgentInfo
  // fetchAgentBet,
  // fetchAgentDivFee
} from 'slices/agent'
import { copyTextToClipboard } from 'utils'
import {
  CenterFlex,
  BetweenFlex,
  StartFlex,
  Flex,
  Text,
  Img,
  ColumnFlex,
  ColumnCenterFlex
} from 'components/El'
import { CURRENCY_UNIT } from 'enum'
import CurrencyIcon from 'components/CurrencyIcon'
import { ListLoading } from 'components/Loading'
import Grid from 'components/Grid'

const Layout = styled.div`
  box-sizing: border-box;
  position: relative;
  padding: 10px 10px 40px;
`
const currency = 0
const IMAGES = {
  USDT: require('assets/currency/USDT.png'),
  TRX: require('assets/currency/TRX.png'),
  CNY: require('assets/currency/CNY.png')
}
const My = () => {
  const { t } = useTranslation()
  const { agent_info } = useSelector(state => state.agent)
  // const { currency } = useSelector(state => state.wallet)
  const { yesterday_div_fee } = agent_info
  return (
    <StartFlex
      flexDirection="column"
      height="auto"
      bg="#fff"
      padding="10px 15px"
      boxShadow="0 0 12px 0 #cfdff0"
      borderRadius="8px"
      mt="10px"
    >
      <BetweenFlex height="auto">
        <StartFlex width="auto">
          <Text color="#909fbb" fontSize="14px" mr="3px">
            {t('昨日分红')}
          </Text>
          <CurrencyIcon type={currency} width="14px" />
          <Text color="#909fbb" fontSize="14px" ml="3px">
            {CURRENCY_UNIT[currency]}
          </Text>
          <Text ml="15px" color="#909fbb" fontSize="14px" mr="3px">
            ({t('平台分红比例')}:
            <Text color="#4080ff">
              {' '}
              {agent_info?.rate && (
                <Text color="active">
                  {(agent_info?.rate * 100).toFixed(2)}%
                </Text>
              )}
            </Text>
            )
          </Text>
        </StartFlex>
        
      </BetweenFlex>
      <StartFlex height="46px">
        <Text color="#575e71" fontSize="30px">
          {yesterday_div_fee}
        </Text>
      </StartFlex>
    </StartFlex>
  )
}
// 基础信息
const Commission = () => {
  const { t } = useTranslation()
  const { agent_info } = useSelector(state => state.agent)
  return (
    <>
      <BetweenFlex
        height="auto"
        margin="10px 0"
        pl="6px"
        borderLeft="3px solid #4080FF"
      >
        <Text fontSize="14px" fontWeight="bold" color="#575e71">
          {t('基础信息')}
        </Text>
      </BetweenFlex>
      <Grid
        style={{
          gridTemplateColumns: 'repeat(3, 1fr)',
          gridTemplateRows: 'repeat(2, 1fr)',
          borderRadius: '8px',
          backgroundColor: '#e7ebf9',
          height: 'auto',
          gap: '1px'
        }}
      >
        <ColumnCenterFlex height="auto" bg="#f6f9fe" borderRadius="8px 0 0 0 ">
          <Text color="#6476a0">{t('我的账户')}</Text>
          <Text color="active">{agent_info?.username}</Text>
        </ColumnCenterFlex>
        <ColumnCenterFlex height="auto" bg="#f6f9fe" padding="25px 15px">
          <Text color="#6476a0">{t('会员')}ID</Text>
          <StartFlex width="auto">
            <Text fontWeight="bold" color="#6476a0" mr="5px">
              {agent_info?.user_id}
            </Text>
            <Img
              src={require('assets/agent/copy.png')}
              width="12px"
              height="auto"
              onClick={() => {
                copyTextToClipboard(agent_info?.user_id)
                Toast.success('复制成功', 1.5)
              }}
            />
          </StartFlex>
        </ColumnCenterFlex>
        <ColumnCenterFlex height="auto" bg="#f6f9fe" borderRadius="0 8px 0 0 ">
          <Text color="#6476a0">{t('直属人数')}</Text>
          <Text color="#6476a0" fontWeight="bold">
            {agent_info?.level_1_users}
          </Text>
        </ColumnCenterFlex>
        <ColumnCenterFlex height="auto" bg="#f6f9fe" borderRadius="0 0 0 8px ">
          <Text color="#6476a0">{t('今日新增人数')}</Text>
          <Text color="#6476a0" fontWeight="bold">
            {agent_info?.new_level_1_users}
          </Text>
        </ColumnCenterFlex>
        <ColumnCenterFlex height="auto" bg="#f6f9fe">
          <Text color="#6476a0">{t('今日团队新增人数')}</Text>
          <Text color="#6476a0" fontWeight="bold">
            {agent_info?.team_new_users}
          </Text>
        </ColumnCenterFlex>
        <ColumnCenterFlex height="auto" bg="#f6f9fe" borderRadius="0 0 8px 0 ">
          <Text color="#6476a0">{t('团队总人数')}</Text>
          <Text color="#6476a0" fontWeight="bold">
            {agent_info?.team_total_users}
          </Text>
        </ColumnCenterFlex>
      </Grid>
    </>
  )
}

// 线路业绩
const Performance = () => {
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
      <Grid
        style={{
          gridTemplateColumns: 'repeat(3, 1fr)',
          borderRadius: '8px',
          backgroundColor: '#e7ebf9',
          height: 'auto',
          gap: '1px'
        }}
      >
        <ColumnFlex height="auto" bg="#f6f9fe" borderRadius="8px 0 0 8px ">
          <Text fontSize="12px" color="#6476a0" mt="5px">
            {t('今日团队亏损量')}
          </Text>
          <ColumnFlex height="auto">
            <CenterFlex>
              <Text fontSize="14px" color="active">
                {agent_bet?.team_np_amount}
              </Text>
              <Img
                marginLeft="5px"
                width="auto"
                height="14px"
                src={IMAGES.USDT}
              />
            </CenterFlex>
          </ColumnFlex>
        </ColumnFlex>

        <ColumnCenterFlex height="auto" bg="#f6f9fe">
          <Text fontSize="12px" color="#6476a0" mt="5px">
            {t('所有团队总亏损')}
          </Text>
          <CenterFlex height="auto">
            <Text fontSize="14px" color="active">
              {agent_bet?.total_np_amount}
            </Text>
            <Img
              marginLeft="5px"
              width="auto"
              height="14px"
              src={IMAGES.USDT}
            />
          </CenterFlex>
        </ColumnCenterFlex>
        <ColumnCenterFlex
          height="auto"
          bg="#f6f9fe"
          borderRadius="0 8px 8px 0 "
        >
          <Text fontSize="12px" color="#6476a0" mt="5px">
            {t('平台可分红金额')}
          </Text>
          <CenterFlex height="auto">
            <Text fontSize="14px" color="active">
              {agent_bet?.div_fee}
            </Text>
            <Img
              marginLeft="5px"
              width="auto"
              height="14px"
              src={IMAGES.USDT}
            />
          </CenterFlex>
        </ColumnCenterFlex>
      </Grid>
    </div>
  )
}
const Total = () => {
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

      <Grid
        style={{
          gridTemplateColumns: 'repeat(3, 1fr)',
          borderRadius: '8px',
          backgroundColor: '#e7ebf9',
          height: 'auto',
          gap: '1px'
        }}
      >
        <ColumnCenterFlex
          height="auto"
          bg="#f6f9fe"
          padding="15px 0"
          borderRadius="8px 0 0 8px "
        >
          <Text fontSize="12px" color="#6476a0" mt="5px">
            {t('昨日分红')}
          </Text>
          <CenterFlex height="auto">
            <Text fontSize="14px" color="active">
              {agent_div_fee?.ys_div_fee}
            </Text>
            <Img
              marginLeft="5px"
              width="auto"
              height="14px"
              src={IMAGES.USDT}
            />
          </CenterFlex>
        </ColumnCenterFlex>
        <ColumnCenterFlex height="auto" bg="#f6f9fe">
          <Text fontSize="12px" color="#6476a0" mt="5px">
            {t('今日预估分红')}
          </Text>
          <CenterFlex height="auto">
            <Text fontSize="14px" color="active">
              {agent_div_fee?.div_fee}
            </Text>
            <Img
              marginLeft="5px"
              width="auto"
              height="14px"
              src={IMAGES.USDT}
            />
          </CenterFlex>
        </ColumnCenterFlex>
        <ColumnCenterFlex
          height="auto"
          bg="#f6f9fe"
          borderRadius="0 8px 8px 0 "
        >
          <Text fontSize="12px" color="#6476a0" mt="5px">
            {t('历史总分红')}
          </Text>
          <CenterFlex height="auto">
            <Text fontSize="14px" color="active">
              {agent_div_fee?.total_div_fee}
            </Text>
            <Img
              marginLeft="5px"
              width="auto"
              height="14px"
              src={IMAGES.USDT}
            />
          </CenterFlex>
        </ColumnCenterFlex>
      </Grid>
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
        bg="#f6f9fe"
        borderRadius="8px"
        height="auto"
        padding="10px"
        flexDirection="column"
      >
        <Text fontSize="12px" color="#6476a0" lineHeight="20px">
          1.平台将当日总投注量的一定比例分红给所有当日亏损的一级招商代理
        </Text>
        <Text fontSize="12px" color="#6476a0" lineHeight="20px">
          2.当日亏损的一级招商代理可获得：当日的团队亏损量与当日平台所有亏损
          的团队亏损量的百分比，分平台将当日总投注量的一定比例
          例如平台当日用总投注量1亿，1亿x0.3%=30w
        </Text>
        <Text fontSize="12px" color="#6476a0" lineHeight="20px">
          A招商代理团队当天亏损总亏损10万。 整个平台有亏损的团队总亏损100
          万。那么A招商代理团队占所有招商代理团队总亏损的1/10。 a招商代理团
          队可得销量分红30wX1/10=3w
        </Text>
      </Flex>
    </div>
  )
}
const MyCommission = () => {
  const dispatch = useDispatch()
  const { loading } = useSelector(state => state.agent)
  // const { currency } = useSelector(state => state.wallet)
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
  }, [dispatch])

  useEffect(() => {
    getAgent()
  }, [getAgent])

  return (
    <Layout>
      {loading && <ListLoading />}
      <My />
      <Commission />
      <Performance />
      <Total />
      <DividendInstructions />
    </Layout>
  )
}
export default MyCommission
