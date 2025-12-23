import React from 'react'
import styled from 'styled-components'
import { CenterFlex, StartFlex, Text, Img } from 'components/El'
import { useTranslation } from 'react-i18next'

const Layout = styled.div`
  box-sizing: border-box;
  position: relative;
  padding: 10px;
`

const AgentIntroduce = () => {
  const { t } = useTranslation()
  return (
    <Layout>
      <StartFlex
        flexDirection="column"
        height="auto"
        bg="#fff"
        padding="15px"
        borderRadius="8px"
      >
        <CenterFlex height="40px">
          <Text fontWeight="bold" fontSize="24px" color="#575e71">
            {t('成为代理')}
          </Text>
          <Text fontWeight="bold" fontSize="24px" color="active">
            {t('享无限级收益')}
          </Text>
        </CenterFlex>
        <Img
          src={require('assets/agent/agent.png')}
          width="100%"
          height="auto"
          mt="15px"
        />
        <CenterFlex height="30px" mt="15px">
          <Text fontWeight="bold" fontSize="16px" color="active">
            {t('返佣计算方式')}
          </Text>
        </CenterFlex>
        <CenterFlex height="30px">
          <Text fontSize="14px" color="#575e71">
            {t('我的收益 = 团队业绩 * 返佣百分比')}
          </Text>
        </CenterFlex>
      </StartFlex>
    </Layout>
  )
}
export default AgentIntroduce
