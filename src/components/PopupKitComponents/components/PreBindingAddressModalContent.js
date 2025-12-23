import React, { useState, useCallback, useRef } from 'react'
import styled from 'styled-components'
import { Toast } from 'antd-mobile'
import { navigate } from '@reach/router'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import Countdown from 'react-countdown'
import { checkTransferVerifyAddressPre, bindAddress } from 'slices/user'
import { getCards } from 'slices/cards'
import { setShowModal } from 'slices/ui'
import {
  Flex,
  StartFlex,
  CenterFlex,
  BetweenFlex,
  Text,
  Img
} from 'components/El'
import MessageModel from 'components/MessageModel'
import SecurityPassword from './SecurityPassword'

const supportIcon = require('assets/icons/support.png')
const unsupportedIcon = require('assets/icons/unsupported.png')
const wallets = [
  {
    name: 'imToken',
    link: 'https://token.im/',
    logo: require('assets/wallet/logo/imToken.png')
  },
  {
    name: '欧易WEB3.0',
    link: 'https://www.okx.com/',
    logo: require('assets/wallet/logo/okx.png')
  },
  {
    name: 'Tronlink',
    link: 'https://www.tronlink.org/',
    logo: require('assets/wallet/logo/tronlink.png')
  },
  {
    name: 'Ownbit',
    link: 'https://ownbit.io/zh/bitcoin-multisig-wallet/',
    logo: require('assets/wallet/logo/ownbit.png')
  },
  {
    name: 'Trust',
    link: 'https://web3-trusthk.org/',
    logo: require('assets/wallet/logo/trust.png')
  },
  {
    name: '比特派',
    link: 'https://bitpie.com/',
    logo: require('assets/wallet/logo/bitpie.png')
  },
  {
    name: 'TokenPocket',
    link: 'https://www.tokenpocket.pro',
    logo: require('assets/wallet/logo/tokenPocket.png')
  },
  {
    name: 'Ledger',
    link: 'https://www.ledger.com/',
    logo: require('assets/wallet/logo/ledger.png')
  },
  {
    name: 'Metamask',
    link: 'https://metamask.io/zh-CN/',
    logo: require('assets/wallet/logo/metamask.png')
  }
]

const unWallets = [
  {
    name: '火币',
    link: '',
    logo: require('assets/wallet/logo/hb.png')
  },
  {
    name: '欧易',
    link: '',
    logo: require('assets/wallet/logo/okx.png')
  },
  {
    name: '币安',
    link: '',
    logo: require('assets/wallet/logo/bian.png')
  },
  {
    name: 'Upbit',
    link: '',
    logo: require('assets/wallet/logo/upbit.png')
  },
  {
    name: 'Bybit',
    link: '',
    logo: require('assets/wallet/logo/bybit.png')
  },
  {
    name: 'Kraken',
    link: '',
    logo: require('assets/wallet/logo/kraken.png')
  },
  {
    name: 'OKpay',
    link: '',
    logo: require('assets/wallet/logo/oKpay.png')
  },
  {
    name: 'Gate.io',
    link: '',
    logo: require('assets/wallet/logo/gateio.png')
  },
  {
    name: 'Bitfinex',
    link: '',
    logo: require('assets/wallet/logo/bitfinex.png')
  }
]

const ScrollView = styled(Flex)`
  flex-direction: column;
  height: auto;
  max-height: 60vh;
  overflow-y: auto;
  overflow-x: hidden;
`

const ListBox = styled(BetweenFlex)`
  flex-wrap: wrap;
  height: auto;
  margin-top: 10px;
`
const ListItem = styled(CenterFlex)`
  width: 32.6%;
  height: 36px;
  margin-bottom: 5px;
  border-radius: 8px;
  background-color: #f6f9fe;
`

const ListContent = ({ wallets }) => {
  const { t } = useTranslation()
  return (
    <ListBox height="auto">
      {wallets.map((wallet, index) => (
        <ListItem
          key={index.toString()}
          onClick={() => {
            if (wallet.link) {
              window._open(wallet.link, '_blank')
            }
          }}
        >
          <Img src={wallet.logo} width="20px" height="20px" />
          <Text color="#575e71" fontSize="12px" lineHeight="20px" ml="3px">
            {t(wallet.name)}
          </Text>
        </ListItem>
      ))}
    </ListBox>
  )
}

const ButtonContent = ({
  extra,
  isCheckAddress,
  handleOk,
  onShowModel,
  hideClick
}) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { address } = useSelector(state => state.user)
  const {
    entrance,
    fromVerifyCode,
    filledAddress,
    noSecurityPassword,
    wp_password,
    directClose = false
  } = extra
  const timeCount = useRef(5000)
  const handleNext = useCallback(() => {
    if (directClose) {
      // 直接关闭弹框
      hideClick && hideClick()
      return
    }

    if (noSecurityPassword || wp_password) {
      handleOk()
    } else {
      onShowModel(true)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [noSecurityPassword, directClose, hideClick])

  if (isCheckAddress) {
    return (
      <BetweenFlex flexDirection="column" height="auto" mt="10px">
        <CenterFlex
          bg="active"
          borderRadius="8px"
          width="100%"
          height="40px"
          onClick={() => handleNext()}
        >
          <Text color="#fff" fontSize="14px">
            {t('去验证')}
          </Text>
        </CenterFlex>
        <CenterFlex
          color="#aab7cf"
          fontSize="12px"
          width="100%"
          mt="10px"
          onClick={() => {
            hideClick && hideClick()
          }}
        >
          {t('暂不验证')}
        </CenterFlex>
      </BetweenFlex>
    )
  } else {
    return (
      <BetweenFlex height="40px" mt="10px">
        {[
          'register',
          'reset_wp',
          'google_authenticator',
          'withdrawal',
          'dangerous',
          'change_old_password',
          'change_password'
        ].includes(entrance) &&
          !address &&
          !filledAddress &&
          !fromVerifyCode && (
            <CenterFlex
              color="active"
              fontSize="14px"
              bg="#e1f1ff"
              borderRadius="8px"
              width="48%"
              onClick={() => {
                dispatch(
                  setShowModal({
                    type: 'UnBindingAddress',
                    extra: { ...extra }
                  })
                )
              }}
            >
              {t('更换地址验证')}
            </CenterFlex>
          )}
        {fromVerifyCode && (
          <CenterFlex
            color="active"
            fontSize="14px"
            bg="#e1f1ff"
            borderRadius="8px"
            width="48%"
            onClick={() => {
              dispatch(
                setShowModal({
                  type: 'UnBindingAddress',
                  extra: { ...extra, activeTab: '验证地址' }
                })
              )
            }}
          >
            {t('返回验证')}
          </CenterFlex>
        )}
        <Countdown
          date={Date.now() + timeCount.current}
          onComplete={() => {}}
          renderer={time => {
            const { seconds } = time
            return (
              <CenterFlex
                fontSize="14px"
                bg={seconds > 0 ? '#e1f1ff' : 'active'}
                borderRadius="8px"
                width={
                  ([
                    'register',
                    'reset_wp',
                    'google_authenticator',
                    'withdrawal',
                    'dangerous',
                    'change_old_password',
                    'change_password'
                  ].includes(entrance) &&
                    !address &&
                    !filledAddress) ||
                  fromVerifyCode
                    ? '48%'
                    : '100%'
                }
                onClick={() => {
                  if (seconds > 0) return
                  timeCount.current = 0
                  handleNext()
                }}
              >
                <Text color={seconds > 0 ? 'active' : '#fff'} fontSize="14px">
                  {seconds > 0 ? t(`我已知晓(${seconds}秒)`) : t('我已知晓')}
                </Text>
              </CenterFlex>
            )
          }}
        />
      </BetweenFlex>
    )
  }
}

const UnBindingAddressContent = props => {
  const { t } = useTranslation()
  return (
    <>
      <Flex height="auto">
        <Text color="#575e71" fontSize="13px" lineHeight="18px">
          {t('使用去中心化冷钱包地址才能后续用于验证，')}
          <Text color="#ff3636" fontSize="13px" lineHeight="18px">
            {t('交易所热钱包无法进行验证')}
          </Text>
        </Text>
      </Flex>
      <ScrollView>
        <Flex height="auto" mt="5px">
          <Img src={supportIcon} width="16px" height="16px" />
          <Text color="#575e71" fontSize="13px" lineHeight="16px" ml="4px">
            {t('本站支持绑定但不限于以下类型的TRC20协议钱包地址：')}
          </Text>
        </Flex>
        <ListContent wallets={wallets} />
        <Flex height="auto" mt="5px">
          <Img src={unsupportedIcon} width="16px" height="16px" />
          <Text color="#ff3636" fontSize="13px" lineHeight="16px" ml="4px">
            {t('本站不支持绑定绑定如下交易所类型的TRC20协议钱包地址：')}
          </Text>
        </Flex>
        <ListContent wallets={unWallets} {...props} />
      </ScrollView>
    </>
  )
}
const ExchangeTransferContent = props => {
  const { t } = useTranslation()
  return (
    <>
      <Flex height="auto">
        <Text color="#575e71" fontSize="13px" lineHeight="18px">
          {t('请确认您转账的地址是')}
          <Text
            color="#24b3a2"
            fontWeight="600"
            fontSize="13px"
            lineHeight="18px"
          >
            [{t('去中心化钱包')}]USDT-TRC20{t('地址')}
          </Text>
          ,
          <Text color="#ff3636" fontSize="13px" lineHeight="18px">
            {t('交易所热钱包无法进行到账')}
          </Text>
        </Text>
      </Flex>
      <ScrollView>
        <Flex height="auto" mt="5px">
          <Img src={supportIcon} width="16px" height="16px" />
          <Text color="#575e71" fontSize="13px" lineHeight="16px" ml="4px">
            {t('本站支持绑定但不限于以下类型的TRC20协议钱包地址：')}
          </Text>
        </Flex>
        <ListContent wallets={wallets} />
        <Flex height="auto" mt="5px">
          <Img src={unsupportedIcon} width="16px" height="16px" />
          <Text color="#ff3636" fontSize="13px" lineHeight="16px" ml="4px">
            {t('本站不支持使用如下交易所类型的TRC20协议钱包地址进行转账兑换：')}
          </Text>
        </Flex>
        <ListContent wallets={unWallets} {...props} />
      </ScrollView>
    </>
  )
}

const UnCheckAddressContent = () => {
  const { t } = useTranslation()
  return (
    <Flex height="auto">
      <Text color="#ff3636" fontSize="13px" lineHeight="18px">
        {t('检测到您账号的地址未验证，')}
        <Text color="#575e71" fontSize="13px" lineHeight="18px">
          {t('请验证您的地址后重新操作！')}
        </Text>
      </Text>
    </Flex>
  )
}

const PreBindingAddressModalContent = props => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { hideClick, extra } = props
  const {
    entrance,
    values,
    verifyType,
    fromVerifyCode,
    filledAddress,
    isDirectBinding,
    isVerifyAddress,
    title
  } = extra
  const [visible, setVisible] = useState(false)
  const handleOk = useCallback(
    (wp_password = '') => {
      if (fromVerifyCode || isDirectBinding) {
        // 在验证地址二维码弹窗选择跳过验证，直接绑定地址, 调绑定地址去绑定
        const params = {
          address: values.address ? values.address.trim() : ''
        }
        if (wp_password || extra?.wp_password) {
          params.wp_password = wp_password || extra?.wp_password || null
        }
        dispatch(bindAddress(params))
          .then(res => {
            dispatch(getCards())
              .then(res => {
                Toast.success('绑定成功', 1.5)
                navigate('/user/accountForm', {
                  replace: true,
                  state: {
                    state: { accountName: 'TRC20' },
                    backPath: '/user/home'
                  }
                })
                hideClick && hideClick()
              })
              .catch(error => {
                hideClick && hideClick()
              })
          })
          .catch(error => {
            if (error?.code === 40039) {
              dispatch(
                setShowModal({
                  type: 'Code40039Modal',
                  extra: { address: values.address }
                })
              )
            } else if (error?.code === 40038) {
              dispatch(
                setShowModal({
                  type: 'Code40038Modal',
                  extra: { address: values.address }
                })
              )
            } else {
              error && Toast.fail(error.message, 2)
            }
          })
      } else {
        if (verifyType === 'binding') {
          // 选择跳过验证，直接绑定地址
          dispatch(
            setShowModal({
              type: 'Authentication',
              extra: { ...extra, wp_password }
            })
          )
        } else {
          // 选择我已知晓，去验证地址
          if ((entrance === 'register' && filledAddress) || isVerifyAddress) {
            dispatch(
              setShowModal({
                type: 'UnBindingAddress',
                extra: {
                  ...extra
                  // hideTitleTag: true, // 隐藏弹窗标题tag
                  // title: '验证地址',
                  // hideTab: true,
                  // activeTab: '验证地址'
                }
              })
            )
          } else {
            dispatch(
              checkTransferVerifyAddressPre({ address: values.address.trim() })
            )
              .then(res => {
                dispatch(
                  setShowModal({
                    type: 'UnBindingAddress',
                    extra: {
                      ...extra,
                      wp_password: wp_password || extra?.wp_password || '',
                      hideTitleTag: [
                        'reset_wp',
                        'google_authenticator',
                        'withdrawal',
                        'dangerous',
                        'change_old_password',
                        'change_password'
                      ].includes(entrance), // 隐藏弹窗标题tag
                      title: !filledAddress ? '验证地址' : '',
                      hideTab: !filledAddress,
                      activeTab: filledAddress ? '绑定地址' : '验证地址'
                    }
                  })
                )
              })
              .catch(error => {
                if (error?.code === 40039) {
                  dispatch(
                    setShowModal({
                      type: 'Code40039Modal',
                      extra: { address: values.address }
                    })
                  )
                } else if (error?.code === 40038) {
                  dispatch(
                    setShowModal({
                      type: 'Code40038Modal',
                      extra: { address: values.address }
                    })
                  )
                } else {
                  error && Toast.fail(error.message, 2)
                }
              })
          }
        }
      }

      // eslint-disable-next-line react-hooks/exhaustive-deps
    },
    [
      dispatch,
      entrance,
      extra,
      filledAddress,
      fromVerifyCode,
      hideClick,
      isDirectBinding,
      isVerifyAddress,
      values.address,
      verifyType
    ]
  )
  // const isCheckAddress =
  //   isVerifyAddress ||
  //   (address &&
  //     !address_confirmed &&
  //     [
  //       'reset_wp',
  //       'google_authenticator',
  //       'withdrawal',
  //       'dangerous',
  //       'change_old_password',
  //       'change_password'
  //     ].includes(entrance))
  const isCheckAddress = false
  return (
    <StartFlex flexDirection="column" bg="#fff" padding="16px">
      {title === '转账兑换前必读' ? (
        <ExchangeTransferContent {...props} />
      ) : isCheckAddress ? (
        <UnCheckAddressContent />
      ) : (
        <UnBindingAddressContent {...props} />
      )}
      <ButtonContent
        {...props}
        isCheckAddress={isCheckAddress}
        handleOk={handleOk}
        onShowModel={flag => setVisible(flag)}
      />
      {visible && (
        <MessageModel
          mask={visible}
          model={visible}
          title={t('资金密码验证')}
          buttonShow={false}
          isCheckAddress={true}
          Contents={SecurityPassword}
          hideMaskClick={() => {
            setVisible(false)
          }}
          hideClick={() => {
            setVisible(false)
          }}
          onClose={wp_password => {
            handleOk(wp_password)
          }}
          style={{
            height: 'auto',
            width: '88%',
            background: '#fff'
          }}
        />
      )}
    </StartFlex>
  )
}

export default PreBindingAddressModalContent
