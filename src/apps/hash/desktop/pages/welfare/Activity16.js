import React from 'react'
import { useTranslation } from 'react-i18next'
import CenterFlex, { StartFlex } from '../../components/Flex'
import { CommonSpan } from '../../components/Text'
import FillImg from '../../components/Img'
import { BetAddress } from './index'
import CONFIG from 'config'

export default ({ current }) => {
  const { img } = current
  const { t } = useTranslation()
  return (
    <StartFlex flexDirection="column" style={{ alignItems: 'flex-start' }}>
      <FillImg style={{ width: '686px', height: 'auto' }} src={img} />
      <div style={{ padding: '20px' }}>
        <CenterFlex height="40px" mt="10px">
          <CenterFlex width="40%" bg="active" borderRadius="8px 0 0 8px">
            <CommonSpan color="#fff" fontSize="14px" fontWeight="bold">
              {t('单笔投注')}
            </CommonSpan>
            <CommonSpan color="#fefe02" fontSize="14px" fontWeight="bold">
              {t('≥30USDT')}
            </CommonSpan>
          </CenterFlex>
          <CenterFlex width="40%" bg="#e1f1ff" borderRadius="0 8px 8px 0">
            <CommonSpan color="active" fontSize="14px" fontWeight="bold">
              {t('赠送波场能量')}
            </CommonSpan>
          </CenterFlex>
        </CenterFlex>
        <StartFlex padding="5px 0" height={'auto'} mt="10px">
          <CommonSpan color="#333" fontSize="14px">
            {t('1、每笔所赠送')}
            <CommonSpan color="#bc0000" fontSize="14px">
              {t('能量')}
            </CommonSpan>
            {t('可用于抵扣转账产生的手续费，时效为1小时，超时末使用将失效。')}
          </CommonSpan>
        </StartFlex>
        <StartFlex height={'auto'} padding="5px 0">
          <CommonSpan color="#333" fontSize="14px">
            {t(
              '2、活动期间内满足上述条件即可获得对应奖励，无需申请或手动领取。'
            )}
          </CommonSpan>
        </StartFlex>
        <StartFlex height={'auto'} padding="5px 0">
          <CommonSpan color="#333" fontSize="14px">
            {t('3、')}
            <CommonSpan color="#bc0000" fontSize="14px">
              {t('能量')}
            </CommonSpan>
            {t('将自动派发至会员本次投注的波场地址。')}
          </CommonSpan>
        </StartFlex>
        <StartFlex height={'auto'} padding="5px 0">
          <CommonSpan color="#333" fontSize="14px">
            {t(
              `4、${CONFIG.site_name}哈希保留对此活动做出更改、终止的权利，并享有最终解释权。`
            )}
          </CommonSpan>
        </StartFlex>
        <BetAddress {...current} isSubmitButtonShow={false} />
      </div>
    </StartFlex>
  )
}
