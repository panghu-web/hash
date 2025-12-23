import React, { useState, useEffect, useMemo, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import styled from 'styled-components'
import { Toast, Icon } from 'antd-mobile'
import { navigate, useLocation } from '@reach/router'
import { profile } from 'slices/user'
import { setCurrency } from 'slices/wallet'
import { getCards } from 'slices/cards'
import { fetchTransferIn } from 'slices/games'
import { fetchRedPacketAmount, fetchRedPacketOfficial } from 'slices/envelope'
// import withLogout from 'hoc/withLogout'
import useCheckBinding from 'hooks/useCheckBinding'
import useTgGroup from 'hooks/useTgGroup'
import { copyTextToClipboard, removeLocalCache } from 'utils'
import {
  Flex,
  CenterFlex,
  BetweenFlex,
  StartFlex,
  Text,
  Img
} from 'components/El'
import Avatar from 'components/Avatar'
import Icon2 from 'components/IconFont2'
import { CurrentWallet } from 'components/Custom'
import { CURRENCY_UNIT, CURRENCY_BALANCE, CURRENCY_C_FLOW_BALANCE } from 'enum'
import CurrencyIcon from 'components/CurrencyIcon'
import { setShowModal } from 'slices/ui'
import useStartBehavior from 'hooks/useStartBehavior'

const tagBg = require('assets/envelope/tag_icon.png')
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
  /* &::before {
    content: '红包';
    position: absolute;
    right: 0;
    top: -10px;
    width: 30px;
    height: 24px;
    line-height: 16px;
    color: #fff;
    font-size: 10px;
    text-align: center;
    background-image: url("${tagBg}");
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
    z-index: 1;
  } */
`

const Info = () => {
  const { t } = useTranslation()
  const user = useSelector(state => state.user)
  const { username, id, address, address_confirmed } = user
  const [visible, setVisible] = useState(false)
  const hiddenAddress = useMemo(() => {
    return address?.replace(/^(.{6}).+(.{6})$/, '$1******$2')
  }, [address])
  const { handleCheckBindingWp } = useCheckBinding()
  const { startAccountManage } = useStartBehavior()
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
              ( ID：{id}
              <Icon2
                className={'icon-copy'}
                color="#f9f9f9"
                style={{ fontSize: 10, marginLeft: 2 }}
              />
              )
            </Text>
          </CenterFlex>
          {address ? (
            <CenterFlex height="auto" justifyContent="flex-start" mt="8px">
              <Text fontSize="11px" color="#f9f9f9">
                {visible ? address : hiddenAddress}
              </Text>
              <Icon2
                className={'icon-copy'}
                color="#f9f9f9"
                style={{ fontSize: 10, marginLeft: 5 }}
                onClick={() => {
                  copyTextToClipboard(address)
                  Toast.success(t('复制成功'), 1)
                }}
              />
              <Icon2
                className={visible ? 'icon-yc' : 'icon-xs'}
                color="#f9f9f9"
                style={{ fontSize: 10, marginLeft: 5 }}
                onClick={() => setVisible(!visible)}
              />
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
                  handleCheckBindingWp(() => {
                    // navigate('/user/set_address')
                    navigate('user/accountForm')
                  })
                }}
              >
                <Text fontSize="11px" color="#ffff23" mr="2px">
                  {t('未绑定')}
                </Text>
              </CenterFlex>
            </CenterFlex>
          )}
        </CenterFlex>
        {(!address || (address && !address_confirmed)) && (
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
              {!address ? t('绑定地址') : t('验证地址')}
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
  const { currency } = useSelector(state => state.wallet)
  const data = Object.keys(CURRENCY_UNIT).map(s => ({
    unit: CURRENCY_UNIT[s],
    balance: account ? account[CURRENCY_BALANCE[s]] || 0 : 0,
    commissionBalance: account_c
      ? account_c[CURRENCY_C_FLOW_BALANCE[s]] || 0
      : 0,
    currency: Number(s),
    active: Number(s) === Number(currency)
  }))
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
        style={{ backgroundImage: 'linear-gradient(to bottom, #fff, #e4efff)' }}
      >
        <StartFlex height="auto">
          <Text color="#909fbb" fontSize="12px">
            {t('资产总览')}
          </Text>
          <Icon2
            className={'icon-yc'}
            // className={visible ? 'icon-yc' : 'icon-xs'}
            color="#909fbb"
            style={{ fontSize: 10, marginLeft: 8 }}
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
            {t('当前游戏：')}
          </Text>
          <CurrentWallet />
        </StartFlex>
      </BetweenFlex>
      <BetweenFlex
        height="auto"
        flexDirection="column"
        borderRadius="8px"
        padding="0 10px 10px 10px"
      >
        <BetweenFlex height="32px">
          <CenterFlex style={{ width: 65 }}>
            <Text color="#909fbb" fontSize="12px">
              {t('币种')}
            </Text>
          </CenterFlex>
          <CenterFlex style={{ flex: 1 }}>
            <Text color="#909fbb" fontSize="12px">
              {t('钱包余额')}
            </Text>
          </CenterFlex>
          <CenterFlex style={{ flex: 1 }}>
            <Text color="#909fbb" fontSize="12px">
              {t('佣金余额')}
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
              <StartFlex style={{ width: 65, paddingLeft: 6 }}>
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
                    ? s?.balance?.toLocaleString('zh', {
                        maximumFractionDigits: 2,
                        minimumFractionDigits: 2
                      })
                    : '******'}
                </Text>
              </CenterFlex>
              <CenterFlex style={{ flex: 1, position: 'relative' }}>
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
                    style={{ fontSize: 14, position: 'absolute', right: '8px' }}
                    onClick={() => {
                      setShowBalance(!showBalance)
                    }}
                  />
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
  const { handleCheckBinding } = useCheckBinding()
  const data = [
    {
      label: '充值',
      path: '/user/recharge',
      icon: 'icon-chongzhi1',
      color: '#24b3a2',
      size: 18
    },
    {
      label: '提现',
      icon: 'icon-tixian',
      color: '#5180f6',
      size: 20
    },
    {
      label: '兑换',
      path: '/exchange',
      icon: 'icon-duihuan',
      color: '#ef9d23',
      size: 18
    },
    {
      label: '闪回',
      icon: 'icon-Subtract1',
      color: '#bb84d7',
      size: 18
    }
  ]
  const handleClick = path => {
    navigate(path)
  }

  return (
    <BetweenFlex height="36px">
      {data.map((s, i) => {
        return (
          <CenterFlex
            key={i}
            width="23%"
            borderRadius="8px"
            bg="#fff"
            box-shadow="0 0 12px 0 #cfdff0;"
            onClick={() => {
              if (s.path) {
                handleClick(s.path)
              } else if (s.label === '提现') {
                handleCheckBinding(() => {
                  navigate('/user/withdraw')
                })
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
            <Icon2
              className={s.icon}
              color={s.color}
              style={{ fontSize: s.size || 14 }}
            />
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
  const dispatch = useDispatch()
  const { data_security_lock = {} } = useSelector(state => state.user)
  const { locked } = data_security_lock || {}

  const {
    email_confirmed,
    wp_confirmed,
    address,
    address_confirmed,
    two_factor_auth
  } = useSelector(state => state.user)
  const { notBoundCount } = useSelector(state => state.cards)

  const {
    handleCheckBindingWpAndAddress,
    handleOpenBindingAddress
  } = useCheckBinding()
  const notBoundCountTotal = [email_confirmed, wp_confirmed, address].reduce(
    (pre, cur) => pre + (!Boolean(cur) ? 1 : 0),
    notBoundCount
  )
  const data = [
    {
      label: '分享好友',
      path: '/user/promote?tabIndex=Links',
      logo: require('assets/user/fxhy.png')
    },
    {
      label: '谷歌验证',
      logo: require('assets/user/gga.png'),
      tag: 'NEW',
      handleClick: () => {
        handleCheckBindingWpAndAddress(() => {
          if (address && address_confirmed) {
            if (two_factor_auth?.verified_google) {
              dispatch(setShowModal({ type: 'securityPassword' }))
            } else {
              navigate('/user/authenticator')
            }
          } else {
            handleOpenBindingAddress({ entrance: 'google_authenticator' })
          }
        })
      }
    },
    {
      label: '安全中心',
      path: '/user/safety',
      logo: require('assets/user/aqzx.png'),
      num: notBoundCountTotal
    },
    locked && {
      label: '账变明细',
      path: '/user/fund_details?tabIndex=withdrawal',
      logo: require('assets/user/zbmx.png')
    },
    {
      label: '投注记录',
      path: '/gamesTotalRecord',
      logo: require('assets/user/tzjl.png')
    },
    {
      label: '购买虚拟币',
      path: '/help/related_software_download?tab=exchange',
      logo: require('assets/user/gmxnb.png')
    },
    {
      label: '帮助教程',
      path: '/help/home',
      logo: require('assets/user/bzjc.png')
    },
    {
      label: '相关下载',
      path: '/help/related_software_download',
      logo: require('assets/user/xgxz.png')
    }
  ].filter(Boolean)
  return (
    <StartFlex flexDirection="column" height="auto">
      <BetweenFlex height="36px">
        <StartFlex
          pl="6px"
          borderLeft="3px solid #4080ff"
          height="14px"
          fontSize="14px"
          color="#575e71"
          fontWeight="600"
        >
          {t('操作功能')}
        </StartFlex>
      </BetweenFlex>
      <BetweenFlex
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
                s.path && navigate(s.path)
                s.handleClick && s.handleClick()
              }}
            >
              <Img src={s.logo} width="auto" height="40px" />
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
      </BetweenFlex>
    </StartFlex>
  )
}

const EnvelopeCard = () => {
  const { t } = useTranslation()
  const { packetData } = useSelector(state => state.envelope)
  const { gotoTgGroup, red_envelope_center } = useTgGroup()
  return (
    <StartFlex flexDirection="column" height="auto">
      <BetweenFlex height="36px">
        <StartFlex
          pl="6px"
          borderLeft="3px solid #4080ff"
          height="14px"
          fontSize="14px"
          color="#575e71"
          fontWeight="600"
        >
          {t('红包中心')}
        </StartFlex>
      </BetweenFlex>
      <BetweenFlex bg="transparent" height="auto">
        <StartFlex
          height="auto"
          width="48%"
          padding="15px 10px"
          boxShadow="0 0 8px 0 #cfdff0"
          borderRadius="8px"
          bg={'#fff'}
          style={{ position: 'relative' }}
          onClick={() => {
            // handleCheckGoogleAuthenticator(() => {
            navigate(`/user/envelope?tabIndex=EnvelopeForm`)
            // })
          }}
        >
          <Img
            src={require('assets/user/envelope-user.jpg')}
            width="30px"
            height="30px"
            borderRadius="15px"
          />
          <Flex flexDirection="column" ml="8px">
            <Text color="#575e71" fontSize="16px">
              {t('发红包')}
            </Text>
            <Text color="#909fbb" fontSize="10px" mt="4px">
              {t('累计已发')}
              <Text color="#4080ff" fontSize="10px">
                &nbsp;{Math.abs(packetData.red_packet_send_amount) || 0}
              </Text>
            </Text>
          </Flex>
          <div
            style={{
              position: 'absolute',
              right: '10px',
              top: '25px',
              zIndex: '1'
            }}
          >
            <Icon type="right" color="#909fbb" style={{ fontSize: '12px' }} />
          </div>
        </StartFlex>
        {red_envelope_center && (
          <StartFlex
            height="auto"
            width="48%"
            padding="15px 10px"
            boxShadow="0 0 8px 0 #cfdff0"
            borderRadius="8px"
            bg={'#fff'}
            style={{ position: 'relative' }}
            onClick={() => gotoTgGroup()}
          >
            <Img
              src={require('assets/agent/Telegram.png')}
              width="30px"
              height="30px"
              style={{
                borderRadius: 15
              }}
            />
            <Flex flexDirection="column" ml="8px">
              <Text color="#575e71" fontSize="16px">
                {t('加入红包群')}
              </Text>
              <Text color="#909fbb" fontSize="10px" mt="4px">
                {t('每天可领巨额红包')}
              </Text>
            </Flex>
            <div
              style={{
                position: 'absolute',
                right: '10px',
                top: '25px',
                zIndex: '1'
              }}
            >
              <Icon type="right" color="#909fbb" style={{ fontSize: '12px' }} />
            </div>
          </StartFlex>
        )}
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
    dispatch(getCards()).catch(console.warn)
    dispatch(fetchRedPacketAmount({ currency })).catch(console.warn)
    dispatch(fetchRedPacketOfficial()).catch(console.warn)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch])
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
        {/* <Funds
          fetchInfo={fetchInfo}
          showBalance={showBalance}
          setShowBalance={setShowBalance}
        /> */}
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
