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
            {t('当日亏损')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            {t('5000 USDT')}
          </CommonSpan>
          <CommonSpan color="#333" fontSize="12px">
            {t('或')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            {t('5万 TRX')}
          </CommonSpan>
          <CommonSpan color="#333" fontSize="12px">
            {t('赠送')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            {t('3%')}
          </CommonSpan>
          <CommonSpan color="#333" fontSize="12px">
            {t('救援金')}
          </CommonSpan>
        </StartFlex>

        <StartFlex
          height="28px"
          borderBottom="1px solid rgba(242, 242, 242, 1)"
        >
          <CommonSpan color="#333" fontSize="12px">
            {t('当日亏损')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            {t('1万 USDT')}
          </CommonSpan>
          <CommonSpan color="#333" fontSize="12px">
            {t('或')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            {t('10万 TRX')}
          </CommonSpan>
          <CommonSpan color="#333" fontSize="12px">
            {t('赠送')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            {t('4%')}
          </CommonSpan>
          <CommonSpan color="#333" fontSize="12px">
            {t('救援金')}
          </CommonSpan>
        </StartFlex>

        <StartFlex
          height="28px"
          borderBottom="1px solid rgba(242, 242, 242, 1)"
        >
          <CommonSpan color="#333" fontSize="12px">
            {t('当日亏损')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            {t('2万 USDT')}
          </CommonSpan>
          <CommonSpan color="#333" fontSize="12px">
            {t('或')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            {t('20万 TRX')}
          </CommonSpan>
          <CommonSpan color="#333" fontSize="12px">
            {t('赠送')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            {t('5%')}
          </CommonSpan>
          <CommonSpan color="#333" fontSize="12px">
            {t('救援金')}
          </CommonSpan>
        </StartFlex>

        <StartFlex
          height="28px"
          borderBottom="1px solid rgba(242, 242, 242, 1)"
        >
          <CommonSpan color="#333" fontSize="12px">
            {t('当日亏损')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            {t('5万 USDT')}
          </CommonSpan>
          <CommonSpan color="#333" fontSize="12px">
            {t('或')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            {t('50万 TRX')}
          </CommonSpan>
          <CommonSpan color="#333" fontSize="12px">
            {t('赠送')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            {t('6%')}
          </CommonSpan>
          <CommonSpan color="#333" fontSize="12px">
            {t('救援金')}
          </CommonSpan>
        </StartFlex>

        <StartFlex padding="5px 0">
          <CommonSpan color="#333" fontSize="12px" style={{ height: 'auto' }}>
            {t(
              '当日申领，次日0点结算派发，每日只能申领一次救援金，如当日未申领，次日无效'
            )}
          </CommonSpan>
        </StartFlex>

        <BetAddress {...current} />
      </div>
    </StartFlex>
  )
}
