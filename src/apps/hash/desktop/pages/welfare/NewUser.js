import React from 'react'
import { useTranslation } from 'react-i18next'
import { StartFlex } from '../../components/Flex'
import { CommonSpan } from '../../components/Text'
import FillImg from '../../components/Img'
import { BetAddress } from './index'
import { Toast } from 'antd-mobile'

export default ({ current }) => {
  const { img } = current
  const { t } = useTranslation()
  return (
    <StartFlex flexDirection="column" style={{ alignItems: 'flex-start' }}>
      <FillImg style={{ width: '686px', height: '200px' }} src={img} />
      <div style={{ padding: '20px', width: '100%' }}>
        <StartFlex height="28px">
          <CommonSpan color="active" fontSize="14px" fontWeight="bold">
            {t('活动说明：')}
          </CommonSpan>
        </StartFlex>
        <StartFlex
          height="28px"
          borderBottom="1px solid rgba(242, 242, 242, 1)"
        >
          <CommonSpan color="#333" fontSize="14px">
            {t('新玩家享受')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="14px" fontWeight="bold">
            3{t('次')}
          </CommonSpan>
          <CommonSpan color="#333" fontSize="14px">
            {t('包赔福利')}
          </CommonSpan>
        </StartFlex>
        <StartFlex
          height="28px"
          borderBottom="1px solid rgba(242, 242, 242, 1)"
        >
          <CommonSpan color="#333" fontSize="14px">
            {t('当达到')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="14px" fontWeight="bold">
            28{t('倍')}
          </CommonSpan>
          <CommonSpan color="#333" fontSize="14px">
            {t('流水后可领奖')}
          </CommonSpan>
        </StartFlex>
        <StartFlex
          height="28px"
          borderBottom="1px solid rgba(242, 242, 242, 1)"
        >
          <CommonSpan color="#333" fontSize="14px">
            {t('（钱包需在 ')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="14px" fontWeight="bold">
            {t('2022年3月1前')}
          </CommonSpan>
          <CommonSpan color="#333" fontSize="14px">
            {t('注册，有')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="14px" fontWeight="bold">
            10{t('次')}
          </CommonSpan>
          <CommonSpan color="#333" fontSize="14px">
            {t('转账记录方可参与）')}
          </CommonSpan>
        </StartFlex>
        <StartFlex
          height="28px"
          borderBottom="1px solid rgba(242, 242, 242, 1)"
        >
          <CommonSpan color="#333" fontSize="14px">
            {t('本活动最高限制每把  ')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="14px" fontWeight="bold">
            100U
          </CommonSpan>
          <CommonSpan color="#333" fontSize="14px">
            {t('，TRX乘以 ')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="14px" fontWeight="bold">
            10{t('倍')}
          </CommonSpan>
          <CommonSpan color="#333" fontSize="14px">
            {t(' 计算')}
          </CommonSpan>
        </StartFlex>
        {/* <StartFlex height="28px" borderBottom="1px solid rgba(242, 242, 242, 1)">
          <CommonSpan color="#333" fontSize="14px">
            {t(
              `为避免水军，${CONFIG.site_name}哈希风控部门审核发现套利用户，一律无法参与包赔活动！ `
            )}
          </CommonSpan>
        </StartFlex> */}
        {/* <StartFlex height="28px">
          <CommonSpan color="#333" fontSize="14px">
            {t('活动时间： ')}
          </CommonSpan>
          <CommonSpan color="#333" fontSize="14px">
            {t('即日起')}~{formatDateTime(end_at)}
          </CommonSpan>
        </StartFlex> */}
        <BetAddress
          {...current}
          onError={err => {
            Toast.fail(err || t('领取异常'), 2)
          }}
        />
      </div>
    </StartFlex>
  )
}
