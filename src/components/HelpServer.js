import React from 'react'
import useService from 'hooks/useService'
import { useTranslation } from 'react-i18next'
import { CenterFlex, Text } from 'components/El'

export default props => {
  const { handleOpenServiceModel } = useService()
  const { t } = useTranslation()
  return (
    <CenterFlex height="30px" {...props}>
      <CenterFlex
        width="auto"
        height="20px"
        style={{ cursor: 'pointer' }}
        onClick={handleOpenServiceModel}
      >
        <Text fontSize="12px" color="active">
          {t('联系客服')}
        </Text>
      </CenterFlex>
    </CenterFlex>
  )
}
