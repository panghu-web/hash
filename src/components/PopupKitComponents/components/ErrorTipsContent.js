import React from 'react'
// import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import withServer from 'hoc/withServer'
import { CenterFlex, BetweenFlex, Text } from 'components/El'

const Server = withServer(CenterFlex)

export default ({ hideClick, extra = {} }) => {
  const { t } = useTranslation()
  const { errorText = '' } = extra
  return (
    <CenterFlex flexDirection="column" padding="10px 10px 0 10px">
      <CenterFlex margin="10px 0">
        <Text fontSize="12px" color="#555" lineHeight="20px">
          {t(errorText)}
        </Text>
      </CenterFlex>
      <BetweenFlex height="auto">
        <CenterFlex
          flex="1"
          onClick={() => {
            hideClick && hideClick()
          }}
        >
          <Text
            style={{
              cursor: 'pointer'
            }}
            fontSize="14px"
            color="#aaa"
          >
            {t('关闭')}
          </Text>
        </CenterFlex>
        <Server style={{ flex: '1' }}>
          <Text fontSize="14px" color="active">
            {t('联系客服')}
          </Text>
        </Server>
      </BetweenFlex>
    </CenterFlex>
  )
}
