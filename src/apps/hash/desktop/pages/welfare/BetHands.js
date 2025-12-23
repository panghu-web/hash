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
          {t('当天投注')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          30{t('把')}
        </CommonSpan>
        <CommonSpan color="#333" fontSize="12px">
          {t('奖励')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          88U
        </CommonSpan>
        <CommonSpan color="#333" fontSize="12px">
          {t('或')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          888TRX
        </CommonSpan>
      </StartFlex>
      <StartFlex height="28px" borderBottom="1px solid rgba(242, 242, 242, 1)">
        <CommonSpan color="#333" fontSize="12px">
          {t('当天投注')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          50{t('把')}
        </CommonSpan>
        <CommonSpan color="#333" fontSize="12px">
          {t('奖励')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          288U
        </CommonSpan>
        <CommonSpan color="#333" fontSize="12px">
          {t('或')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          2888TRX
        </CommonSpan>
      </StartFlex>
      <StartFlex height="28px" borderBottom="1px solid rgba(242, 242, 242, 1)">
        <CommonSpan color="#333" fontSize="12px">
          {t('当天投注')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          100{t('把')}
        </CommonSpan>
        <CommonSpan color="#333" fontSize="12px">
          {t('奖励')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          588U
        </CommonSpan>
        <CommonSpan color="#333" fontSize="12px">
          {t('或')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          5888TRX
        </CommonSpan>
      </StartFlex>
      <StartFlex height="28px" borderBottom="1px solid rgba(242, 242, 242, 1)">
        <CommonSpan color="#333" fontSize="12px">
          {t('当天投注')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          200{t('把')}
        </CommonSpan>
        <CommonSpan color="#333" fontSize="12px">
          {t('奖励')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          888U
        </CommonSpan>
        <CommonSpan color="#333" fontSize="12px">
          {t('或')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          8888TRX
        </CommonSpan>
      </StartFlex>
      <StartFlex height="28px">
        <CommonSpan color="#333" fontSize="12px">
          {t('投注平均最低')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          1000U
        </CommonSpan>
        <CommonSpan color="#333" fontSize="12px">
          {t('、最低')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          10000T
        </CommonSpan>
      </StartFlex>
      <BetAddress {...current} />
    </StartFlex>
  )
}
