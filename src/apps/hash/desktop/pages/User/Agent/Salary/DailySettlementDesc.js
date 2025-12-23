import React, { useEffect } from 'react'
import styled from 'styled-components'
import { CenterFlex, StartFlex, Text } from 'components/El'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { Toast } from 'antd-mobile'
import { fetchAgentCommissionFeeConfs } from 'slices/agent'

const Layout = styled.div`
  box-sizing: border-box;
  position: relative;
  padding: 15px 10px;
`

export default () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(fetchAgentCommissionFeeConfs()).catch(error => {
      error && Toast.fail(error?.message, 1.5)
    })
  }, [dispatch])
  const { agent_commission_fee_confs } = useSelector(state => state.agent)

  return (
    <Layout>
      <StartFlex
        flexDirection="column"
        height="auto"
        bg="#fff"
        padding="15px 12px"
        boxShadow="0 0 12px 0 #cfdff0"
        borderRadius="8px"
      >
        <CenterFlex height="40px">
          <Text fontWeight="bold" fontSize="24px" color="active">
            {t('日结工资')}
          </Text>
        </CenterFlex>
        <StartFlex height="30px" mt="15px">
          <Text fontWeight="bold" fontSize="16px" color="active">
            {t('日工资待遇')}：
          </Text>
        </StartFlex>
        {agent_commission_fee_confs.map((item, index) => {
          return (
            <StartFlex
              key={index}
              height="20px"
              fontSize="14px"
              color="#575e71"
              lineHeight="20px"
            >
              销量大于{`${item?.amount / 10000}万`} 有效人数
              {`${item?.valid_users}人`} 日工资
              {`${(item?.rate * 100)?.toFixed(2)}%`}
            </StartFlex>
          )
        })}
        <StartFlex
          height="20px"
          fontSize="14px"
          color="#575e71"
          lineHeight="20px"
        >
          下级达标与上级相同比例，工资发给下级。
        </StartFlex>
        <StartFlex height="30px" mt="15px">
          <Text fontWeight="bold" fontSize="16px" color="active">
            {t('温馨提示')}：
          </Text>
        </StartFlex>
        {/* <StartFlex height="auto">
          <Text fontSize="14px" color="#575e71" lineHeight="20px">
            1.
            {t('日工资无需签订契约，所有层级账号均可使用')}；
          </Text>
        </StartFlex>
        <StartFlex height="auto">
          <Text fontSize="14px" color="#575e71" lineHeight="20px">
            2.
            {t(
              '日工资招商保底为0.2%，当下级达标与上级保持相同比例时，工资将会发放给下级。下级达标比例从招商获得的0.2%中扣除'
            )}
            。
          </Text>
        </StartFlex> */}
        <StartFlex height="auto">
          <Text fontSize="14px" color="#575e71" lineHeight="20px">
            {/* 3. */}
            {t('七天內有充值记录且当日彩票投注大于1000为有效人数')}。
          </Text>
        </StartFlex>
      </StartFlex>
    </Layout>
  )
}
