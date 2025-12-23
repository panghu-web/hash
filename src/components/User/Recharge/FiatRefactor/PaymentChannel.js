import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { CenterFlex, StartFlex, Text } from 'components/El'
import CurrencyIcon from 'components/CurrencyIcon'
import { numberFiexd } from 'utils'

const TabListView = styled(StartFlex)`
  flex-direction: ${({ direction }) => direction};
  flex-wrap: wrap;
  margin: 10px 0 4px 0;
`

const TabItemView = styled(CenterFlex)`
  width: 25%;
  padding: 0 4px;
  margin-bottom: 6px;
`
const TabItemInnerView = styled(CenterFlex)`
  position: relative;
  flex-direction: column;
  height: 78px;
  border-radius: 8px;
  box-shadow: 0 0 12px 0 #cfdff0;
  font-size: 12px;
  color: ${({ color }) => color};
  background-color: ${({ bg }) => bg};
`

const Mark = styled(CenterFlex)`
  position: absolute;
  right: 0;
  top: 0;
  width: auto;
  height: auto;
  padding: 2px 4px;
  color: #fff;
  font-size: 8px;
  border-bottom-left-radius: 8px;
  border-top-right-radius: 8px;
  background-color: #ff3636;
`

const PaymentChannel = ({
  options = [],
  direction = 'row',
  selected,
  onSelected
}) => {
  const { t } = useTranslation()
  return (
    <TabListView direction={direction}>
      {options.map((s, i) => {
        return (
          <TabItemView key={i} onClick={() => onSelected(s)}>
            <TabItemInnerView
              border={s.name === selected ? '1px solid #4080ff' : 'none'}
              color={s.name === selected ? 'active' : '#575e71'}
              bg={s.name === selected ? '#e1f1ff' : '#fff'}
            >
              <CurrencyIcon type={s.channelName} width="26px" />
              <Text style={{ marginTop: 4 }}>{t(['bank', 'rgalipay'].includes(s.name) ? '官方充值' : s.alias)}</Text>
              {s.suggest && <Mark>{t('推荐')}</Mark>}
              {s.grants > 0 && (
                <Mark>
                  {t('送')}
                  {s.grants}%
                </Mark>
              )}
              {s.hot && <Mark>{t('热门')}</Mark>}
              <Text fontSize="10px" color="#ff3636">
                {numberFiexd(s.amount_min, Number(s.amount_min) >= 10000, '万')}-{numberFiexd(s.amount_max, Number(s.amount_max) >= 10000, '万')}
              </Text>
            </TabItemInnerView>
          </TabItemView>
        )
      })}
    </TabListView>
  )
}

export default PaymentChannel
