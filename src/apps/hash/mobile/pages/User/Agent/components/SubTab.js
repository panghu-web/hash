import { CenterFlex } from 'components/El'
import { useTranslation } from 'react-i18next'
import React from 'react'
import { navigate } from '@reach/router'
const SubTab = ({ data = [], subTabIndex = '0', currentSubTab = '' }) => {
  const { t } = useTranslation()
  return (
    <CenterFlex
      height="auto"
      bg="white"
      padding="5px 10px"
      style={{ position: 'fixed', top: '84px', zIndex: 1, maxWidth: '500px' }}
    >
      <CenterFlex height="28px" borderRadius="6px" bg="#f2f7ff">
        {data.map((s, i) => {
          const active = Number(subTabIndex) === i
          return (
            <CenterFlex
              fontSize="12px"
              borderRadius="6px"
              key={i}
              color={active ? '#fff' : '#575e71'}
              bg={active ? 'active' : 'transparent'}
              active={active}
              onClick={() => {
                navigate(
                  `/user/promote?tabIndex=${currentSubTab}&subTabIndex=${i}`
                )
              }}
            >
              {t(s.label)}
            </CenterFlex>
          )
        })}
      </CenterFlex>
    </CenterFlex>
  )
}

export default SubTab
