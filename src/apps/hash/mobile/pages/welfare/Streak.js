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
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          8{t('把')}
        </CommonSpan>
        <CommonSpan color="#333" fontSize="12px">
          {t('连赢奖励投注总额的')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          1%
        </CommonSpan>
      </StartFlex>
      <StartFlex height="28px" borderBottom="1px solid rgba(242, 242, 242, 1)">
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          10{t('把')}
        </CommonSpan>
        <CommonSpan color="#333" fontSize="12px">
          {t('连赢奖励投注总额的')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          2%
        </CommonSpan>
      </StartFlex>
      <StartFlex height="28px" borderBottom="1px solid rgba(242, 242, 242, 1)">
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          12{t('把')}
        </CommonSpan>
        <CommonSpan color="#333" fontSize="12px">
          {t('连赢奖励投注总额的')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          5%
        </CommonSpan>
      </StartFlex>
      <StartFlex height="28px" borderBottom="1px solid rgba(242, 242, 242, 1)">
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          15{t('把')}
        </CommonSpan>
        <CommonSpan color="#333" fontSize="12px">
          {t('连赢奖励投注总额的')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          7%
        </CommonSpan>
      </StartFlex>
      <StartFlex height="28px" borderBottom="1px solid rgba(242, 242, 242, 1)">
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          20{t('把')}
        </CommonSpan>
        <CommonSpan color="#333" fontSize="12px">
          {t('连赢奖励投注总额的')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          10%
        </CommonSpan>
      </StartFlex>
      {/* <StartFlex height="28px" borderBottom="1px solid rgba(242, 242, 242, 1)">
        <CommonSpan color="#333" fontSize="12px">
          {t('根据投注币种派奖')}
        </CommonSpan>
      </StartFlex>
      <StartFlex height="28px" borderBottom="1px solid rgba(242, 242, 242, 1)">
        <CommonSpan color="#333" fontSize="12px">
          {t('连赢中断后可以申领，当日申领当日派发')}
        </CommonSpan>
      </StartFlex>
      <StartFlex height="28px" borderBottom="1px solid rgba(242, 242, 242, 1)">
        <CommonSpan color="#333" fontSize="12px">
          {t('如果USDT或TRX混合投注，则申领时取最先达到的投注币种最高一档为准')}
        </CommonSpan>
      </StartFlex>
      <StartFlex height="28px">
        <CommonSpan color="#333" fontSize="12px">
          {t('每日只能领取一次，每日 00:00 重置，如当日未申领，隔日作废')}
        </CommonSpan>
      </StartFlex> */}
      <StartFlex padding="5px 0">
        <CommonSpan color="#333" fontSize="12px">
          {t(
            '根据投注币种派奖，连赢中断后可以申领，即时派发，如果USDT或TRX混合投注，则申领时取最先达到的投注币种最高一档为准，每日只能领取一次，每日 0:00 重置，如当日未申领，次日无效'
          )}
        </CommonSpan>
      </StartFlex>

      <BetAddress {...current} />
    </StartFlex>
  )
}
