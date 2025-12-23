import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { CenterFlex, BetweenFlex, StartFlex, Text } from 'components/El'
import CurrencyIcon from 'components/CurrencyIcon'

const cells = {
  1: '100%',
  2: '48%',
  3: '31%',
  4: '23%',
  5: '18%'
}

const Label = styled(StartFlex)`
  flex: 1;
  height: auto;
  margin: 15px 0 10px 0;
  color: #575e71;
  font-size: 14px;
`
const List = styled(StartFlex)`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-gap: 10px;
  margin-bottom: 10px;
`

const Item = styled(StartFlex)`
  position: relative;
  /* width: ${props => cells[props.span]}; */
  height: 38px;
  border-radius: 8px;
  border-width: 1px;
  border-style: solid;
  border-color: ${props => props.bcolor};
  background-color: ${props => props.bgcolor};
  cursor: pointer;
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

const Texts = styled(Text)`
  font-size: 14px;
  color: ${props => props.color};
  font-weight: ${props => props.weight};
  margin-left: 6px;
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

const CustomerIconRadio = ({
  options = [],
  name,
  label = '提示',
  span = 4,
  selected = {},
  onSelected
}) => {
  const { t } = useTranslation()
  return (
    <>
      {options.length > 0 && (
        <BetweenFlex height="auto">
          <Label>{t(label)}</Label>
        </BetweenFlex>
      )}
      <List>
        {options.map((s, ind) => {
          const active = s.id === selected.id
          return (
            <Item
              key={s.id || ind}
              span={span}
              pl="12px"
              className={active ? 'active' : ''}
              bgcolor={active ? '#e1f1ff' : '#f6f9fe'}
              bcolor={active ? '#4080ff' : '#e7ebf9'}
              onClick={() => onSelected({ ...s, items: options })}
            >
              <CurrencyIcon type={s.name} width="16px" />
              {['bank', 'rgalipay'].includes(s.name) ? (
                <Texts
                  weight={active ? 600 : 400}
                  color={active ? 'active' : '#575e71'}
                >
                  {s.alias}
                </Texts>
              ) : (
                <Texts
                  weight={active ? 600 : 400}
                  color={active ? 'active' : '#575e71'}
                >
                  {s.amount_min}-{s.amount_max}
                </Texts>
              )}
              {['bank', 'rgalipay'].includes(s.name) && s.grants > 0 && (
                <Mark>
                  {t('送')}
                  {s.grants}%
                </Mark>
              )}
              {s.suggest && <Mark>{t('推荐')}</Mark>}
              {s.hot && <Mark>{t('热门')}</Mark>}
            </Item>
          )
        })}
      </List>
    </>
  )
}

export default CustomerIconRadio
