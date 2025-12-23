import React from 'react'
import { useTranslation } from 'react-i18next'
import { CenterFlex, Img, Text } from 'components/El'
import { CURRENCY_UNIT } from 'enum'

const fp_icon = require('assets/bet/fp.png')

export default ({ item }) => {
  const { t } = useTranslation()
  const { periods, net_amount, currency } = item
  const amount = Number(net_amount)
  const resultText = amount > 0 ? '已中奖，奖金金额为' : '未中奖，总投注金额为'
  const resultTextColor = amount > 0 ? '#24b3a2' : '#ff3636'
  return (
    <CenterFlex flexDirection="column" width="80vw" padding="15px 12px">
      <Img src={fp_icon} width="44px" height="auto" />
      <CenterFlex height="auto">
        <Text fontSize="14px" color="#fff" mt="10px">
          {t('您投注的第')}【{periods}】{t('期')}
          {t(resultText)}
          <Text color={resultTextColor} fontSize="14px">
            &nbsp;{Math.abs(net_amount)}&nbsp;
            {CURRENCY_UNIT[currency]}
          </Text>
        </Text>
      </CenterFlex>
    </CenterFlex>
  )
}
