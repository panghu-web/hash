import React from 'react'
import { CenterFlex, Text } from 'components/El'
import useService from 'hooks/useService'
import { useTranslation } from 'react-i18next'

export default ({ height = '40px' }) => {
  const { handleOpenServiceModel } = useService()
  const { t } = useTranslation()
  return (
    <CenterFlex height={height}>
      {/* <Text fontSize="12px" color="#575e71">
        {t('如需帮助，请')}
      </Text> */}
      <Text
        fontSize="12px"
        color="active"
        style={{
          cursor: 'pointer'
        }}
        onClick={() => handleOpenServiceModel()}
      >
        {t('联系客服')}
      </Text>
    </CenterFlex>
  )
}
