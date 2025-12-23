import React, { useState, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import * as queryString from 'query-string'
import { useSelector } from 'react-redux'
import {
  BetweenFlex,
  CenterFlex,
  ColumnFlex,
  Img,
  StartFlex,
  Text
} from 'components/El'
import CurrencyIcon from 'components/CurrencyIcon'
import { useClickAway } from 'ahooks'
import Transfer from 'components/Exchange/Transfer'
import Balance from 'components/Exchange/Balance'
import useStartBehavior from 'hooks/useStartBehavior'
import Commision from 'components/Exchange/Commision'
import UserHeader from '../../../components/desktop/UserHeader'
import UserPageLayout from '../../../components/desktop/UserPageLayout'
import { navigate } from '@reach/router'

const map = {
  transfer: Transfer,
  balance: Balance,
  commission: Commision
}
export const tabData = [
  { label: '转账兑换', value: 'transfer' },
  { label: '余额兑换', value: 'balance' },
  { label: '佣金兑换', value: 'commission' }
]

const Tab = ({ tabItem, setTabItem }) => {
  const { t } = useTranslation()
  const tabData = [
    { label: '转账兑换', value: 'transfer' },
    { label: '余额兑换', value: 'balance' },
    { label: '佣金兑换', value: 'commission' }
  ]
  const { isAuthenticated } = useSelector(state => state.user)
  const { startLogin } = useStartBehavior()
  return (
    <CenterFlex height="auto" padding="0 10px 5px" bg="#fff" maxWidth="500px">
      <BetweenFlex height="40px" bg="#f2f7ff" borderRadius="6px">
        {tabData.map((s, i) => {
          const active = tabItem.value === s.value
          return (
            <CenterFlex
              style={{
                cursor: 'pointer'
              }}
              key={i}
              width="50%"
              borderRadius="6px"
              fontSize={'14px'}
              bg={active ? 'active' : 'transparent'}
              color={active ? '#fff' : '#575e71'}
              onClick={() => {
                if (s.value === 'balance' && !isAuthenticated) {
                  startLogin()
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

const Exchange = () => {
  const { t } = useTranslation()
  const { tab = 'transfer' } = queryString.parse(window.location.search)
  const [tabItem, setTabItem] = useState(
    tabData.find(s => s.value === tab) || tabData[0]
  )
  const Content = map[tabItem.value]
  return (
    <UserPageLayout>
      <UserHeader
        title={t('兑换中心')}
        borderBottom="1px solid #e7ebf9"
        right={
          <CenterFlex
            width="auto"
            color="active"
            fontSize="14px"
            style={{
              cursor: 'pointer'
            }}
            onClick={() => {
              navigate('/user/fund_details?tabIndex=exchange')
            }}
          >
            {t('兑换记录')}
          </CenterFlex>
        }
      />

      <ColumnFlex
        style={{
          maxWidth: '500px',
          margin: '10px auto'
        }}
      >
        <Tab tabItem={tabItem} setTabItem={setTabItem} />
        <Content />
      </ColumnFlex>
    </UserPageLayout>
  )
}
export default Exchange
