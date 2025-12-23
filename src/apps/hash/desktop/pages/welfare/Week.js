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
          {t('投注')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          {t('10万USDT')}
        </CommonSpan>
        <CommonSpan color="#333" fontSize="12px">
          {t('奖励')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          188.88 USDT
        </CommonSpan>
      </StartFlex>
      <StartFlex height="28px" borderBottom="1px solid rgba(242, 242, 242, 1)">
        <CommonSpan color="#333" fontSize="12px">
          {t('投注')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          {t('30万USDT')}
        </CommonSpan>
        <CommonSpan color="#333" fontSize="12px">
          {t('奖励')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          388.88 USDT
        </CommonSpan>
      </StartFlex>
      <StartFlex height="28px" borderBottom="1px solid rgba(242, 242, 242, 1)">
        <CommonSpan color="#333" fontSize="12px">
          {t('投注')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          {t('50万USDT')}
        </CommonSpan>
        <CommonSpan color="#333" fontSize="12px">
          {t('奖励')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          588.88 USDT
        </CommonSpan>
      </StartFlex>
      <StartFlex height="28px" borderBottom="1px solid rgba(242, 242, 242, 1)">
        <CommonSpan color="#333" fontSize="12px">
          {t('投注')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          {t('100万USDT')}
        </CommonSpan>
        <CommonSpan color="#333" fontSize="12px">
          {t('奖励')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          888.88 USDT
        </CommonSpan>
      </StartFlex>
      <StartFlex height="28px" borderBottom="1px solid rgba(242, 242, 242, 1)">
        <CommonSpan color="#333" fontSize="12px">
          {t('TRX投注奖励乘以')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          10{t('倍')}
        </CommonSpan>
        <CommonSpan color="#333" fontSize="12px">
          {t('同上兑现')}
        </CommonSpan>
      </StartFlex>
      <BetAddress {...current} />
    </StartFlex>
  )
}
