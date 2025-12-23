import React, { useState, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import styled from 'styled-components'
import { setCurrency } from 'slices/wallet'
import { profile } from 'slices/user'
import { useClickAway } from 'ahooks'
import { CURRENCY_UNIT, CURRENCY_BALANCE } from 'enum'
import CurrencyIcon from 'components/CurrencyIcon'
import { CenterFlex, Text } from 'components/El'
import { useTranslation } from 'react-i18next'
import { useFixedRate } from 'hooks/useFixedRate'

const IMAGES = {
  ok: require('assets/icons/ok.png'),
  arrow: require('assets/icons/arrow.png')
}

const StartFlex = styled.div`
  display: flex;
  width: auto;
  min-width: 100px;
  align-items: center;
  justify-content: space-between;
  height: 24px;
  border-radius: 12px;
  box-sizing: border-box;
  position: relative;
  background-color: #fff;
  border: 1px solid #e7ebf9;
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
  min-width: 100px;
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

const Refresh = styled.img`
  width: 12px;
  height: 12px;
  ${p => p.refresh && `animation: rot_test 1s linear infinite;`}
  @keyframes rot_test {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
`

const Wallet = ({ ...props }) => {
  const dispatch = useDispatch()
  const { currency } = useSelector(state => state.wallet)
  const user = useSelector(state => state.user)
  const { account = {} } = useSelector(state => state.user)

  const { filteredCurrencyUnit } = useFixedRate()
  const [visible, setVisible] = useState(false)
  const list = Object.keys({ ...CURRENCY_UNIT, ...filteredCurrencyUnit })
  const item = list.find(s => Number(s) === Number(currency)) || list[0]
  const balance = account[CURRENCY_BALANCE[item]] || '0.00'
  const refDropdown = useRef(null)
  const { t } = useTranslation()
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
          padding: '0 5px',
          cursor: 'pointer'
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            flex: '1',
            gap: '5px'
          }}
        >
          <CurrencyIcon type={item} />
          <CommonSpan>{balance}</CommonSpan>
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
      <div
        style={{
          width: '25px',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '0 12px 12px 0',
          background: '#e7eaf9'
        }}
        onClick={e => {
          e.stopPropagation()
          dispatch(profile()).catch(console.warn)
        }}
      >
        <Refresh
          src={require('assets/icons/sx.png')}
          alt=""
          refresh={user?.refreshLoading}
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
              style={{
                gap: '8px'
              }}
            >
              <CenterFlex width="auto" style={{ gap: '5px' }}>
                <CurrencyIcon type={s} />
                <CommonSpan>
                  {account[CURRENCY_BALANCE[s]] || '0.00'}
                </CommonSpan>
                {['4', '5'].includes(s) && (
                  <Text color="#909fbb" fontSize="12px">
                    {t('(固)')}
                  </Text>
                )}
              </CenterFlex>
              {Number(currency) === Number(s) && (
                <FillImg
                  src={IMAGES.ok}
                  style={{ width: '18px', height: 'auto', marginLeft: 'auto' }}
                />
              )}
            </Option>
          ))}
        </Select>
      )}
    </StartFlex>
  )
}

export default Wallet
