import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { CenterFlex, BetweenFlex, StartFlex } from 'components/El'

const cells = {
  1: '100%',
  2: '48%',
  3: '31%',
  4: '23%',
  5: '18%'
}

const Label = styled(StartFlex)`
  height: auto;
  margin: 15px 0 10px 0;
  color: #575e71;
  font-size: 14px;
`
const List = styled(BetweenFlex)`
  flex-wrap: wrap;
  height: auto;
`

const Item = styled(CenterFlex)`
  position: relative;
  width: ${props => cells[props.span]};
  height: 38px;
  margin-bottom: ${props => props.mab};
  border-radius: 8px;
  color: ${props => props.color};
  font-size: 14px;
  font-weight: ${props => props.weight};
  border-width: 1px;
  border-style: solid;
  border-color: ${props => props.bcolor};
  background-color: ${props => props.bgcolor};
  overflow: hidden;
  &:last-child {
    margin-bottom: 0;
  }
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
      z-index: 9;
    }
  }
`

const CustomRadio = ({
  options = [],
  label = '提示',
  span = 2,
  selected,
  onSelected
}) => {
  const { t } = useTranslation()
  return (
    <>
      <Label>{t(label)}</Label>
      <List>
        {options.map((s, i) => {
          const active = s.value === selected
          return (
            <Item
              key={i}
              span={span}
              className={active ? 'active' : ''}
              mab={span === 1 ? '10px' : '0'}
              weight={active ? 600 : 400}
              color={active ? 'active' : '#575e71'}
              bgcolor={active ? '#e1f1ff' : '#f6f9fe'}
              bcolor={active ? '#4080ff' : '#e7ebf9'}
              onClick={() => onSelected(s)}
            >
              {t(s.label)}
            </Item>
          )
        })}
      </List>
    </>
  )
}

export default CustomRadio
