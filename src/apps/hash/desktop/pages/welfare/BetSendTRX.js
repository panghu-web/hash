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
    <StartFlex
      flexDirection="column"
      padding="10px"
      style={{ alignItems: 'flex-start' }}
    >
      <FillImg style={{ width: 'auto', height: 'auto' }} src={img} />
      <StartFlex height="28px">
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          {t('活动说明：')}
        </CommonSpan>
      </StartFlex>
      <StartFlex height="28px" borderBottom="1px solid rgba(242, 242, 242, 1)">
        <CommonSpan color="#333" fontSize="12px">
          {t('每笔投注秒反5TRX')}
        </CommonSpan>
      </StartFlex>
      <StartFlex height="28px" borderBottom="1px solid rgba(242, 242, 242, 1)">
        <CommonSpan color="#333" fontSize="12px">
          {t('投注币种不限，投注秒反')}
        </CommonSpan>
      </StartFlex>
      <StartFlex height="28px">
        <CommonSpan color="#333" fontSize="12px">
          {t('每天限前10次投注，次日0点重置')}
        </CommonSpan>
      </StartFlex>
      <BetAddress {...current} />
    </StartFlex>
  )
}
