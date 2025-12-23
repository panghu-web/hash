import React from 'react'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { StartFlex } from '../../components/Flex'
import { CommonSpan } from '../../components/Text'
import FillImg from '../../components/Img'
import { BetAddress } from './index'

export default ({ current }) => {
  const { img } = current
  const { t } = useTranslation()
  const { bot_url } = useSelector(state => state.hash)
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
      <StartFlex
        padding="5px 0"
        borderBottom="1px solid rgba(242, 242, 242, 1)"
      >
        <CommonSpan color="#333" fontSize="12px">
          {t('每笔投注即有')}
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            {t('0.5')}
          </CommonSpan>
          {t('%返水')}
        </CommonSpan>
      </StartFlex>
      <StartFlex
        padding="5px 0"
        borderBottom="1px solid rgba(242, 242, 242, 1)"
      >
        <CommonSpan color="#333" fontSize="12px">
          {t('牛牛：按转账数量的十分之一计算有效流水，和局不计入有效流水')}
        </CommonSpan>
      </StartFlex>
      <StartFlex padding="5px 0">
        <CommonSpan color="#333" fontSize="12px">
          {t('幸运庄闲：押庄闲开和不计入有效流水')}
        </CommonSpan>
      </StartFlex>
      <StartFlex padding="5px 0">
        <CommonSpan color="#333" fontSize="12px">
          {t('每日单个线下反水最高奖励可达')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          {t('100000USDT，TRX*10')}
        </CommonSpan>
        <CommonSpan color="#333" fontSize="12px">
          {t('倍计算')}
        </CommonSpan>
      </StartFlex>
      <BetAddress
        {...current}
        isSubmitButtonShow={false}
        submit={() => {
          window._open(bot_url, '_blank')
        }}
      />
    </StartFlex>
  )
}
