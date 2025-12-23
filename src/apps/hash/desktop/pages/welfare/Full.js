import React from 'react'
import { useTranslation } from 'react-i18next'
import { StartFlex } from '../../components/Flex'
import { CommonSpan } from '../../components/Text'
import FillImg from '../../components/Img'
import { BetAddress } from './index'
import { formatTime } from 'utils'

export default ({ current }) => {
  const { img, end_at } = current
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
            {t('每日游戏达到')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            10{t('笔')}
          </CommonSpan>
        </StartFlex>
        <StartFlex
          height="28px"
          borderBottom="1px solid rgba(242, 242, 242, 1)"
        >
          <CommonSpan color="#333" fontSize="12px">
            {t('第一天签到即送')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            10USDT
          </CommonSpan>
          <CommonSpan color="#333" fontSize="12px">
            &nbsp;{t('或')}&nbsp;
          </CommonSpan>
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            100TRX
          </CommonSpan>
        </StartFlex>
        <StartFlex
          height="28px"
          borderBottom="1px solid rgba(242, 242, 242, 1)"
        >
          <CommonSpan color="#333" fontSize="12px">
            {t('满勤签到三日送')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            30USDT
          </CommonSpan>
          <CommonSpan color="#333" fontSize="12px">
            &nbsp;{t('或')}&nbsp;
          </CommonSpan>
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            300TRX
          </CommonSpan>
        </StartFlex>
        <StartFlex
          height="28px"
          borderBottom="1px solid rgba(242, 242, 242, 1)"
        >
          <CommonSpan color="#333" fontSize="12px">
            {t('满勤签到五日送')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            50USDT
          </CommonSpan>
          <CommonSpan color="#333" fontSize="12px">
            &nbsp;{t('或')}&nbsp;
          </CommonSpan>
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            500TRX
          </CommonSpan>
        </StartFlex>
        <StartFlex
          height="28px"
          borderBottom="1px solid rgba(242, 242, 242, 1)"
        >
          <CommonSpan color="#333" fontSize="12px">
            {t('满勤签到七日送')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            70USDT
          </CommonSpan>
          <CommonSpan color="#333" fontSize="12px">
            &nbsp;{t('或')}&nbsp;
          </CommonSpan>
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            700TRX
          </CommonSpan>
        </StartFlex>
        <StartFlex
          height="28px"
          borderBottom="1px solid rgba(242, 242, 242, 1)"
        >
          <CommonSpan color="#333" fontSize="12px">
            {t('注：')}
            {t('活动当天一个地址只能参加一次')}
          </CommonSpan>
        </StartFlex>
        <StartFlex
          height="28px"
          borderBottom="1px solid rgba(242, 242, 242, 1)"
        >
          <CommonSpan color="#333" fontSize="12px">
            {t('当天累计有效投注不低于')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            {t('100U')}
          </CommonSpan>
          <CommonSpan color="#333" fontSize="12px">
            {t('或')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            {t('1000TRX')}
          </CommonSpan>
          <CommonSpan color="#333" fontSize="12px">
            {t('的投注')}
          </CommonSpan>
        </StartFlex>
        <StartFlex height="28px">
          <CommonSpan color="#333" fontSize="12px">
            {t('活动截止日期：')}
            {formatTime(end_at, 'YYYY年MM月DD日')}
          </CommonSpan>
        </StartFlex>
        <BetAddress {...current} />
      </div>
    </StartFlex>
  )
}
