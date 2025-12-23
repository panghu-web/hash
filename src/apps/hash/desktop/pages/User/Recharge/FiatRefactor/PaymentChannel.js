import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { CenterFlex, Text } from 'components/El'
import CurrencyIcon from 'components/CurrencyIcon'
import { numberFiexd } from 'utils'

const TabListView = styled(CenterFlex)`
  /* display: grid; */
  /* grid-template-columns: repeat(8, 1fr); */
  /* grid-gap: 10px; */
  /* margin-bottom: 10px; */
  max-width: 720px;
  flex-wrap: wrap;
`

const TabItemView = styled(CenterFlex)`
  width: auto;
  position: relative;
  flex-direction: column;
  width: 80px;
  margin: 0 5px 10px;
  height: 80px;
  font-size: 12px;
  cursor: pointer;
  color: ${({ color }) => color};
  background-color: ${({ bg }) => bg};
  border-radius: 8px;
  border-width: 1px;
  border-style: solid;
  border-color: ${props => props.bcolor};
  overflow: hidden;
  &.active {
    &:before {
      content: '';
      position: absolute;
      right: 0;
      bottom: 0;
      width: 0;
      height: 0;
      border-bottom: 20px solid #4080ff;
      border-left: 20px solid transparent;
    }
    &:after {
      content: '';
      position: absolute;
      right: 1px;
      bottom: 6px;
      width: 8px;
      height: 4px;
      border: 1px solid #fff;
      border-top: none;
      border-right: none;
      transform: rotate(-55deg);
      background-color: transparent;
      z-index: 2;
    }
  }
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
    <CenterFlex height="auto">
      <TabListView direction={direction}>
        {options.map((s, i) => {
          const active = s.name === selected
          return (
            <TabItemView
              key={i}
              onClick={() => onSelected(s)}
              border={active ? '1px solid #4080ff' : 'none'}
              color={active ? 'active' : '#575e71'}
              bg={active ? '#e1f1ff' : '#fff'}
              className={active ? 'active' : ''}
              bcolor={active ? '#4080ff' : '#e7ebf9'}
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
            </TabItemView>
          )
        })}
      </TabListView>
    </CenterFlex>
  )
}

export default PaymentChannel
