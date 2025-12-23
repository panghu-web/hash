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
      <FillImg src={img} />
      <StartFlex height="28px">
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          {t('活动说明：')}
        </CommonSpan>
      </StartFlex>
      <StartFlex height="28px" borderBottom="1px solid rgba(242, 242, 242, 1)">
        <CommonSpan color="#333" fontSize="12px">
          {t('当日盈利')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          {t('1万U')}
        </CommonSpan>
        <CommonSpan color="#333" fontSize="12px">
          {t('奖励')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          88U
        </CommonSpan>
      </StartFlex>
      <StartFlex height="28px" borderBottom="1px solid rgba(242, 242, 242, 1)">
        <CommonSpan color="#333" fontSize="12px">
          {t('当日盈利')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          {t('5万U')}
        </CommonSpan>
        <CommonSpan color="#333" fontSize="12px">
          {t('奖励')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          288U
        </CommonSpan>
      </StartFlex>
      <StartFlex height="28px" borderBottom="1px solid rgba(242, 242, 242, 1)">
        <CommonSpan color="#333" fontSize="12px">
          {t('当日盈利')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          {t('10万U')}
        </CommonSpan>
        <CommonSpan color="#333" fontSize="12px">
          {t('奖励')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          888U
        </CommonSpan>
      </StartFlex>
      <StartFlex height="28px" borderBottom="1px solid rgba(242, 242, 242, 1)">
        <CommonSpan color="#333" fontSize="12px">
          {t('当日盈利')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          {t('50万U')}
        </CommonSpan>
        <CommonSpan color="#333" fontSize="12px">
          {t('奖励')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          2888U
        </CommonSpan>
      </StartFlex>
      <StartFlex height="28px" borderBottom="1px solid rgba(242, 242, 242, 1)">
        <CommonSpan color="#333" fontSize="12px">
          {t('当日盈利')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          {t('100万U')}
        </CommonSpan>
        <CommonSpan color="#333" fontSize="12px">
          {t('奖励')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          8888U
        </CommonSpan>
      </StartFlex>
      <StartFlex height="28px" borderBottom="1px solid rgba(242, 242, 242, 1)">
        <CommonSpan color="#333" fontSize="12px">
          {t('USDT投注不低于')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          1000U
        </CommonSpan>
      </StartFlex>
      <StartFlex height="28px">
        <CommonSpan color="#333" fontSize="12px">
          {t('TRX乘以')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          10
        </CommonSpan>
        <CommonSpan color="#333" fontSize="12px">
          {t('计算盈利奖励')}
        </CommonSpan>
      </StartFlex>
      <BetAddress {...current} />
    </StartFlex>
  )
}
