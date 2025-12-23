import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { CenterFlex, BetweenFlex } from 'components/El'

const BorderRadiusLeft = styled(CenterFlex)`
  position: absolute;
  bottom: 0;
  left: -8px;
  background-color: #fff;
  width: 8px;
  height: 8px;
  ::before {
    content: '';
    width: 100%;
    height: 100%;
    clip-path: circle(100% at 0 0);
    background-color: #d6e4ff;
    position: absolute;
    left: 0;
    top: 0;
  }
`
const BorderRadiusRight = styled(CenterFlex)`
  position: absolute;
  bottom: 0;
  right: -8px;
  background-color: #fff;
  width: 8px;
  height: 8px;
  ::before {
    content: '';
    width: 100%;
    height: 100%;
    clip-path: circle(100% at 100% 0);
    background-color: #d6e4ff;
    position: absolute;
    left: 0;
    top: 0;
  }
`
const Line = styled(CenterFlex)`
  width: 24px;
  height: 3px;
  background-color: ${p => p.theme.colors.active};
  border-radius: 2px;
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
`
const RankTab = ({ tabData, tab, handleChange }) => {
  const { t } = useTranslation()
  return (
    <BetweenFlex height="32px" bg="#d6e4ff">
      {tabData.map((s, i) => {
        const active = tab.value === s.value
        return (
          <CenterFlex
            key={i}
            color={active ? 'active' : '#575e71'}
            bg={active ? '#fff' : 'none'}
            fontWeight={active ? 'bold' : 'normal'}
            borderRadius="8px 8px 0 0"
            fontSize="12px"
            active={active}
            style={{ position: 'relative' }}
            onClick={() => {
              handleChange(s)
            }}
          >
            {t(s.label)}
            {active && <Line />}
            {active && <BorderRadiusLeft />}
            {active && <BorderRadiusRight />}
          </CenterFlex>
        )
      })}
    </BetweenFlex>
  )
}

export default RankTab
