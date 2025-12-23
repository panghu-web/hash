import React from 'react'
import { useTranslation } from 'react-i18next'
import { StartFlex } from '../../components/Flex'
import { CommonSpan } from '../../components/Text'
import FillImg from '../../components/Img'
import { BetAddress } from './index'

export default ({ current }) => {
  const { img } = current
  const { t } = useTranslation()
  return (
    <StartFlex flexDirection="column" style={{ alignItems: 'flex-start' }}>
      <FillImg style={{ width: 'auto', height: 'auto' }} src={img} />
      <div style={{ padding: '20px', width: '100%' }}>
        <StartFlex height="28px">
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            {t('活动说明：')}
          </CommonSpan>
        </StartFlex>
        <StartFlex
          height="28px"
          borderBottom="1px solid rgba(242, 242, 242, 1)"
        >
          <CommonSpan color="#333" fontSize="12px">
            {t('负')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            {t('10000U/100000TRX')}
          </CommonSpan>
          <CommonSpan color="#333" fontSize="12px">
            {t('以上反')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            1%
          </CommonSpan>
        </StartFlex>
        <StartFlex
          height="28px"
          borderBottom="1px solid rgba(242, 242, 242, 1)"
        >
          <CommonSpan color="#333" fontSize="12px">
            {t('负')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            {t('25000U/250000TRX')}
          </CommonSpan>
          <CommonSpan color="#333" fontSize="12px">
            {t('以上反')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            2%
          </CommonSpan>
        </StartFlex>
        <StartFlex
          height="28px"
          borderBottom="1px solid rgba(242, 242, 242, 1)"
        >
          <CommonSpan color="#333" fontSize="12px">
            {t('负')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            {t('50000U/500000TRX')}
          </CommonSpan>
          <CommonSpan color="#333" fontSize="12px">
            {t('以上反')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            3%
          </CommonSpan>
        </StartFlex>
        <BetAddress {...current} />
      </div>
    </StartFlex>
  )
}
