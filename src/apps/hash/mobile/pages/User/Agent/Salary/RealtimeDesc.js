import React from 'react'
import styled from 'styled-components'
import { CenterFlex, StartFlex, Text, Img } from 'components/El'
import { useTranslation } from 'react-i18next'

const Layout = styled.div`
  box-sizing: border-box;
  position: relative;
  padding: 15px 10px;
`

export default () => {
  const { t } = useTranslation()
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
            {t('实时工资')}
          </Text>
        </CenterFlex>
        <Img
          src={require('assets/agent/real-time-desc.png')}
          width="100%"
          height="auto"
          mt="15px"
        />
        <CenterFlex height="30px" mt="15px">
          <Text fontWeight="bold" fontSize="16px" color="active">
            {t('说明')}
          </Text>
        </CenterFlex>
        <StartFlex height="auto">
          <Text fontSize="14px" color="#575e71" lineHeight="20px">
            1.
            {t(
              '成为一级招商代理获得整个团队的1.5%，分为1.3%的可契约给下级的工资比例以及0.2%的保底工资比例'
            )}
            ；
          </Text>
        </StartFlex>
        <StartFlex height="auto">
          <Text fontSize="14px" color="#575e71" lineHeight="20px">
            2.
            {t(
              '一级招商代理可以给直属契约实时工0-1.2%，直属也可以给他的直属下级契约0-1.2%'
            )}
            。
          </Text>
        </StartFlex>
      </StartFlex>
    </Layout>
  )
}
