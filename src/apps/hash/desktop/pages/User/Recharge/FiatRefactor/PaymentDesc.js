import React from 'react'
import { Text, StartFlex } from 'components/El'
import { useTranslation } from 'react-i18next'
import { FAIT_INFO } from 'enum'

export default props => {
  const { channel } = props
  const { t } = useTranslation()
  return (
    <StartFlex
      height="auto"
      flexDirection="column"
      alignItems="flex-start"
      mt="10px"
      mb="60px"
    >
      <Text fontSize="12px" color="#575e71" lineHeight="20px">
        {t('温馨提示')}：
      </Text>
      <Text fontSize="12px" color="#575e71" lineHeight="20px">
        • {t('请勿向上述地址充值任何非')}
        <Text color="active" fontSize="12px">
          {FAIT_INFO?.[channel?.name]?.unit}
        </Text>
        {t('资产')}，{t('否则资产将不可找回')}；
      </Text>
      {channel?.name !== 'bopay' && (
        <Text fontSize="12px" color="#575e71" lineHeight="20px">
          • {channel.alias}
          {t('不支持任何第三方数字钱包')}，{t('如您手机没有安装')}
          <Text color="active" fontSize="12px">
            {channel.alias}
          </Text>
          ，{t('请先下载安装')}；
        </Text>
      )}
      <Text fontSize="12px" color="#575e71" lineHeight="20px">
        • {t('请务必确认手机及浏览器安全')}，{t('防止信息被篡改或泄漏')}。
      </Text>
    </StartFlex>
  )
}
