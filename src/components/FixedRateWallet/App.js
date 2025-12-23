import React, { useRef, useState } from 'react'
import styled from 'styled-components'
import {
  CenterFlex,
  AroundFlex,
  StartFlex,
  Text,
  Img,
  BetweenFlex
} from 'components/El'
import { Header } from 'components/Header'
// import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import TakeOut from './components/TakeOut'
import { navigate, useLocation } from '@reach/router'
import { parse } from 'query-string'
import Deposit from './components/Deposit'
import CurrencyIcon from 'components/CurrencyIcon'
import { useClickAway } from 'ahooks'
import {  useSelector } from 'react-redux'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 84px 0 60px;
  overflow: hidden;
  background: #f7f9ff;
`
const TabItem = styled(CenterFlex)`
  position: relative;
`

const tabData = [
  {
    label: '存入',
    value: 'Deposit'
  },
  {
    label: '取出',
    value: 'TakeOut'
  }
]

const MAP = {
  Deposit,
  TakeOut
}

export const Dropdown = ({
  item = {},
  options = [],
  onChange = () => {},
  height
}) => {
  const refDropdown = useRef(null)
  const [visible, setVisible] = useState(false)
  useClickAway(() => {
    setVisible(false)
  }, [refDropdown])
  return (
    <div
      style={{
        position: 'absolute',
        right: 0,
        top: 0,
        width: 'auto',
        height: 'auto'
      }}
      ref={refDropdown}
      onClick={() => {
        setVisible(!visible)
      }}
    >
      <BetweenFlex
        padding="0 10px"
        width="72px"
        height={height || '24px'}
        bg="#e7ebf9"
        borderRadius="0 8px 0 8px"
      >
        <CurrencyIcon type={item.value} width="12px" height="auto" />
        <Text
          color="#575e71"
          fontSize="11px"
          lineHeight="14px"
          ml="3px"
          mr="3px"
        >
          {item.unit}
        </Text>
        <Img
          src={require('assets/agent/sjx.png')}
          width="8px"
          height="auto"
          style={{
            transform: `rotate(${visible ? '180deg' : '0deg'})`
          }}
        />
      </BetweenFlex>
      {visible && (
        <div
          style={{
            boxShadow: '0 0 12px 0 #cfdff0',
            borderRadius: '6px',
            background: '#fff',
            height: 'auto',
            width: '90px',
            boxSizing: 'border-box',
            position: 'absolute',
            top: '28px',
            right: '0',
            zIndex: 1,
            padding: '0 10px'
          }}
        >
          {options.map((s, i) => {
            const active = item.value === s.value
            return (
              <BetweenFlex
                key={i}
                height="30px"
                borderBottom={
                  i !== options.length - 1
                    ? '1px solid  #e7ebf9'
                    : '1px solid transparent'
                }
                onClick={() => {
                  setVisible(false)
                  !active && onChange(s)
                }}
              >
                <StartFlex width="auto">
                  <CurrencyIcon type={s.value} width="12px" height="auto" />
                  <Text
                    color={active ? 'active' : '#575e71'}
                    fontSize="11px"
                    lineHeight="14px"
                    ml="3px"
                    mr="3px"
                  >
                    {s.unit}
                  </Text>
                </StartFlex>
                {active && (
                  <Img
                    src={require('assets/icons/ok.png')}
                    width="18px"
                    height="auto"
                  />
                )}
              </BetweenFlex>
            )
          })}
        </div>
      )}
    </div>
  )
}

const EnvelopeCenter = () => {
  const { t } = useTranslation()
  const location = useLocation()
  const { tabIndex = 'Deposit' } = parse(location.search)
  const { exchangeBalance = {} } = useSelector(state => state.hash)
  const { c_ug_ex_enable, u_cg_ex_enable } = exchangeBalance || {}
  const Component = MAP[tabIndex]

  return (
    <Layout>
      <Header title={t('固率钱包')} />
      <AroundFlex
        height="40px"
        bg="white"
        style={{ position: 'fixed', top: '44px', zIndex: 1, maxWidth: '500px' }}
      >
        {tabData
          .filter(s => {
            if (s.value === 'Deposit') {
              return c_ug_ex_enable
            }
            return u_cg_ex_enable
          })
          .map((s, i) => {
            const active = tabIndex === s.value
            return (
              <TabItem
                width="auto"
                fontSize="14px"
                key={i}
                color={active ? 'active' : '#6576a1'}
                style={{
                  borderBottom: active
                    ? '3px solid #4080ff'
                    : '3px solid transparent',
                  transition: 'transform 0.3s ease,width 0.3s ease'
                }}
                active={active}
                onClick={() => {
                  navigate(`/user/fixed_rate_wallet?tabIndex=${s.value}`, {
                    replace: true
                  })
                }}
              >
                {t(s.label)}
              </TabItem>
            )
          })}
      </AroundFlex>
      <Component />
    </Layout>
  )
}
export default EnvelopeCenter
