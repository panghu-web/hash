import React from 'react'
import styled from 'styled-components'
import { CenterFlex, AroundFlex } from 'components/El'
import { useTranslation } from 'react-i18next'
import { navigate } from '@reach/router'

const TabItem = styled(CenterFlex)`
  position: relative;
  ::before {
    content: '';
    height: 3px;
    width: 100%;
    background-color: ${p =>
      p.active ? p.theme.colors.active : 'transparent'};
    position: absolute;
    bottom: 0;
  }
`

export default ({ data = [], tabIndex }) => {
  const { t } = useTranslation()
  return (
    <AroundFlex
      height="40px"
      bg="white"
      style={{ position: 'fixed', top: '44px', zIndex: 1, maxWidth: '500px' }}
    >
      {data.map((s, i) => {
        const active = tabIndex === s.value
        return (
          <TabItem
            width="auto"
            fontSize="14px"
            key={i}
            color={active ? 'active' : '#6576a1'}
            active={active}
            onClick={() => {
              navigate(`/user/promote?tabIndex=${s.value}`, { replace: true })
            }}
          >
            {t(s.label)}
          </TabItem>
        )
      })}
    </AroundFlex>
  )
}
