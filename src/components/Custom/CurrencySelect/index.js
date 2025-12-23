/**
 * 币种选择
 */
import React, { useState, useRef } from 'react'
import { useClickAway } from 'ahooks'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import CurrencyIcon from 'components/CurrencyIcon'
import { CURRENCY_UNIT, CURRENCY_BALANCE } from 'enum'
import { CenterFlex, BetweenFlex, StartFlex, Img, Text } from 'components/El'

const Balance = props => {
  const { account } = useSelector(state => state.user)
  const balance = account[CURRENCY_BALANCE[props.type]]
  if (balance) {
    return (
      <StartFlex {...props}>
        <Text color="#575e71" fontSize="12px" ml="5px">
          ({balance})
        </Text>
      </StartFlex>
    )
  } else {
    return <span></span>
  }
}

const CurrencySelect = ({ label = '提示', selected, onSelected }) => {
  const { t } = useTranslation()
  const [visible, setVisible] = useState(false)
  const refDropdown = useRef(null)
  useClickAway(() => {
    setVisible(false)
  }, [refDropdown])
  return (
    <>
      <StartFlex
        color="#333"
        fontSize="14px"
        height="auto"
        padding="15px 0 10px"
      >
        {t(label)}
      </StartFlex>
      <div ref={refDropdown} style={{ width: '100%', position: 'relative' }}>
        <BetweenFlex
          height="38px"
          borderRadius="8px"
          border="1px solid #e7ebf9"
          bg="#f6f9fe"
          padding="10px"
          onClick={() => {
            setVisible(!visible)
          }}
        >
          <StartFlex width="auto">
            <CurrencyIcon type={selected} />
            <Text color="#575e71" fontSize="14px" fontWeight="500" ml="5px">
              {CURRENCY_UNIT[selected]}
            </Text>
            <Balance type={selected} />
          </StartFlex>
          <Img
            src={require('assets/agent/sjx.png')}
            width="10px"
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
              background: '#f6f9fe',
              height: 'auto',
              width: '100%',
              boxSizing: 'border-box',
              position: 'absolute',
              top: '45px',
              left: '0',
              zIndex: 1,
              padding: '0 10px 0'
            }}
          >
            {Object.keys(CURRENCY_UNIT).map((s, i) => {
              const active = selected === s
              return (
                <BetweenFlex
                  key={i}
                  height="40px"
                  onClick={() => {
                    setVisible(false)
                    onSelected(s)
                  }}
                >
                  <CenterFlex width="auto">
                    <CurrencyIcon type={s} />
                    <Text
                      color={active ? 'active' : '#575e71'}
                      fontSize="14px"
                      ml="5px"
                    >
                      {CURRENCY_UNIT[s]}
                    </Text>
                    {s.account && (
                      <Text
                        color="#909fbb"
                        fontSize="12px"
                        lineHeight="14x"
                        ml="5px"
                      >
                        {s.account?.replace(/^(.{6}).+(.{6})$/, '$1......$2')}
                      </Text>
                    )}
                  </CenterFlex>
                  <Balance type={s} />

                  <CenterFlex width="auto">
                    {active && (
                      <Img
                        src={require('assets/icons/ok.png')}
                        width="18px"
                        height="auto"
                      />
                    )}
                  </CenterFlex>
                </BetweenFlex>
              )
            })}
          </div>
        )}
      </div>
    </>
  )
}

export default CurrencySelect
