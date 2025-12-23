import React, { useState, useEffect, useMemo, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import styled from 'styled-components'
import { Toast } from 'antd-mobile'
import { navigate, useLocation } from '@reach/router'
import { profile } from 'slices/user'
import { setCurrency, setWalletType } from 'slices/wallet'
import { getCards } from 'slices/cards'
import { fetchTransferIn } from 'slices/games'
import { fetchRedPacketAmount, fetchRedPacketOfficial } from 'slices/envelope'
// import withLogout from 'hoc/withLogout'
import { copyTextToClipboard, removeLocalCache } from 'utils'
import { CenterFlex, BetweenFlex, StartFlex, Text, Img } from 'components/El'
import Avatar from 'components/Avatar'
import Icon2 from 'components/IconFont2'
import { CURRENCY_UNIT, CURRENCY_BALANCE, CURRENCY_C_FLOW_BALANCE } from 'enum'
import CurrencyIcon from 'components/CurrencyIcon'
import { setShowModal } from 'slices/ui'
import useSecurityScore from 'hooks/useSecurityScore'
import useStartBehavior from 'hooks/useStartBehavior'
import useService from 'hooks/useService'
import { useFixedRate } from 'hooks/useFixedRate'

const IMAGES = {
  // 充值
  deposit: require('assets/user/home/deposit.png'),
  // 提现
  withdraw: require('assets/user/home/withdraw.png'),
  // 兑换中心
  exchange: require('assets/user/home/redemptionCenter.png'),
  // 发红包
  redEnvelope: require('assets/user/home/redEnvelope.png'),
  // 能量租赁
  energyRental: require('assets/user/home/energyRental.png'),
  // 佣金转余额
  transferCommissionToBalance: require('assets/user/home/transferCommissionToBalance.png'),
  // 分享赚钱
  share: require('assets/user/home/share.png'),
  // 账户设置
  accountSetting: require('assets/user/home/accountSetting.png'),
  // 账变明细
  fundDetails: require('assets/user/home/fundDetails.png'),
  // 投注记录
  betRecord: require('assets/user/home/betRecord.png'),
  // 购买虚拟币
  buyVirtualCurrency: require('assets/user/home/buyVirtualCurrency.png'),
  // 帮助中心
  helpCenter: require('assets/user/home/helpCenter.png'),
  // 相关下载
  aboutInstall: require('assets/user/home/aboutInstall.png'),
  // 联系客服
  customerService: require('assets/user/home/customerService.png')
}
const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  padding: 0 0 60px;
  overflow: hidden;
  background: #f6f9fe;
`
const RedButton = styled(CenterFlex)`
  position: relative;
  width: 80px;
  height: 32px;
  border-radius: 4px;
  background-color: #fff;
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
const Info = () => {
  const { t } = useTranslation()
  const user = useSelector(state => state.user)
  const { username, id, address } = user
  const [visible] = useState(false)
  const hiddenAddress = useMemo(() => {
    return address?.replace(/^(.{6}).+(.{6})$/, '$1******$2')
  }, [address])
  const { startAccountManage } = useStartBehavior()
  // const dispatch = useDispatch()
  return (
    <CenterFlex justifyContent="flex-start" height="auto" padding="15px 12px">
      <Avatar />
      <BetweenFlex flex="1">
        <CenterFlex flexDirection="column" height="auto" ml="10px" width="auto">
          <CenterFlex height="auto" justifyContent="flex-start">
            <Text
              fontSize="16px"
              color="#ffffff"
              fontWeight="600"
              lineHeight="20px"
            >
              {username}
            </Text>
            <Text
              fontSize="12px"
              color="#f9f9f9"
              lineHeight="20px"
              ml="5px"
              onClick={() => {
                copyTextToClipboard(id)
                Toast.success(t('复制成功'), 1)
              }}
            >
              ( ID：{id})
            </Text>
          </CenterFlex>
          {address ? (
            <CenterFlex height="auto" justifyContent="flex-start" mt="8px">
              <Text fontSize="11px" color="#f9f9f9">
                {visible ? address : hiddenAddress}
              </Text>
            </CenterFlex>
          ) : (
            <CenterFlex height="auto" justifyContent="flex-start" mt="8px">
              <Text fontSize="11px" color="#f9f9f9">
                TRC20{t('地址')}
              </Text>
              <CenterFlex
                width="auto"
                ml="5px"
                onClick={() => {
                  startAccountManage()
                }}
              >
                <Text fontSize="11px" color="#ffff23" mr="2px">
                  {t('未绑定')}
                </Text>
              </CenterFlex>
            </CenterFlex>
          )}
        </CenterFlex>
        {!address && (
          <RedButton
            onClick={() => {
              startAccountManage()
            }}
          >
            <Icon2
              className={'icon-bddz'}
              color="#5180f6"
              style={{ fontSize: 10 }}
            />
            <Text color="active" fontSize="12px" ml="4px">
              {t('绑定地址')}
            </Text>
          </RedButton>
        )}
      </BetweenFlex>
    </CenterFlex>
  )
}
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
const Assets = ({ showBalance, setShowBalance, fetchInfo }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { account, account_c, refreshLoading } = useSelector(
    state => state.user
  )
  const { exchangeBalance = {} } = useSelector(state => state.hash)
  const { c_ug_ex_enable, u_cg_ex_enable } = exchangeBalance || {}
  const { currency, walletType } = useSelector(state => state.wallet)
  const { filteredCurrencyUnit } = useFixedRate()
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
            style={{ fontSize: 10, marginLeft: 12 }}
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
      <BetweenFlex
        height="auto"
        flexDirection="column"
        borderRadius="8px"
        padding="0 10px 10px 10px"
      >
        <BetweenFlex height="32px">
          <CenterFlex
            style={{
              width: walletType === 'balance' ? 65 : 110
            }}
          >
            <Text color="#909fbb" fontSize="12px">
              {t('币种')}
            </Text>
          </CenterFlex>
          <CenterFlex style={{ flex: 1 }}>
            <Text color="#909fbb" fontSize="12px">
              {t(walletType === 'balance' ? '钱包余额' : '钱包余额')}
            </Text>
          </CenterFlex>
          <CenterFlex style={{ flex: 1 }}>
            <Text color="#909fbb" fontSize="12px">
              {t(walletType === 'balance' ? '佣金余额' : '操作')}
            </Text>
          </CenterFlex>
        </BetweenFlex>
        {data.map((s, i) => {
          return (
            <BetweenFlex
              key={s.currency}
              height="40px"
              onClick={() => {
                dispatch(setCurrency(s.currency))
                dispatch(fetchRedPacketAmount({ currency: s.currency })).catch(
                  console.warn
                )
              }}
              style={
                s.active
                  ? {
                      borderRadius: 8,
                      backgroundImage:
                        'linear-gradient(to bottom, #7fc0fb, #4088f4)'
                    }
                  : {}
              }
            >
              <StartFlex
                style={{
                  width: walletType === 'balance' ? 65 : 110,
                  paddingLeft: 6
                }}
              >
                <CurrencyIcon type={s.currency} width="16px" height="auto" />
                <Text
                  color={s.active ? '#fff' : '#575e71'}
                  fontSize="14px"
                  ml="6px"
                >
                  {s.unit}
                </Text>
              </StartFlex>
              <CenterFlex style={{ flex: 1 }}>
                <Text
                  color={s.active ? '#fff' : '#5180f6'}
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
              </CenterFlex>
              <CenterFlex style={{ flex: 1, position: 'relative' }}>
                {walletType === 'balance' ? (
                  <>
                    <Text
                      color={s.active ? '#fff' : '#5180f6'}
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
                    {s.active && (
                      <Icon2
                        className={'icon-xz1'}
                        color="#fff"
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
                  </>
                ) : (
                  <StartFlex style={{ gap: '8px', padding: '0 8px' }}>
                    <CenterFlex
                      borderRadius="4px"
                      height="auto"
                      style={{
                        cursor: 'pointer',
                        borderColor: s.active ? '#e4efff' : '#5180f6',
                        borderWidth: '1px',
                        borderStyle: 'solid',
                        background: 'transparent'
                      }}
                      onClick={e => {
                        e.stopPropagation()
                        // 存入操作
                        console.log('存入', s.currency)
                        navigate(`/user/fixed_rate_wallet?tabIndex=Deposit`)
                      }}
                    >
                      <Text
                        color={s.active ? '#fff' : '#5180f6'}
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
                        borderColor: s.active ? '#e4efff' : '#5180f6',
                        borderWidth: '1px',
                        borderStyle: 'solid',
                        background: 'transparent'
                      }}
                      onClick={e => {
                        e.stopPropagation()
                        navigate(`/user/fixed_rate_wallet?tabIndex=TakeOut`)
                        // 取出操作
                        console.log('取出', s.currency)
                      }}
                    >
                      <Text
                        color={s.active ? '#fff' : '#5180f6'}
                        fontSize="12px"
                      >
                        {t('取出')}
                      </Text>
                    </CenterFlex>
                    {s.active && (
                      <Icon2
                        className={'icon-xz1'}
                        color="#fff"
                        style={{ fontSize: 14 }}
                        onClick={e => {
                          e.stopPropagation()
                          setShowBalance(!showBalance)
                        }}
                      />
                    )}
                  </StartFlex>
                )}
              </CenterFlex>
            </BetweenFlex>
          )
        })}
      </BetweenFlex>
    </StartFlex>
  )
}

const Funds = ({ fetchInfo, showBalance, setShowBalance }) => {
  // const { t } = useTranslation()
  // const user = useSelector(state => state.user)
  // const { currency } = useSelector(state => state.wallet)
  // const { account, account_c, refreshLoading } = user
  // const balance = account[CURRENCY_BALANCE[currency]] || 0
  // const commissionBalance = account_c?.[CURRENCY_C_FLOW_BALANCE[currency]] || 0
  return (
    <BetweenFlex
      height="auto"
      flexDirection="column"
      padding="0 15px 15px 15px"
    >
      <Assets
        showBalance={showBalance}
        setShowBalance={setShowBalance}
        fetchInfo={fetchInfo}
      />
    </BetweenFlex>
  )
}
const FundButton = ({ fetchInfo, showBalance, setShowBalance }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { loading } = useSelector(state => state.games)
  const { startWithdraw } = useStartBehavior()
  const data = [
    {
      label: '充值',
      path: '/user/recharge',

      icon: 'icon-chongzhi1',
      img: IMAGES.deposit,
      color: '#24b3a2',
      size: 18
    },
    {
      label: '提现',
      img: IMAGES.withdraw,
      color: '#5180f6',
      size: 20
    }
  ]
  const handleClick = path => {
    navigate(path)
  }

  return (
    <BetweenFlex
      height="auto"
      style={{
        gap: '10px'
      }}
    >
      {data.map((s, i) => {
        return (
          <CenterFlex
            key={i}
            borderRadius="8px"
            bg="#fff"
            box-shadow="0 0 12px 0 #cfdff0;"
            style={{
              boxShadow: '0px 0px 12px 0px rgba(207, 223, 240, 1)',
              gap: '5px',
              padding: '10px 0'
            }}
            onClick={() => {
              if (s.path) {
                handleClick(s.path)
              } else if (s.label === '提现') {
                startWithdraw()
              } else if (s.label === '闪回') {
                !loading &&
                  dispatch(fetchTransferIn())
                    .then(res => {
                      Toast.success(t('操作成功'), 1.5)
                    })
                    .catch(error => {
                      Toast.fail(error.toString() || '未知错误', 1.5)
                    })
              }
            }}
          >
            <Img src={s.img} width="24px" height="auto" />
            {/* <Img src={s.logo} width="16px" height="auto" /> */}
            <Text color="#575e71" fontSize="14px" ml="4px">
              {t(s.label)}
            </Text>
          </CenterFlex>
        )
      })}
    </BetweenFlex>
  )
}
const Menus = () => {
  const { t } = useTranslation()
  const { data_security_lock = {} } = useSelector(state => state.user)
  const { locked } = data_security_lock
  const {
    email_confirmed,
    wp_confirmed,
    address
    // address_confirmed,
  } = useSelector(state => state.user)

  // 使用安全分数hooks
  const { uncompletedCount } = useSecurityScore()
  const notBoundCountTotal = [email_confirmed, wp_confirmed, address].reduce(
    (pre, cur) => pre + (!Boolean(cur) ? 1 : 0),
    uncompletedCount
  )
  const { handleOpenServiceModel } = useService()
  const data = [
    {
      label: '分享赚钱',
      img: IMAGES.share,
      path: '/user/promote?tabIndex=Links'
    },
    {
      label: '账户设置',
      img: IMAGES.accountSetting,
      path: '/user/safety',
      num: notBoundCountTotal
    },
    !locked && {
      label: '账变明细',
      img: IMAGES.fundDetails,
      path: '/user/fund_details?tabIndex=withdrawal'
    },
    !locked && {
      label: '投注记录',
      path: '/user/betRecord',
      img: IMAGES.betRecord,
      handleClick: () => {
        window.sessionStorage.removeItem('DATE_DR')
        window.sessionStorage.removeItem('CUSTOM_DATE_DR')
      }
    },
    {
      label: '购买虚拟币',
      path: '/help/related_software_download?tab=exchange',
      img: IMAGES.buyVirtualCurrency
    },
    {
      label: '帮助中心',
      path: '/help/home',
      img: IMAGES.helpCenter
    },
    {
      label: '相关下载',
      path: '/help/related_software_download',
      img: IMAGES.aboutInstall
    },
    {
      label: '联系客服',
      img: IMAGES.customerService,
      handleClick: () => {
        handleOpenServiceModel()
      }
    }
  ].filter(Boolean)
  return (
    <StartFlex mt="10px" flexDirection="column" height="auto">
      <StartFlex
        flexWrap="wrap"
        boxShadow="0 0 12px 0 #cfdff0"
        bg="#fff"
        height="auto"
        borderRadius="8px"
        padding="5px"
      >
        {data.map((s, i) => {
          return (
            <CenterFlex
              key={i}
              height="auto"
              width="24%"
              margin="10px 0"
              flexDirection="column"
              style={{
                position: 'relative'
              }}
              onClick={() => {
                s.handleClick && s.handleClick()
                s.path && navigate(s.path)
              }}
            >
              <Img src={s.img} width="auto" height="30px" />
              <Text color="#575e71" fontSize="14px" mt="4px">
                {t(s.label)}
              </Text>
              {Boolean(s.num) && (
                <CenterFlex
                  width="14px"
                  height="14px"
                  borderRadius="50%"
                  bg="#ff3636"
                  color="#fff"
                  fontSize="10px"
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: 0,
                    transform: ' translateX(50%)'
                  }}
                >
                  {s.num}
                </CenterFlex>
              )}
              {Boolean(s.tag) && (
                <CenterFlex
                  width="30px"
                  height="14px"
                  borderRadius="7px"
                  bg="#ff3636"
                  color="#fff"
                  fontSize="10px"
                  style={{
                    position: 'absolute',
                    left: '36%',
                    top: '-1px',
                    transform: ' translateX(50%)'
                  }}
                >
                  {s.tag}
                </CenterFlex>
              )}
            </CenterFlex>
          )
        })}
      </StartFlex>
    </StartFlex>
  )
}

const EnvelopeCard = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { startEnergyRental } = useStartBehavior()
  const data = [
    {
      label: '发红包',
      img: IMAGES.redEnvelope,
      handleClick: () => {
        dispatch(
          setShowModal({
            type: 'SecurityLockTips',
            extra: {
              current: '发红包',
              affterSuccess: () => {
                navigate(`/user/envelope?tabIndex=EnvelopeForm`)
              }
            }
          })
        )
      }
    },
    {
      label: '能量租赁',
      img: IMAGES.energyRental,
      handleClick: () => {
        startEnergyRental()
      }
    },
    {
      label: '佣金转余额',
      img: IMAGES.transferCommissionToBalance,
      handleClick: () => {
        navigate('/user/transfer')
      }
    },
    {
      label: '兑换中心',
      img: IMAGES.exchange,
      handleClick: () => {
        navigate('/exchange')
      }
    }
  ]
  return (
    <StartFlex flexDirection="column" height="auto">
      <BetweenFlex mt="10px" bg="transparent" height="auto">
        <StartFlex
          height="auto"
          boxShadow="0 0 8px 0 #cfdff0"
          borderRadius="8px"
          bg={'#fff'}
          style={{ position: 'relative' }}
        >
          {data.map((s, i) => {
            return (
              <CenterFlex
                key={i}
                height="auto"
                width="24%"
                margin="10px 0"
                flexDirection="column"
                style={{
                  position: 'relative'
                }}
                onClick={() => {
                  s.handleClick && s.handleClick()
                  s.path && navigate(s.path)
                }}
              >
                <Img src={s.img} width="auto" height="30px" />
                <Text color="#575e71" fontSize="14px" mt="4px">
                  {t(s.label)}
                </Text>
                {Boolean(s.num) && (
                  <CenterFlex
                    width="14px"
                    height="14px"
                    borderRadius="50%"
                    bg="#ff3636"
                    color="#fff"
                    fontSize="10px"
                    style={{
                      position: 'absolute',
                      left: '50%',
                      top: 0,
                      transform: ' translateX(50%)'
                    }}
                  >
                    {s.num}
                  </CenterFlex>
                )}
                {Boolean(s.tag) && (
                  <CenterFlex
                    width="30px"
                    height="14px"
                    borderRadius="7px"
                    bg="#ff3636"
                    color="#fff"
                    fontSize="10px"
                    style={{
                      position: 'absolute',
                      left: '36%',
                      top: '-1px',
                      transform: ' translateX(50%)'
                    }}
                  >
                    {s.tag}
                  </CenterFlex>
                )}
              </CenterFlex>
            )
          })}
        </StartFlex>
      </BetweenFlex>
    </StartFlex>
  )
}

export default () => {
  const dispatch = useDispatch()
  const location = useLocation()
  const { currency } = useSelector(state => state.wallet)
  const isTgLogin = location?.state?.isTgLogin || false
  const fetchInfo = useCallback(() => {
    dispatch(profile())
      .then(data => {
        if (isTgLogin && data && !data.address) {
          dispatch(
            setShowModal({
              type: 'UnBindingAddress',
              extra: {
                entrance: 'register',
                noSecurityPassword: !data?.wp_confirmed
              }
            })
          )
        }
      })
      .catch(console.warn)

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch])
  useEffect(() => {
    dispatch(getCards()).catch(console.warn)
    dispatch(fetchRedPacketAmount({ currency })).catch(console.warn)
    dispatch(fetchRedPacketOfficial()).catch(console.warn)
  }, [currency, dispatch])
  useEffect(() => {
    fetchInfo()
    removeLocalCache('tfa_key')
  }, [fetchInfo])

  const [showBalance, setShowBalance] = useState(true)
  return (
    <Layout>
      <StartFlex
        flexDirection="column"
        borderBottomLeftRadius="12px"
        borderBottomRightRadius="12px"
        style={{
          background: 'linear-gradient(to bottom, #7fc0fb 0%, #4088f4 100%)'
        }}
      >
        <Info />
        <Funds
          fetchInfo={fetchInfo}
          showBalance={showBalance}
          setShowBalance={setShowBalance}
        />
      </StartFlex>
      <StartFlex height="auto" px="16px" mt="10px">
        <FundButton
          fetchInfo={fetchInfo}
          showBalance={showBalance}
          setShowBalance={setShowBalance}
        />
      </StartFlex>
      <StartFlex flexDirection="column" height="auto" padding="0 15px">
        <EnvelopeCard />
        <Menus />
      </StartFlex>
    </Layout>
  )
}
