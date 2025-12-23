import React from 'react'
import { useTranslation } from 'react-i18next'
import { CenterFlex, Text, Img } from 'components/El'

export default ({ height = '300px', text = '暂无数据', extra = null }) => {
  const { t } = useTranslation()
  return (
    <CenterFlex flexDirection="column" height={height}>
      <Img
        src={require('assets/agent/noData.png')}
        width="70px"
        height="auto"
      />
      <Text color="#aab7cf" fontSize="12px" mt="10px">
        {t(text)}
      </Text>
      {extra}
    </CenterFlex>
  )
}
