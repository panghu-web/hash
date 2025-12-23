import React from 'react'
import { useTranslation } from 'react-i18next'
import { CenterFlex, Text, Img } from 'components/El'

const RankTab = ({ tabData, tab, handleChange }) => {
  const { t } = useTranslation()
  return (
    <CenterFlex height="56px">
      {tabData.map((s, i) => {
        const active = tab.value === s.value
        return (
          <CenterFlex
            key={i}
            width="18%"
            style={{ position: 'relative', cursor: 'pointer' }}
            onClick={() => {
              handleChange(s)
            }}
          >
            {active && (
              <Img
                src={require('assets/home/win_left.png')}
                width="22px"
                height="auto"
              />
            )}
            <Text
              color={active ? 'active' : '#575e71'}
              fontWeight={active ? '600' : 'normal'}
              fontSize="20px"
              margin="0 10px"
            >
              {t(s.label)}
            </Text>
            {active && (
              <Img
                src={require('assets/home/win_right.png')}
                width="22px"
                height="auto"
              />
            )}
          </CenterFlex>
        )
      })}
    </CenterFlex>
  )
}

export default RankTab
