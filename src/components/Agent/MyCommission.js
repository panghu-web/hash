import React, { useCallback, useEffect } from 'react'
import styled from 'styled-components'
import { useDispatch, useSelector } from 'react-redux'
import { Toast } from 'antd-mobile'
import { navigate } from '@reach/router'
import { useTranslation } from 'react-i18next'
import {
  fetchAgentInfo,
  // fetchAgentBet,
  fetchAgentCommission
} from 'slices/agent'
import { copyTextToClipboard } from 'utils'
import { CenterFlex, BetweenFlex, StartFlex, Text, Img } from 'components/El'
import { CURRENCY_UNIT, CURRENCY_C_FLOW_BALANCE } from 'enum'
import useCheckBinding from 'hooks/useCheckBinding'
import CurrencyIcon from 'components/CurrencyIcon'

const Layout = styled.div`
  box-sizing: border-box;
  position: relative;
  padding: 10px 10px 40px;
`
const Buttons = styled(CenterFlex)`
  width: 31%;
  height: 40px;
  border-radius: 8px;
  color: #fff;
  font-size: 14px;
  background-image: linear-gradient(to bottom, #f66 50%, #d43030);
`
const My = () => {
  const { t } = useTranslation()
  const { account_c } = useSelector(state => state.user)
  const { currency } = useSelector(state => state.wallet)
  const {
    handleCheckBindingDangerous,
    handleCheckBindingWpDangerous,
    handleCheckGoogleAuthenticator
  } = useCheckBinding()
  const commissionBalance =
    account_c?.[CURRENCY_C_FLOW_BALANCE[currency]] || '0.00'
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
            {t('可领佣金')}
          </Text>
          <CurrencyIcon type={currency} width="14px" />
          <Text color="#909fbb" fontSize="14px" ml="3px">
            {CURRENCY_UNIT[currency]}
          </Text>
        </StartFlex>
        <StartFlex
          width="auto"
          onClick={() => {
            navigate('/user/fund_details?tabIndex=withdrawal')
          }}
        >
          <Text color="active" fontSize="14px" mr="4px">
            {t('提现明细')}
          </Text>
          <Img
            src={require('assets/agent/arrow_right.png')}
            width="6px"
            height="auto"
          />
        </StartFlex>
      </BetweenFlex>
      <StartFlex height="46px">
        <Text color="#575e71" fontSize="30px">
          {commissionBalance}
        </Text>
      </StartFlex>
      <BetweenFlex height="auto" mt="5px">
        <CenterFlex
          width="31%"
          height="40px"
          bg="#24b3a2"
          color="white"
          fontSize="14px"
          borderRadius="8px"
          onClick={() => {
            handleCheckBindingWpDangerous(() => {
              navigate('/user/transfer')
            })
          }}
        >
          {t('转为游戏余额')}
        </CenterFlex>
        <CenterFlex
          width="31%"
          height="40px"
          bg="active"
          color="white"
          fontSize="14px"
          borderRadius="8px"
          onClick={() => {
            handleCheckBindingDangerous(() => {
              navigate('/user/withdraw?tab=c_flow')
            })
          }}
        >
          {t('提现至钱包')}
        </CenterFlex>
        <Buttons
          onClick={() => {
            handleCheckGoogleAuthenticator(() => {
              navigate(`/envelope?tabIndex=EnvelopeForm`)
            })
          }}
        >
          {t('红包中心')}
        </Buttons>
      </BetweenFlex>
    </StartFlex>
  )
}
const Commission = () => {
  const { t } = useTranslation()
  const { agent_info } = useSelector(state => state.agent)
  return (
    <StartFlex
      flexDirection="column"
      height="auto"
      bg="#fff"
      padding="5px 15px"
      boxShadow="0 0 12px 0 #cfdff0"
      borderRadius="8px"
      mt="10px"
    >
      <BetweenFlex height="40px" borderBottom="1px solid #e7ebf9">
        <Text color="#6476a0">{t('我的账户')}</Text>
        <Text color="active">{agent_info?.username}</Text>
      </BetweenFlex>
      <BetweenFlex height="40px" borderBottom="1px solid #e7ebf9">
        <Text color="#6476a0">{t('返佣比例')}</Text>
        {agent_info?.c_flow_rate && (
          <Text color="active">
            {(agent_info?.c_flow_rate * 100).toFixed(2)}%
          </Text>
        )}
      </BetweenFlex>
      <BetweenFlex height="40px" borderBottom="1px solid #e7ebf9">
        <Text color="#6476a0">{t('直属人数')}</Text>
        <Text color="#6476a0">{agent_info?.level_1_users}</Text>
      </BetweenFlex>
      <BetweenFlex height="40px" borderBottom="1px solid #e7ebf9">
        <Text color="#6476a0">{t('今日新增人数')}</Text>
        <Text color="#24b3a2">+{agent_info?.new_level_1_users}</Text>
      </BetweenFlex>
      <BetweenFlex height="40px" borderBottom="1px solid #e7ebf9">
        <Text color="#6476a0">{t('今日团队新增人数')}</Text>
        <Text color="#24b3a2">+{agent_info?.team_new_users}</Text>
      </BetweenFlex>
      <BetweenFlex height="40px" borderBottom="1px solid #e7ebf9">
        <Text color="#6476a0">{t('团队总人数')}</Text>
        <Text color="#6476a0">{agent_info?.team_total_users}</Text>
      </BetweenFlex>
      <BetweenFlex height="40px">
        <Text color="#6476a0">{t('会员ID')}</Text>
        <StartFlex width="auto">
          <Text color="#6476a0" mr="5px">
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
      </BetweenFlex>
    </StartFlex>
  )
}
const Performance = () => {
  const { t } = useTranslation()
  const { agent_bet } = useSelector(state => state.agent)
  return (
    <div>
      <BetweenFlex height="40px">
        <Text fontSize="14px" fontWeight="bold" color="#575e71">
          {t('代理业绩')}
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
            {agent_bet?.level_1_bets}
          </Text>
          <Text fontSize="12px" color="#6476a0" mt="5px">
            {t('今日直属会员业绩')}
          </Text>
        </CenterFlex>
        <CenterFlex width="1px" bg="#e7ebf9" height="18px" />
        <CenterFlex flexDirection="column">
          <Text fontSize="14px" fontWeight="bold" color="active">
            {agent_bet?.team_bets}
          </Text>
          <Text fontSize="12px" color="#6476a0" mt="5px">
            {t('今日团队业绩')}
          </Text>
        </CenterFlex>
        <CenterFlex width="1px" bg="#e7ebf9" height="18px" />
        <CenterFlex flexDirection="column">
          <Text fontSize="14px" fontWeight="bold" color="active">
            {agent_bet?.all_bets}
          </Text>
          <Text fontSize="12px" color="#6476a0" mt="5px">
            {t('今日总业绩')}
          </Text>
        </CenterFlex>
      </BetweenFlex>
    </div>
  )
}
const Total = () => {
  const { t } = useTranslation()
  const { agent_commission } = useSelector(state => state.agent)
  return (
    <div>
      <BetweenFlex height="40px">
        <Text fontSize="14px" fontWeight="bold" color="#575e71">
          {t('佣金结算')}
        </Text>
        <StartFlex
          width="auto"
          onClick={() => {
            navigate('/user/fund_details?tabIndex=commission')
          }}
        >
          <Text color="active" fontSize="12px" mr="4px">
            {t('佣金明细')}
          </Text>
          <Img
            src={require('assets/agent/arrow_right.png')}
            width="6px"
            height="auto"
          />
        </StartFlex>
      </BetweenFlex>
      <BetweenFlex
        bg="#fff"
        borderRadius="8px"
        height="60px"
        boxShadow="0 0 12px 0 #cfdff0"
      >
        <CenterFlex flexDirection="column">
          <Text fontSize="14px" fontWeight="bold" color="active">
            {agent_commission?.ys_total_fee}
          </Text>
          <Text fontSize="12px" color="#6476a0" mt="5px">
            {t('昨日佣金')}
          </Text>
        </CenterFlex>
        <CenterFlex width="1px" bg="#e7ebf9" height="18px" />
        <CenterFlex flexDirection="column">
          <Text fontSize="14px" fontWeight="bold" color="active">
            {agent_commission?.today_total_fee}
          </Text>
          <Text fontSize="12px" color="#6476a0" mt="5px">
            {t('今日预估佣金')}
          </Text>
        </CenterFlex>
        <CenterFlex width="1px" bg="#e7ebf9" height="18px" />
        <CenterFlex flexDirection="column">
          <Text fontSize="14px" fontWeight="bold" color="active">
            {agent_commission?.total_fee}
          </Text>
          <Text fontSize="12px" color="#6476a0" mt="5px">
            {t('历史总佣金')}
          </Text>
        </CenterFlex>
      </BetweenFlex>
    </div>
  )
}
const MyCommission = () => {
  const dispatch = useDispatch()
  const { currency } = useSelector(state => state.wallet)
  const getAgent = useCallback(() => {
    // dispatch(fetchAgentBet({ filters: { currency } })).catch(error => {
    //   error && Toast.fail(error.message, 1.5)
    // })
    dispatch(fetchAgentCommission({ filters: { currency } })).catch(error => {
      error && Toast.fail(error.message, 1.5)
    })
  }, [dispatch, currency])

  useEffect(() => {
    getAgent()
  }, [getAgent])

  useEffect(() => {
    dispatch(fetchAgentInfo()).catch(error => {
      error && Toast.fail(error.message, 1.5)
    })
  }, [dispatch])
  return (
    <Layout>
      <My />
      <Commission />
      <Performance />
      <Total />
    </Layout>
  )
}
export default MyCommission
