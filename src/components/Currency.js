import React, { useState, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import styled from 'styled-components'
import { setCurrency } from 'slices/wallet'
import { useClickAway } from 'ahooks'
import { CURRENCY_UNIT } from 'enum'
import CurrencyIcon from 'components/CurrencyIcon'

const IMAGES = {
  ok: require('assets/icons/ok.png'),
  arrow: require('assets/icons/arrow.png')
}

const StartFlex = styled.div`
  display: flex;
  width: auto;
  align-items: center;
  min-width: 80px;
  justify-content: space-between;
  height: 24px;
  border-radius: 12px;
  box-sizing: border-box;
  position: relative;
  background-color: #e7ebf9;
`
const FillImg = styled.img`
  width: 16px;
  height: 16px;
`
const CommonSpan = styled.span`
  margin-left: 5px;
  font-size: 12px;
  color: #575e71;
  flex: 1;
`
const Select = styled.div`
  position: absolute;
  top: 28px;
  right: 0;
  background: #fff;
  box-sizing: border-box;
  min-width: 90px;
  padding: 0 10px;
  border-radius: 8px;
  box-shadow: 0 0 12px 0 #cfdff0;
  background-color: #fff;
  z-index: 100;
`
const Option = styled.div`
  box-sizing: border-box;
  padding: 10px 0;
  font-size: 12px;
  color: #333;
  display: flex;
  align-items: center;
  ${p => !p.isLast && `border-bottom: 1px solid #e7ebf9;`}
`

const Currency = ({ ...props }) => {
  const dispatch = useDispatch()
  const { currency } = useSelector(state => state.wallet)
  const [visible, setVisible] = useState(false)
  const list = Object.keys(CURRENCY_UNIT)
  const item = list.find(s => Number(s) === Number(currency)) || list[0]
  const refDropdown = useRef(null)
  useClickAway(() => {
    setVisible(false)
  }, [refDropdown])
  return (
    <StartFlex
      ref={refDropdown}
      {...props}
      onClick={() => {
        setVisible(!visible)
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flex: 1,
          padding: '0 5px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', flex: '1' }}>
          <CurrencyIcon type={item} />
          <CommonSpan>{CURRENCY_UNIT[item]}</CommonSpan>
        </div>
        <FillImg
          src={IMAGES.arrow}
          style={{
            width: '10px',
            height: 'auto',
            marginLeft: '5px',
            transform: `rotate(${visible ? '180deg' : '0deg'})`
          }}
        />
      </div>
      {visible && (
        <Select>
          {list.map((s, i) => (
            <Option
              key={i}
              onClick={() => {
                setVisible(!visible)
                dispatch(setCurrency(s))
              }}
              isLast={i === list.length - 1}
            >
              <CurrencyIcon type={s} />
              <CommonSpan>{CURRENCY_UNIT[s]}</CommonSpan>
              {currency === s && (
                <FillImg
                  src={IMAGES.ok}
                  style={{ width: '18px', height: 'auto' }}
                />
              )}
            </Option>
          ))}
        </Select>
      )}
    </StartFlex>
  )
}

export default Currency
