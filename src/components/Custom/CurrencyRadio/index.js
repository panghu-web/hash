import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { CenterFlex, BetweenFlex, StartFlex, Text } from 'components/El'
import CurrencyIcon from 'components/CurrencyIcon'
import Icon2 from 'components/IconFont2'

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
  font-size: 12px;
`
const Buttons = styled(StartFlex)`
  flex: 1;
  justify-content: flex-end;
  height: auto;
`
const List = styled(StartFlex)`
  flex-wrap: wrap;
  height: auto;
  margin: 0 -5px;
`

const Item = styled(CenterFlex)`
  position: relative;
  width: ${props => cells[props.span]};
  height: 38px;
  margin-right: 3%;
  margin-bottom: 10px;
  border-radius: 8px;
  border-width: 1px;
  border-style: solid;
  border-color: ${props => props.bcolor};
  background-color: ${props => props.bgcolor};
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
  &:nth-child(3n) {
    margin-right: 0;
  }
`

const Texts = styled(Text)`
  font-size: 14px;
  color: ${props => props.color};
  font-weight: ${props => props.weight};
  margin-left: 6px;
`

const CurrencyRadio = ({
  options = [],
  label = '提示',
  span = 2,
  selected = {},
  isLabelButton = false,
  onSelected,
  onPage
}) => {
  const { t } = useTranslation()
  return (
    <>
      <BetweenFlex height="auto">
        <Label>{t(label)}</Label>
        {isLabelButton && (
          <Buttons onClick={onPage}>
            <Icon2
              className={'icon-jiaoceng'}
              color="active"
              style={{ fontSize: 12 }}
            />
            <Text color="active" fontSize="12px">
              &nbsp;{t('卖币教程')}
            </Text>
          </Buttons>
        )}
      </BetweenFlex>

      <List>
        {options.map((s, i) => {
          const active = s.name === selected.name
          return (
            <Item
              key={i}
              span={span}
              className={active ? 'active' : ''}
              bgcolor={active ? '#e1f1ff' : '#f6f9fe'}
              bcolor={active ? '#4080ff' : '#e7ebf9'}
              onClick={() => onSelected(s)}
            >
              <CurrencyIcon type={s.name} width="16px" />
              <Texts
                weight={active ? 600 : 400}
                color={active ? 'active' : '#575e71'}
              >
                {t(s.alias)}
              </Texts>
            </Item>
          )
        })}
      </List>
    </>
  )
}

export default CurrencyRadio
