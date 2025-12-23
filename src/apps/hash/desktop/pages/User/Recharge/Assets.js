import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Toast } from 'antd-mobile'
import styled from 'styled-components'
import { setCurrency, setWalletType } from 'slices/wallet'
import { fetchRedPacketAmount } from 'slices/envelope'
import {
  BetweenFlex,
  StartFlex,
  Text,
  CenterFlex,
  ColumnFlex
} from 'components/El'
import Icon2 from 'components/IconFont2'
import { CURRENCY_UNIT, CURRENCY_BALANCE, CURRENCY_C_FLOW_BALANCE } from 'enum'
import CurrencyIcon from 'components/CurrencyIcon'
import { useFixedRate } from 'hooks/useFixedRate'
import { setShowModal } from 'slices/ui'

const Refresh = styled(Icon2)`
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

// 右上角 切换余额 固率钱包 样式
const SwitchButton = styled(StartFlex)`
  height: 100%;
  width: auto;
  border-radius: 0 12px 0 12px;
  justify-content: flex-end;
  background-image: linear-gradient(to bottom, #34ebd5, #24b3a2);
  position: absolute;
  z-index: 2;
  padding: 0 10px;
  gap: 5px;
  right: 0;
  ::before {
    content: '';
    position: absolute;
    top: 0px;
    left: -10px;
    width: 100%;
    height: 100%;
    background-image: linear-gradient(to bottom, #34ebd5, #24b3a2);
    border-radius: 0 0 0 12px;
    z-index: 1;
    transform: skewX(36deg);
    clip-path: path('M0 0 H300 V180 Q150 220 0 180 Z');
  }
  .child {
    position: relative;
    z-index: 2;
  }
`
export default function Assets({
  showBalance = false,
  setShowBalance,
  fetchInfo
}) {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { account, account_c, refreshLoading } = useSelector(
    state => state.user
  )
  const { exchangeBalance = {} } = useSelector(state => state.hash)
  const { c_ug_ex_enable, u_cg_ex_enable } = exchangeBalance || {}
  const { currency, walletType } = useSelector(state => state.wallet)
  const { filteredCurrencyUnit } = useFixedRate()

  useFixedRate()
  // 余额/固率 钱包
  const data =
    walletType === 'balance'
      ? Object.keys(CURRENCY_UNIT).map(s => ({
          unit: CURRENCY_UNIT[s],
          balance: account ? account[CURRENCY_BALANCE[s]] || 0 : 0,
          commissionBalance: account_c
            ? account_c[CURRENCY_C_FLOW_BALANCE[s]] || 0
            : 0,
          currency: Number(s),
          active: Number(s) === Number(currency),
          displayBalance: account ? account[CURRENCY_BALANCE[s]] || 0 : 0
        }))
      : Object.keys(filteredCurrencyUnit)
          .map(s => ({
            unit: filteredCurrencyUnit[s],
            balance: account ? account[CURRENCY_BALANCE[s]] || 0 : 0,
            commissionBalance: account ? account[CURRENCY_BALANCE[s]] || 0 : 0,
            currency: Number(s),
            active: Number(s) === Number(currency),
            displayBalance: account ? account[CURRENCY_BALANCE[s]] || 0 : 0
          }))
          .filter(s => {
            if (s.currency === 4) {
              return c_ug_ex_enable
            }
            if (s.currency === 5) {
              return u_cg_ex_enable
            }
            return true
          })

  return (
    <StartFlex
      flexDirection="column"
      height="auto"
      borderRadius="12px"
      width="80%"
      margin="0 auto"
      style={{
        backgroundImage: 'linear-gradient(to bottom, #fff, #e4efff)',
        overflow: 'hidden'
      }}
    >
      <BetweenFlex
        height="36px"
        px="10px"
        style={{
          backgroundImage: 'linear-gradient(to bottom, #fff, #e4efff)',
          position: 'relative'
        }}
      >
        <StartFlex height="auto">
          <Text color="#575E71" fontSize="14px" fontWeight="600">
            {t(walletType === 'balance' ? '余额钱包' : '固率钱包')}
          </Text>
          <Icon2
            className={'icon-yc'}
            // className={visible ? 'icon-yc' : 'icon-xs'}
            color="#909fbb"
            style={{ fontSize: '12px', marginLeft: 8, cursor: 'pointer' }}
            onClick={() => {
              setShowBalance(!showBalance)
            }}
          />
          <Refresh
            className={'icon-sx'}
            color="#909fbb"
            refresh={refreshLoading}
            style={{ fontSize: 10, marginLeft: 12, cursor: 'pointer' }}
            onClick={fetchInfo}
          />
        </StartFlex>
        <StartFlex height="auto" style={{ justifyContent: 'flex-end' }}>
          <Text color="#909fbb" fontSize="12px">
            {t(walletType === 'balance' ? '固率钱包' : '余额钱包')}
          </Text>
        </StartFlex>
        <SwitchButton
          onClick={() => {
            if (!c_ug_ex_enable && !u_cg_ex_enable) {
              Toast.fail(t('固率钱包已关闭'), 1.5)
              return
            }
            const newWalletType = walletType === 'balance' ? 'fixed' : 'balance'
            dispatch(setWalletType(newWalletType))
          }}
          style={{ cursor: 'pointer' }}
        >
          <Text
            color="#fff"
            fontSize="14px"
            fontWeight="600"
            style={{
              position: 'relative',
              zIndex: 2
            }}
          >
            {t(walletType === 'balance' ? '固率钱包' : '余额钱包')}
          </Text>
          <Icon2
            className={'icon-zhuanhuan'}
            color="#f9f9f9"
            style={{ fontSize: 14, zIndex: 2 }}
          />
        </SwitchButton>
      </BetweenFlex>
      <BetweenFlex height="auto" borderRadius="8px" padding="0 10px 10px 10px">
        {data.map((s, i) => {
          return (
            <StartFlex
              alignItems="flex-start"
              padding="10px"
              flexDirection="column"
              key={s.currency}
              style={{
                cursor: 'pointer',
                position: 'relative'
              }}
              onClick={() => {
                dispatch(setCurrency(s.currency))

                // 🔴【根据币种自动切换钱包类型】
                // currency 0,1,3 → 余额钱包，currency 4,5 → 固率钱包
                const targetWalletType = [0, 1, 3].includes(s.currency)
                  ? 'balance'
                  : 'fixed'
                if (walletType !== targetWalletType) {
                  dispatch(setWalletType(targetWalletType))
                }

                dispatch(fetchRedPacketAmount({ currency: s.currency })).catch(
                  console.warn
                )
              }}
            >
              <StartFlex
                style={{
                  width: walletType === 'balance' ? 65 : 110
                }}
              >
                <CurrencyIcon type={s.currency} width="16px" height="auto" />
                <Text
                  color={s.active ? 'active' : '#575E71'}
                  fontSize="14px"
                  ml="6px"
                >
                  {s.unit}
                </Text>
              </StartFlex>
              {s.active && (
                <Icon2
                  className={'icon-xz1'}
                  color="active"
                  style={{
                    fontSize: 14,
                    position: 'absolute',
                    right: '8px'
                  }}
                  onClick={() => {
                    setShowBalance(!showBalance)
                  }}
                />
              )}
              <BetweenFlex>
                <ColumnFlex style={{ flex: 1 }} alignItems="flex-start">
                  <Text color="#909FBB" fontSize="12px">
                    {t('钱包余额')}
                  </Text>
                  <Text
                    color={s.active ? 'active' : '#575E71'}
                    fontSize="18px"
                    fontWeight="100"
                    style={{ fontFamily: 'numberFont' }}
                  >
                    {showBalance
                      ? (walletType === 'balance'
                          ? s?.balance
                          : s?.commissionBalance
                        )?.toLocaleString('zh', {
                          maximumFractionDigits: 2,
                          minimumFractionDigits: 2
                        })
                      : '******'}
                  </Text>
                </ColumnFlex>
                <ColumnFlex
                  alignItems="flex-start"
                  style={{ flex: 1, position: 'relative' }}
                >
                  {walletType === 'balance' ? (
                    <>
                      <Text color="#909FBB" fontSize="12px">
                        {t('佣金余额')}
                      </Text>
                      <Text
                        color={s.active ? 'active' : '#575E71'}
                        fontSize="18px"
                        fontWeight="100"
                        style={{ fontFamily: 'numberFont' }}
                      >
                        {showBalance
                          ? s?.commissionBalance?.toLocaleString('zh', {
                              maximumFractionDigits: 2,
                              minimumFractionDigits: 2
                            })
                          : '******'}
                      </Text>
                    </>
                  ) : (
                    <StartFlex style={{ gap: '8px', padding: '0 8px' }}>
                      <CenterFlex
                        borderRadius="4px"
                        height="auto"
                        style={{
                          cursor: 'pointer',
                          background: '#fff'
                        }}
                        onClick={e => {
                          e.stopPropagation()
                          // 存入操作
                          dispatch(
                            setShowModal({
                              type: 'FixedRateWallet',
                              extra: {
                                maxWidth: '500px',
                                title: '存入',
                                type: 'Deposit' // 存入类型
                              }
                            })
                          )
                          // navigate(`/user/fixed_rate_wallet?tabIndex=Deposit`)
                        }}
                      >
                        <Text
                          color={s.active ? 'active' : '#575E71'}
                          fontSize="12px"
                        >
                          {t('存入')}
                        </Text>
                      </CenterFlex>
                      <CenterFlex
                        borderRadius="4px"
                        height="auto"
                        style={{
                          cursor: 'pointer',
                          background: '#fff'
                        }}
                        onClick={e => {
                          e.stopPropagation()
                          dispatch(
                            setShowModal({
                              type: 'FixedRateWallet',
                              extra: {
                                maxWidth: '500px',
                                title: '取出',
                                type: 'TakeOut' // 存入类型
                              }
                            })
                          )
                        }}
                      >
                        <Text
                          color={s.active ? 'active' : '#575E71'}
                          fontSize="12px"
                        >
                          {t('取出')}
                        </Text>
                      </CenterFlex>
                    </StartFlex>
                  )}
                </ColumnFlex>
              </BetweenFlex>
            </StartFlex>
          )
        })}
      </BetweenFlex>
    </StartFlex>
  )
}
