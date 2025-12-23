import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { BetweenFlex, CenterFlex, StartFlex } from 'components/El'
import { setVisible } from 'slices/ui'
import MessageModel from 'components/MessageModel'
import { tabData } from './App'
import Transfer from './Transfer'
import Balance from './Balance'
import useStartBehavior from 'hooks/useStartBehavior'

const map = {
  transfer: Transfer,
  balance: Balance
}

const Tab = ({ tabItem, setTabItem, hideClick }) => {
  const { t } = useTranslation()
  const { isAuthenticated } = useSelector(state => state.user)
  const { startLogin } = useStartBehavior()
  return (
    <CenterFlex height="auto" padding="0 10px 5px" bg="#fff" maxWidth="500px">
      <BetweenFlex height="40px" bg="#f2f7ff" borderRadius="6px">
        {tabData.map((s, i) => {
          const active = tabItem.value === s.value
          return (
            <CenterFlex
              key={i}
              width="50%"
              borderRadius="6px"
              fontSize={'14px'}
              bg={active ? 'active' : 'transparent'}
              color={active ? '#fff' : '#575e71'}
              onClick={() => {
                if (s.value === 'balance' && !isAuthenticated) {
                  startLogin()
                  hideClick && hideClick()
                } else {
                  setTabItem(s)
                }
              }}
            >
              {t(s.label)}
            </CenterFlex>
          )
        })}
      </BetweenFlex>
    </CenterFlex>
  )
}

const Contents = ({ extra, hideClick }) => {
  const { tab = 'transfer' } = extra
  const [tabItem, setTabItem] = useState(
    tabData.find(s => s.value === tab) || tabData[0]
  )
  const Com = map[tabItem.value]
  return (
    <StartFlex flexDirection="column" bg="#fff" padding="20px">
      <Tab tabItem={tabItem} setTabItem={setTabItem} hideClick={hideClick} />
      <Com />
    </StartFlex>
  )
}

export default () => {
  const { t } = useTranslation()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const dispatch = useDispatch()
  const show = visible && type === 'ExchangeModal'
  return show ? (
    <MessageModel
      style={{
        zIndex: '24'
      }}
      mask={show}
      model={show}
      title={t('货币兑换')}
      buttonShow={false}
      extra={extra}
      Contents={Contents}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
    />
  ) : null
}
