import React from 'react'
import { BetweenFlex, CenterFlex, StartFlex, Text } from 'components/El'
import CurrencyIcon from 'components/CurrencyIcon'
import { useDispatch, useSelector } from 'react-redux'
import { CURRENCY_UNIT } from 'enum'
import { setCurrency } from 'slices/wallet'

export default ({ customStyle = null, onChange }) => {
  const { currency } = useSelector(state => state.wallet)
  const dispatch = useDispatch()
  return (
    <StartFlex
      style={
        customStyle || {
          position: 'fixed',
          top: '44px',
          maxWidth: '500px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 4,
          height: '44px',
          background: '#fff',
          padding: '0 10px 5px'
        }
      }
    >
      <BetweenFlex height="36px" bg="#e7ebf9" borderRadius="6px">
        {Object.keys(CURRENCY_UNIT).map((s, i) => {
          const active = Number(currency) === Number(s)
          return (
            <CenterFlex
              bg={active ? 'active' : 'transparent'}
              borderRadius="6px"
              key={i}
              onClick={() => {
                dispatch(setCurrency(s))
                onChange && onChange(s)
              }}
            >
              <CurrencyIcon type={s} />
              <Text
                lineHeight="16px"
                ml="5px"
                fontWeight={active ? '500' : 'normal'}
                fontSize={active ? '14px' : '12px'}
                color={active ? '#fff' : '#575e71'}
              >
                {CURRENCY_UNIT[s]}
              </Text>
            </CenterFlex>
          )
        })}
      </BetweenFlex>
    </StartFlex>
  )
}
