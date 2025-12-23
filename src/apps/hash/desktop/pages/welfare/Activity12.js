import React from 'react'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import CenterFlex, { StartFlex } from '../../components/Flex'
import { CommonSpan } from '../../components/Text'
import FillImg from '../../components/Img'
import CONFIG from 'config'

export default ({ current }) => {
  const { img } = current
  const { t } = useTranslation()
  const { bot_url } = useSelector(state => state.hash)
  const { is_agent, is_promote_view } = useSelector(state => state.hash)
  return (
    <StartFlex
      flexDirection="column"
      style={{ alignItems: 'flex-start', height: 'auto' }}
    >
      <FillImg style={{ width: '686px', height: '200px' }} src={img} />
      <div style={{ padding: '20px' }}>
        <StartFlex height="28px">
          <CommonSpan color="active" fontWeight="bold">
            {t('活动说明：')}
          </CommonSpan>
        </StartFlex>
        <StartFlex padding="5px 0" style={{ height: 'auto' }}>
          <CommonSpan color="#333">{t('绑定机器人  便捷投注')}</CommonSpan>
        </StartFlex>
        <StartFlex padding="5px 0">
          <CommonSpan color="#333">
            {t('全新代理模式，无限裂变，躺着发财')}
          </CommonSpan>
        </StartFlex>
        <StartFlex padding="5px 0">
          <CommonSpan color="#333">
            {t('')}
            {!(is_agent === true && is_promote_view === false)
              ? t(`马上绑定【${CONFIG.site_name}哈希精灵】`)
              : t('马上绑定【哈希精灵】')}
          </CommonSpan>
        </StartFlex>
        {/* <StartFlex padding="5px 0">
        <CommonSpan color="#333" >
          {!(is_agent === true && is_promote_view === false)
            ? t(`绑定Telegram机器人【${CONFIG.site_name}哈希精灵】便捷投注`)
            : t('绑定Telegram机器人【哈希精灵】便捷投注')} */}
        {/* <CommonSpan color="active"  fontWeight="bold">
            {t('10U')}
          </CommonSpan>
          {t('，佣金满50U即可提款')} */}
        {/* </CommonSpan>
      </StartFlex> */}
        <CenterFlex
          height="40px"
          bg="active"
          borderRadius="8px"
          mt="20px"
          color="white"
          fontSize="14px"
          onClick={() => {
            window._open(bot_url, '_blank')
          }}
        >
          {t('点击跳转机器人')}
        </CenterFlex>
        {/* <BetAddress
        {...current}
        submit={() => {
          window._open(bot_url, '_blank')
        }}
      /> */}
      </div>
    </StartFlex>
  )
}
