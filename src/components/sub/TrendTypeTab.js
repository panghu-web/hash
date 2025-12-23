import React from 'react'
import { useTranslation } from 'react-i18next'
import { CenterFlex } from 'components/El'
import { setFusionTab, trendTypeTabData } from 'slices/panel'
import { useDispatch, useSelector } from 'react-redux'

const TrendTypeTab = () => {
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const { fusionTab } = useSelector(state => state.panel)

  return (
    <CenterFlex
      style={{
        borderRadius: '8px',
        padding: '2px',
        gap: '2px',
        width: '80%',
      }}
    >
      {trendTypeTabData.map((s, i) => {
        const active = s.field === fusionTab
        return (
          <CenterFlex
            key={i}
            style={{ flex: 1, transition: 'all 0.2s', cursor: 'pointer' }}
            height="28px"
            borderRadius="8px"
            bg={active ? 'active' : '#E7EBF9'}
            color={active ? '#fff' : '#6476a0'}
            fontSize="14px"
            onClick={() => dispatch(setFusionTab(s.field))}
          >
            {t(s.label)}
          </CenterFlex>
        )
      })}
    </CenterFlex>
  )
}

export default TrendTypeTab
