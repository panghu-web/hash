import React, {
  useState,
  useRef,
  useContext,
  useEffect,
  useCallback,
  useMemo
} from 'react'
import styled from 'styled-components'
import { navigate } from '@reach/router'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import IconFont from 'components/IconFont'
import { Toast, Switch } from 'antd-mobile'
import { setCurrency } from 'slices/wallet'
import ReactSlider from 'react-slider'
import Countdown from 'react-countdown'
import { QRCodeSVG } from 'qrcode.react'
import { toPng } from 'html-to-image'
import { setVisible, setShowModal, setCopyAddressState } from 'slices/ui'
import MessageModel, { MessageModelBottom } from 'components/MessageModel'
import { AntdModal } from 'components/Custom'
import {
  SecurityPassword,
  GoogleVerify,
  GoogleAuthenticator,
  SecurityAuthenticator,
  SecurityGooglePassword,
  GoogleAuthenticatorBindingContent,
  UnBindingAddressModalContent,
  AuthenticationContent,
  RiskyUsersAddressModalContent,
  UnboundCardsModalContent,
  ServiceModalContent,
  InitialBindingModalContent,
  ForceUpdateModalContent,
  Code40038ModalContent,
  Code40039ModalContent,
  UnboundFundPasswordModalContent,
  PreBindingAddressModalContent,
  MustReadTransfer,
  SecurityBindVerifiedContent,
  RechargeDepositContent,
  InsufficientBalanceContent,
  BindBalanceContent,
  BindRealNameContent,
  HashGamesUnSupportedContent,
  ChangeChannelContent,
  WithdrawalStatusContent,
  CancelWithdrawalContent,
  ErrorTipsContent,
  PrizeDrawLogContent,
  WinningLogContent,
  ConfirmDialogContent,
  ComfirmTextContent
} from 'components/PopupKitComponents'
import {
  ADDRESS_BIND_CANCEL_CONTENT,
  FUND_PASSWORD_BIND_CANCEL_CONTENT,
  CARDS_BIND_CANCEL_CONTENT,
  FUND_ACCOUNT_CANCEL_CONTENT
} from 'components/PopupKitComponents/toastBinding'
import {
  CenterFlex,
  BetweenFlex,
  StartFlex,
  Text,
  Img,
  AroundFlex,
  ColumnFlex,
  Grid,
  Button
} from 'components/El'
import Icon from 'components/IconFont'
import {
  addEllipsis,
  copyTextToClipboard,
  downloadImage,
  setLocalCache,
  maskAccount
} from 'utils'
import useService from 'hooks/useService'
import { CURRENCY_UNIT } from 'enum'
import WsContext from 'helpers/WsContext'
import {
  profile,
  userSettings,
  featchTransferVucherByAddress
} from 'slices/user'
// import useIsMobile from 'hooks/useIsMobile'
import useSoundEffects from 'hooks/useSoundEffects'
import useCheckBinding from 'hooks/useCheckBinding'
import useExchangeModalState from 'hooks/useExchangeModalState'
import CurrencyIcon from './CurrencyIcon'
import PrizeExplosionDetailsModal from 'components/PrizeExplosionDetailsModal'
import NotificationTpl from './NotificationTpl'
import ExchangeModal from 'components/Exchange/ExchangeModal'
import Register from 'components/PopupKitComponents/components/Register'
import Login from 'components/PopupKitComponents/components/Login'
import RetrievePasswordModal from './RetrievePassword/RetrievePasswordModal'
import useStartBehavior from 'hooks/useStartBehavior'
import useSecurityLockTips from 'hooks/useSecurityLockTips'
import Confirm from './PopupKitComponents/components/Confirm'
import Icon2 from 'components/IconFont2'
import DataSecurityLock from './PopupKitComponents/components/DataSecurityLock'
import HasConfirmSave from './PopupKitComponents/components/HasConfirmSave'
import SaveConfirm from './PopupKitComponents/components/SaveConfirm'
import ExceptionTipsContent from './PopupKitComponents/components/ExceptionTipsContent'
import HashGameListModal from './PopupKitComponents/components/HashGameList'
import ErrorModal from './ErrorModal'
import InitialBindingPasswordModalContent from './PopupKitComponents/components/InitialBindingPasswordModalContent'
import EnergyRentalConfirm from 'apps/hash/desktop/pages/User/EnergyRental/Confirm'
import FixedRateWallet from 'apps/hash/desktop/components/FixedRateWallet'
import Transfer from 'apps/hash/desktop/pages/User/Transfer'
import BandwidthConfirm from 'apps/hash/desktop/pages/User/EnergyRental/Confirm/Bandwidth'
import CancelLotteryBetModal from './CancelLotteryBetModal'
import RoadSettingsModal from 'components/RoadSettingsModal'

const componentMap = {
  SecurityBindVerified: SecurityBindVerifiedContent, // 资金密码和三方安全验证
  RiskyUsersAddress: RiskyUsersAddressModalContent, // 风险用户弹窗
  Code40038Modal: Code40038ModalContent,
  Code40039Modal: Code40039ModalContent,
  Authentication: AuthenticationContent,
  OpenGoogleAuthenticator: SecurityGooglePassword,
  BindingGoogleAuthenticator: GoogleAuthenticatorBindingContent,
  BindRealName: BindRealNameContent,
  BindBalance: BindBalanceContent,
  InsufficientBalance: InsufficientBalanceContent,
  RechargeDeposit: RechargeDepositContent,
  MustReadTransferModal: MustReadTransfer, // 绑定前必读弹窗
  UnboundFundPassword: UnboundFundPasswordModalContent,
  UnboundCards: UnboundCardsModalContent,
  HashGamesUnSupported: HashGamesUnSupportedContent,
  ChangeChannel: ChangeChannelContent, // 切换渠道弹窗
  WithdrawalStatus: WithdrawalStatusContent,
  CancelWithdrawal: CancelWithdrawalContent,
  EnergyRentalConfirm: EnergyRentalConfirm,
  FixedRateWallet: FixedRateWallet,
  Transfer: Transfer,
  ErrorTips: ErrorTipsContent,
  PrizeDrawLog: PrizeDrawLogContent,
  WinningLog: WinningLogContent,
  BandwidthRentalConfirm: BandwidthConfirm,
  ConfirmDialog: ConfirmDialogContent,
  ComfirmText: ComfirmTextContent // 通用文本提示，传content属性
}

export const styleCommon = {
  height: 'auto',
  width: '88%',
  background: 'none',
  zIndex: 20
}

const PopupKitComponent = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  // const isMobile = useIsMobile();
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const { title = '温馨提示', showCloseIcon = false, styles = {} } = extra
  const Component = componentMap[type]
  const show = visible && componentMap?.hasOwnProperty(type)
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t(title)}
      buttonShow={false}
      showCloseIcon={showCloseIcon}
      extra={extra}
      Contents={Component}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
      style={{ ...styleCommon, ...styles }}
    />
  ) : null
}
// 全局通用文字消息  提示&&确定&&自定义内容 弹窗
const MessageModalContent = ({ hideClick, extra = {} }) => {
  const {
    onConfirm,
    onCancel,
    confirmText = '确认',
    cancelText = '取消',
    text = '',
    message = '',
    danger_text = '',
    Custom = null,
    contentStyle = {},
    template = null,
    isAutoClose
  } = extra
  const { time = 0, onAutoClose } = isAutoClose?.() || { time: 0 }
  return (
    <BetweenFlex
      flexDirection="column"
      padding="10px 12px 0"
      height="auto"
      bg="#fff"
      style={contentStyle}
    >
      <CenterFlex flexDirection="column">
        <Text
          color="#575e71"
          fontSize="14px"
          textAlign="center"
          lineHeight="20px"
        >
          {text}
        </Text>
        <Text
          color="#575e71"
          fontSize="14px"
          textAlign="center"
          lineHeight="20px"
          {...(template
            ? { dangerouslySetInnerHTML: { __html: template } }
            : { children: message })}
        ></Text>
        <Text
          color="#ff3636"
          fontSize="14px"
          textAlign="center"
          lineHeight="20px"
        >
          {danger_text}
        </Text>
        {typeof Custom === 'function' ? (
          <Custom
            onConfirm={onConfirm}
            onCancel={onCancel}
            hideClick={hideClick}
            extra={extra}
          />
        ) : (
          Custom
        )}
      </CenterFlex>
      <ColumnFlex
        style={{
          gap: '10px'
        }}
      >
        {(onConfirm || onCancel) && (
          <AroundFlex height="36px" mt="15px">
            {onCancel && (
              <CenterFlex
                width="45%"
                bg="#e1f1ff"
                borderRadius="8px"
                color="active"
                style={{
                  cursor: 'pointer'
                }}
                onClick={() => {
                  hideClick()
                  onCancel('cancel')
                }}
              >
                <Text>{cancelText}</Text>
              </CenterFlex>
            )}
            {onConfirm && (
              <CenterFlex
                width="45%"
                bg="active"
                borderRadius="8px"
                color="#fff"
                style={{
                  cursor: 'pointer'
                }}
                onClick={() => {
                  hideClick()
                  onConfirm('confirm')
                }}
              >
                <Text>{confirmText}</Text>
              </CenterFlex>
            )}
          </AroundFlex>
        )}
        {time > 0 && (
          <CenterFlex>
            {/* 只显示秒数 */}
            <Countdown
              renderer={time => {
                const { seconds } = time
                return (
                  <Text color="active" fontSize="14px">
                    {seconds}
                  </Text>
                )
              }}
              date={Date.now() + time * 1000}
              onComplete={() => {
                onAutoClose && onAutoClose()
              }}
            />
            <Text color="#909fbb" fontSize="14px">
              秒后关闭弹窗
            </Text>
          </CenterFlex>
        )}
      </ColumnFlex>
    </BetweenFlex>
  )
}
const MessageModal = () => {
  const dispatch = useDispatch()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const {
    title = '温馨提示',
    maxWidth,
    modalLocation = 'center',
    zIndex = 999,
    layoutStyle = {}
  } = extra
  const show = visible && type === 'Message'
  const Model = modalLocation === 'center' ? MessageModel : MessageModelBottom
  const _maxWidth = maxWidth || (modalLocation === 'center' ? '90%' : '100%')
  return show ? (
    <Model
      mask={show}
      model={show}
      title={title}
      Contents={MessageModalContent}
      extra={extra}
      buttonShow={false}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
      style={{
        maxWidth: _maxWidth,
        zIndex: zIndex,
        borderRadius: '10px',
        ...layoutStyle
      }}
    />
  ) : null
}

const ToastView = styled(CenterFlex)`
  width: 90%;
  height: ${p => p.height || '120px'};
  max-height: 250px;
  position: fixed;
  max-width: 500px;
  top: 50%;
  left: 50%;
  z-index: 5;
  transform: translate(-50%, -50%);
  overflow: hidden;
`
const ToastContent = styled(CenterFlex)`
  width: 100%;
  height: 100%;
  position: absolute;
  top: ${p => p.height || '120px'};
  bottom: 0;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.8);
  animation: toast 3s;
  @keyframes toast {
    0% {
      top: ${p => p.height || '120px'};
    }
    10% {
      top: 0;
    }
    90% {
      top: 0;
    }
    100% {
      top: ${p => p.height || '120px'};
    }
  }
`
const ToastCopyBetAddress = () => {
  const { visible, name, address } = useSelector(
    state => state.ui.copyAddressState
  )
  const { t } = useTranslation()
  const dispatch = useDispatch()
  return visible ? (
    <ToastView>
      <ToastContent
        onClick={() => {
          dispatch(setCopyAddressState({ visible: false }))
        }}
        flexDirection="column"
        onAnimationEnd={() => {
          dispatch(setCopyAddressState({ visible: false }))
        }}
      >
        <Text lineHeight="20px" color="white" fontSize="14px">
          {t('已为您复制投注地址：')}【{t(name)}】{t('投注地址：')}
        </Text>
        <Text lineHeight="20px" color="white" fontSize="14px">
          {address}
        </Text>
        <CenterFlex height="25px" mt="5px">
          <Img
            src={require('assets/icons/allow.png')}
            width="12px"
            height="auto"
          />
          <Text color="#7fefe2" fontSize="12px" ml="5px">
            {t('请使用【去中心化钱包】投注')}
          </Text>
        </CenterFlex>
      </ToastContent>
    </ToastView>
  ) : null
}

const InitialBindingModal = () => {
  const { t } = useTranslation()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const { maxWidth = '460px' } = extra
  const dispatch = useDispatch()
  const show = visible && type === 'InitialBindingModal'
  const { security_questions } = useSelector(state => state.hash)

  const hideClick = useCallback(() => {
    dispatch(setVisible(false))
  }, [dispatch])
  const [question, setQuestion] = useState(security_questions[0])
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t('安全设置')}
      buttonShow={false}
      extra={extra}
      setQuestion={setQuestion}
      question={question}
      Contents={InitialBindingModalContent}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={hideClick}
      style={{
        height: 'auto',
        maxWidth,
        zIndex: 20
      }}
    />
  ) : null
}
const InitialBindingPasswordModal = () => {
  const { t } = useTranslation()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const { maxWidth = '460px' } = extra
  const dispatch = useDispatch()
  const show = visible && type === 'InitialBindingPasswordModal'
  const { security_questions } = useSelector(state => state.hash)

  const hideClick = useCallback(() => {
    dispatch(setVisible(false))
  }, [dispatch])
  const [question, setQuestion] = useState(security_questions[0])
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t('安全设置')}
      buttonShow={false}
      extra={extra}
      setQuestion={setQuestion}
      question={question}
      Contents={InitialBindingPasswordModalContent}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={hideClick}
      style={{
        height: 'auto',
        maxWidth,
        zIndex: 20
      }}
    />
  ) : null
}
const ForceUpdateModal = () => {
  const { t } = useTranslation()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const { maxWidth = '460px' } = extra
  const dispatch = useDispatch()
  const show = visible && type === 'ForceUpdateModal'
  const hideClick = useCallback(() => {
    dispatch(setVisible(false))
  }, [dispatch])
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t('安全设置')}
      buttonShow={false}
      extra={extra}
      Contents={ForceUpdateModalContent}
      hideMaskClick={hideClick}
      hideClick={hideClick}
      style={{
        height: 'auto',
        maxWidth
      }}
    />
  ) : null
}

const RegisterVerificationAddressContent = ({ hideClick, extra }) => {
  const { t } = useTranslation()
  const { values = {}, trans_type } = extra || {}
  const { address } = values
  const dispatch = useDispatch()
  const handleSelect = useCallback(
    amount_type => {
      dispatch(
        featchTransferVucherByAddress({
          address,
          amount_type,
          trans_type
        })
      )
        .then(data => {
          navigate('/verify_address', {
            state: {
              extra: {
                ...extra,
                values,
                data,
                address,
                amount_type,
                trans_type
              }
            }
          })
          hideClick()
        })
        .catch(error => {
          Toast.fail(error?.message, 2)
        })
    },
    [values, address, trans_type, extra, dispatch, hideClick]
  )
  return (
    <StartFlex flexDirection="column" bg="#fff" padding="20px">
      <CenterFlex>
        <Text color="#575e71">
          <Text color="#ff3636">{t('需验证您的TRC20地址')}</Text>
          {t('，请选择您的验证方式：')}
        </Text>
      </CenterFlex>
      <BetweenFlex height="40px" mt="20px">
        <CenterFlex
          color="active"
          fontSize="14px"
          bg="#e1f1ff"
          borderRadius="8px"
          width="48%"
          onClick={() => {
            handleSelect('large')
          }}
        >
          {t('大额转账验证')}
        </CenterFlex>
        <CenterFlex
          color="active"
          fontSize="14px"
          bg="#e1f1ff"
          borderRadius="8px"
          width="48%"
          onClick={() => {
            handleSelect('small')
          }}
        >
          {t('小额转账验证')}
        </CenterFlex>
      </BetweenFlex>
    </StartFlex>
  )
}
const RegisterVerificationAddress = () => {
  const { t } = useTranslation()
  const { visible, type, extra } = useSelector(state => state.ui)
  const dispatch = useDispatch()
  const show = visible && type === 'RegisterVerificationAddress'
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t('温馨提示')}
      buttonShow={false}
      Contents={RegisterVerificationAddressContent}
      extra={extra}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
      style={{
        ...styleCommon,
        width: '86%'
      }}
    />
  ) : null
}

export const BetAddressQRcode = ({ extra, hideMaskClick, ...props }) => {
  const { t } = useTranslation()
  const { name, address, scopeUSDT, scopeTRX } = extra
  const ref = useRef()
  const dispatch = useDispatch()
  return (
    <div style={{ background: '#fff', width: '100%' }} ref={ref}>
      <StartFlex flexDirection="column">
        <CenterFlex
          bg="#f6f9fe"
          height="40px"
          style={{
            position: 'relative'
          }}
        >
          <Text color="#575e71" fontSize="14px" fontWeight="600">
            【{t(name)}】{t('投注地址二维码')}
          </Text>
          {/* <Icon
            className="icon-guanbi"
            color="#333"
            style={{
              fontSize: '20px',
              position: 'absolute',
              top: '8px',
              right: '10px'
            }}
            onClick={hideMaskClick}
          /> */}
        </CenterFlex>
        <CenterFlex height="20px" color="#ff3636" fontSize="11px" mt="20px">
          {t('请使用【去中心化钱包】投注')}
        </CenterFlex>
        <CenterFlex
          height="auto"
          width="auto"
          bg="white"
          borderRadius="8px"
          padding="10px"
        >
          <QRCodeSVG value={address} size={200} />
        </CenterFlex>
        <BetweenFlex
          height="32px"
          bg="#f6f9fe"
          borderRadius="8px"
          padding="0 10px"
          width="90%"
          mt="10px"
        >
          <Text color="#575e71" fontSize="12px">
            {address}
          </Text>
          <Img
            src={require('assets/agent/copy.png')}
            width="12px"
            height="auto"
            onClick={() => {
              copyTextToClipboard(address)
              dispatch(
                setCopyAddressState({
                  visible: true,
                  name,
                  address,
                  scopeUSDT,
                  scopeTRX
                })
              )
            }}
          />
        </BetweenFlex>
        <BetweenFlex height="40px" width="90%" mb="20px" mt="10px">
          <CenterFlex
            borderRadius="8px"
            bg="#e1f1ff"
            width="48%"
            onClick={() => {
              hideMaskClick()
              navigate('/exchange')
            }}
          >
            <Img
              src={require('assets/icons/ex.png')}
              width="12px"
              height="auto"
            />
            <Text color="active" fontSize="14px" ml="8px">
              {t('货币兑换')}
            </Text>
          </CenterFlex>
          <CenterFlex
            borderRadius="8px"
            bg="active"
            width="48%"
            onClick={() => {
              copyTextToClipboard()
              toPng(ref.current, { quality: 1, pixelRatio: 1 })
                .then(dataUrl => {
                  downloadImage(dataUrl, `【${t(name)}】投注地址二维码.png`)
                  Toast.success('图片保存成功', 1.5)
                })
                .catch(console.warn)
            }}
          >
            <Img
              src={require('assets/icons/save_white.png')}
              width="12px"
              height="auto"
            />
            <Text color="#fff" fontSize="14px" ml="8px">
              {t('保存二维码')}
            </Text>
          </CenterFlex>
        </BetweenFlex>
      </StartFlex>
    </div>
  )
}
const BetModel = () => {
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const dispatch = useDispatch()
  const show = visible && type === 'BetAddressQRcode'
  return (
    <>
      {show && (
        <MessageModel
          mask={show}
          model={show}
          Contents={BetAddressQRcode}
          headStyle={{ display: 'none' }}
          buttonShow={false}
          hideMaskClick={() => {
            dispatch(setVisible(false))
          }}
          hideClick={() => {
            dispatch(setVisible(false))
          }}
          extra={extra}
          style={{
            ...styleCommon,
            width: '86%',
            background: '#fff'
          }}
        />
      )}
    </>
  )
}
const LoginTip = ({ betTypeTabList, setBetTypeTab, hideClick }) => {
  const { t } = useTranslation()
  const { startLogin } = useStartBehavior()
  return (
    <CenterFlex style={{ position: 'relative' }}>
      <Img
        src={require('assets/bet/login_tip.jpg')}
        width="100%"
        height="auto"
      />
      <Img
        src={require('assets/agent/close.png')}
        onClick={hideClick}
        style={{
          width: '20px',
          height: '20px',
          position: 'absolute',
          right: '10px',
          top: '10px'
        }}
      />
      <CenterFlex
        style={{
          position: 'absolute',
          left: '50%',
          bottom: '20px',
          transform: 'translateX(-50%)'
        }}
        height="34px"
      >
        <CenterFlex
          color="active"
          height="34px"
          width="40%"
          border="1px solid #fff"
          bg="#e1f1ff"
          borderRadius="8px"
          fontSize="14px"
          onClick={hideClick}
        >
          {t('返回转账投注')}
        </CenterFlex>
        <CenterFlex
          ml="10px"
          color="white"
          fontWeight="bold"
          height="34px"
          width="40%"
          bg="active"
          borderRadius="8px"
          fontSize="14px"
          onClick={() => {
            startLogin()
            // hideClick()
          }}
        >
          {t('去登录')}
        </CenterFlex>
      </CenterFlex>
    </CenterFlex>
  )
}
const LoginTipModel = () => {
  const { visible, type } = useSelector(state => state.ui)
  const dispatch = useDispatch()
  return (
    Boolean(visible && type === 'LoginTip') && (
      <MessageModel
        mask={visible && type === 'LoginTip'}
        model={visible && type === 'LoginTip'}
        headStyle={{ display: 'none' }}
        title={' '}
        buttonShow={false}
        Contents={LoginTip}
        hideMaskClick={() => {
          dispatch(setVisible(false))
        }}
        hideClick={() => {
          dispatch(setVisible(false))
        }}
        style={{
          ...styleCommon,
          width: '84%'
        }}
      />
    )
  )
}
const ServiceModal = () => {
  const { serviceState, handleCloseServiceModel } = useService()
  const show = Boolean(serviceState?.visible)
  return (
    show && (
      <MessageModel
        mask={serviceState?.visible}
        model={serviceState?.visible}
        headStyle={{ display: 'none' }}
        title={' '}
        buttonShow={false}
        Contents={ServiceModalContent}
        hideMaskClick={handleCloseServiceModel}
        hideClick={handleCloseServiceModel}
        style={{
          ...styleCommon,
          zIndex: 24,
          width: '86%',
          borderRadius: 10,
          overflow: 'hidden'
        }}
      />
    )
  )
}
const ReceiptModalContent = ({ hideMaskClick, state }) => {
  const { t } = useTranslation()
  const { amount, currency } = state
  return (
    <StartFlex flexDirection="column" bg="#fff" padding="20px">
      <CenterFlex>
        <Text color="#575e71">{t('您充值的')}</Text>
        <Text color="active" fontWeight="600">
          &nbsp;{amount}
          {CURRENCY_UNIT[currency]}&nbsp;
        </Text>
        <Text color="#575e71">{t('已到账')}</Text>
      </CenterFlex>
      <BetweenFlex height="40px" mt="20px">
        <CenterFlex
          color="active"
          fontSize="14px"
          bg="#e1f1ff"
          borderRadius="8px"
          width="48%"
          onClick={() => {
            navigate('/hashGame?tab=尾数单双')
            hideMaskClick()
          }}
        >
          {t('马上游戏')}
        </CenterFlex>
        <CenterFlex
          color="white"
          fontSize="14px"
          bg="active"
          borderRadius="8px"
          width="48%"
          onClick={() => {
            navigate('/user/recharge')
            hideMaskClick()
          }}
        >
          {t('继续充值')}
        </CenterFlex>
      </BetweenFlex>
    </StartFlex>
  )
}
const ReceiptModal = () => {
  const { t } = useTranslation()
  const [visible, setVisible] = useState(false)
  const { message } = useContext(WsContext)
  const [state, setState] = useState({})
  const [exchangeData, setExchangeData] = useState({ visible: false })
  const [redPacketData, setRedPacketData] = useState({ visible: false })
  const dispatch = useDispatch()
  useEffect(() => {
    if (message.type === 'e_charge.settled') {
      setState(message)
      dispatch(profile()).catch(console.warn)
      setVisible(true)
    } else if (
      message.type === 'exchange_transfer.settled' ||
      (message.type === 'exchange_balance.settled' &&
        window.location.pathname === '/exchange')
    ) {
      setExchangeData({
        ...message,
        visible: true
      })
    } else if (message.type === 'red_packet.recv') {
      // 红包领取消息
      setRedPacketData({
        ...message,
        visible: true
      })
    } else if (message?.type === 'login') {
      window.sessionStorage.setItem('IS_Other_Device_Login', 'yes')
      dispatch(profile()).catch(console.warn)
    }
  }, [message, dispatch])
  return (
    <>
      {Boolean(visible) && (
        <MessageModel
          mask={visible}
          model={visible}
          title={t('到账通知')}
          buttonShow={false}
          Contents={ReceiptModalContent}
          state={state}
          hideMaskClick={() => {
            setVisible(false)
          }}
          hideClick={() => {
            setVisible(false)
          }}
          style={{
            ...styleCommon,
            width: '80%'
          }}
        />
      )}
      {exchangeData.visible && (
        <NotificationTpl
          title={'兑换成功'}
          hideMaskClick={() => {
            setExchangeData({ visible: false })
          }}
          renderAction={() => (
            <>
              <CenterFlex
                width="64px"
                borderRadius="4px"
                bg="#e1f1ff"
                fontSize="12px"
                color="active"
                mr="8px"
                onClick={() => {
                  dispatch(setCurrency(exchangeData.to_currency))
                  navigate('/hashGame?tab=尾数单双')
                  setExchangeData({ visible: false })
                }}
              >
                {t('马上游戏')}
              </CenterFlex>
              <CenterFlex
                width="64px"
                borderRadius="4px"
                bg="active"
                fontSize="12px"
                color="#fff"
                onClick={() => {
                  navigate('/exchange')
                  setExchangeData({ visible: false })
                }}
              >
                {t('继续兑换')}
              </CenterFlex>
            </>
          )}
        >
          <Text color="#575e71" fontSize="12px" lineHeight="20px">
            {t('您使用')}
            {t(
              exchangeData.type === 'exchange_balance.settled' ? '余额' : '转账'
            )}
            <Text color="active" fontSize="12px" lineHeight="20px">
              {exchangeData.amount} {CURRENCY_UNIT[exchangeData.currency]}
            </Text>
            {t('兑换')}
            <Text color="active" fontSize="12px" lineHeight="20px">
              {exchangeData.settled_amount}{' '}
              {CURRENCY_UNIT[exchangeData.to_currency]}
            </Text>
            {t('已发放货币到您的')}
            {t(
              exchangeData.type === 'exchange_balance.settled'
                ? '余额钱包'
                : '地址'
            )}
            ，{t('清注意查收')}！
          </Text>
        </NotificationTpl>
      )}
      {redPacketData.visible && (
        <NotificationTpl
          hideMaskClick={() => {
            setRedPacketData({ visible: false })
          }}
          renderAction={() => (
            <>
              <CenterFlex
                width="64px"
                borderRadius="4px"
                bg="#e1f1ff"
                fontSize="12px"
                color="active"
                mr="8px"
                onClick={() => {
                  setLocalCache('redPacketPush', redPacketData)
                  navigate('/user/envelope?tabIndex=EnvelopeRecord', {
                    replace: true
                  })
                  setRedPacketData({ visible: false })
                }}
              >
                {t('红包详情')}
              </CenterFlex>
              {!redPacketData.bind_succeeded && (
                <CenterFlex
                  width="64px"
                  borderRadius="4px"
                  bg="active"
                  fontSize="12px"
                  color="#fff"
                  onClick={() => {
                    navigate('/promote?tabIndex=2', { replace: true })
                    setRedPacketData({ visible: false })
                  }}
                >
                  {t('查看团队')}
                </CenterFlex>
              )}
            </>
          )}
        >
          <Text color="#575e71" fontSize="12px" lineHeight="20px">
            {t('用户')}
            {maskAccount(redPacketData?.recv_username)}
            {t('通过')}
            {redPacketData?.recv_source === 1
              ? `TG${t('红包群')}`
              : t('网页链接')}
            {t('成功领取了您的红包，领取金额')}
            <Text color="active" fontSize="12px" lineHeight="20px">
              {redPacketData?.amount} {CURRENCY_UNIT[redPacketData.currency]}
            </Text>
          </Text>
        </NotificationTpl>
      )}
    </>
  )
}
const ReceiptAddressBindingTiPModalContent = ({ hideClick, extra }) => {
  const { t } = useTranslation()
  const { address } = extra
  const dispatch = useDispatch()
  const { handleCheckBindingWp } = useCheckBinding()
  const handleGoToSetAddress = () => {
    const params = { address }
    if (
      JSON.parse(window.sessionStorage.getItem('isNewRegisterAndNoAddress'))
    ) {
      params.isNewRegisterAndNoAddress = true
    }
    // navigate('/user/set_address', { state: { ...params } })
    navigate('/user/accountForm', { state: { ...params } })
    hideClick()
    window.sessionStorage.setItem('isNewRegisterAndNoAddress', null)
  }
  return (
    <StartFlex flexDirection="column" bg="#fff" padding="20px">
      <CenterFlex height="auto">
        <Text color="#575e71">
          {t('是否使用')}
          <Text color="active">{address}</Text>
          {t('地址绑定您的账号')}?
        </Text>
      </CenterFlex>
      <BetweenFlex height="40px" mt="20px">
        <CenterFlex
          color="active"
          fontSize="14px"
          bg="#e1f1ff"
          borderRadius="8px"
          width="48%"
          onClick={() => {
            dispatch(
              setShowModal({
                type: 'ADDRESS_BIND_CANCEL'
              })
            )
          }}
        >
          {t('稍后绑定')}
        </CenterFlex>
        <CenterFlex
          color="white"
          fontSize="14px"
          bg="active"
          borderRadius="8px"
          width="48%"
          onClick={() => {
            if (
              JSON.parse(
                window.sessionStorage.getItem('isNewRegisterAndNoAddress')
              )
            ) {
              handleGoToSetAddress()
            } else {
              handleCheckBindingWp(handleGoToSetAddress)
            }
          }}
        >
          {t('去绑定')}
        </CenterFlex>
      </BetweenFlex>
    </StartFlex>
  )
}
const ReceiptAddressBindingTiPModal = () => {
  const { t } = useTranslation()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const dispatch = useDispatch()
  const show = visible && type === 'ReceiptAddressBindingTiPModal'
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t('温馨提示')}
      buttonShow={false}
      Contents={ReceiptAddressBindingTiPModalContent}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
      extra={extra}
      style={styleCommon}
    />
  ) : null
}
const SoundSetModalContent = ({ hideMaskClick }) => {
  const { t } = useTranslation()
  const { f_voice } = useSelector(state => state.user)
  const [num, setNum] = useState(f_voice)
  const dispatch = useDispatch()
  const { playSound } = useSoundEffects()
  const saveSetting = v => {
    dispatch(userSettings({ f_voice: v }))
      .then(res => {
        // Toast.success('设置成功', 1)
        // hideMaskClick()
      })
      .catch(e => {
        Toast.fail(e.message, 1.5)
      })
  }
  return (
    <StartFlex flexDirection="column" bg="#fff" padding="20px">
      <BetweenFlex height="auto">
        <Text fontSize="12px" color="#575e71">
          {t('音乐音量')}
        </Text>
        <StartFlex width="auto">
          <Text fontSize="12px" color="#575e71">
            {t('静音')}
          </Text>
          <Switch
            color="#25b3a2"
            checked={num === 0}
            onClick={f => {
              setNum(f ? 0 : 100)
              if (!f) {
                playSound('click', 100)
              }
              saveSetting(f ? 0 : 100)
            }}
          />
        </StartFlex>
      </BetweenFlex>
      <CenterFlex height="auto" mt="10px">
        <ReactSlider
          className="reactSlider-horizontal"
          thumbClassName="reactSlider-thumb"
          trackClassName="reactSlider-track"
          value={num}
          max={100}
          min={0}
          onAfterChange={v => {
            setNum(v)
            if (v > 0) {
              playSound('click', v)
            }
            saveSetting(v)
          }}
          // onSliderClick={v => {
          //   setNum(v)
          //   if (v > 0) {
          //     playSound('click', v)
          //   }
          //   saveSetting(v)
          // }}
        />
      </CenterFlex>
      {/* <CenterFlex
        color="white"
        fontSize="14px"
        bg="active"
        borderRadius="8px"
        height="40px"
        mt="20px"
        onClick={saveSetting}
      >
        {t('确定')}
      </CenterFlex> */}
    </StartFlex>
  )
}
const SoundSetModal = () => {
  const { t } = useTranslation()
  const { visible, type } = useSelector(state => state.ui)
  const dispatch = useDispatch()
  const show = visible && type === 'SoundSetModal'
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t('声音设置')}
      buttonShow={false}
      Contents={SoundSetModalContent}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
      style={{
        ...styleCommon,
        width: '90%'
      }}
    />
  ) : null
}
const GameAmountSetInput = styled.input`
  flex: 1;
  border-radius: 8px;
  font-size: 14px;
  color: #aab7cf;
  box-sizing: border-box;
  text-align: center;
  border: 1px solid transparent;
  height: 30px;
  background-color: #f6f9fe;
  :focus {
    border: 1px solid ${p => p.theme.colors.active};
    color: ${p => p.theme.colors.active};
  }
`
const GameAmountSetItem = ({
  formList,
  setFormList,
  index,
  item,
  limit,
  handleDeleteSpan
}) => {
  const { playSound } = useSoundEffects()
  return (
    <BetweenFlex height="30px" margin="5px 0">
      <CenterFlex
        width="100px"
        height="30px"
        borderRadius="8px"
        bg="#e7ebf9"
        fontSize="14px"
        fontWeight="500"
        color="#575e71"
      >
        {item}
      </CenterFlex>
      <BetweenFlex ml="10px" style={{ position: 'relative' }}>
        <Img
          src={require('assets/icons/jian.svg')}
          height="28px"
          width="auto"
          style={{
            position: 'absolute',
            left: '1px',
            top: '1px'
          }}
          onTouchStart={() => playSound('click')}
          onClick={() => {
            const v = item - 1
            let value = v <= 0 ? '' : v
            setFormList(old => old.map((s, i) => (i === index ? value : s)))
          }}
        />
        <GameAmountSetInput
          value={formList[index]}
          // type='number'
          onChange={e => {
            let v = e.target.value.replace('.', '').replace(/[^\d]/gi, '')
            if (e.target.value === '0') {
              v = ''
            }
            let value = Number(v) >= limit ? Number(limit) : v
            e.target.value = value
            setFormList(old => old.map((s, i) => (i === index ? value : s)))
            playSound('click')
          }}
        />
        <Img
          src={require('assets/icons/jia.svg')}
          height="28px"
          width="auto"
          style={{
            position: 'absolute',
            right: '1px',
            top: '1px'
          }}
          onTouchStart={() => playSound('click')}
          onClick={() => {
            const v = Number(item) + 1
            let value = v >= limit ? limit : v
            setFormList(old => old.map((s, i) => (i === index ? value : s)))
          }}
        />
      </BetweenFlex>
      <Img
        src={require('assets/icons/delete.jpg')}
        width="20px"
        height="auto"
        ml="6px"
        onClick={() => {
          handleDeleteSpan(index)
        }}
      />
    </BetweenFlex>
  )
}
const GameSetModalContent = ({ hideMaskClick, extra }) => {
  const { t } = useTranslation()
  const { f_game = {} } = useSelector(state => state.user)
  const { currency } = useSelector(state => state.wallet)
  const dispatch = useDispatch()
  const { game_id, fixed_amount, maxLength = 20 } = extra
  const userFixedAmount = f_game?.[game_id]?.[currency]?.fixed_amount
    ?.split(',')
    ?.filter(s => s !== '')
    ?.map(s => Number(s))
  const defaultAmountList =
    userFixedAmount ||
    (fixed_amount?.length > 0 ? fixed_amount : [10, 20, 40, 80, 160])
  const [formList, setFormList] = useState(defaultAmountList)
  const { playSound } = useSoundEffects()
  const handleSubmit = () => {
    if (formList.includes(0)) {
      Toast.fail('快捷金额不能设置为0', 5.5)
      return
    }
    const params = {
      f_game: {
        [`${game_id}`]: {
          [`${currency}`]: {
            fixed_amount: formList.join(',')
          }
        }
      }
    }
    dispatch(userSettings(params))
      .then(res => {
        Toast.success('设置成功', 1)
        hideMaskClick()
      })
      .catch(e => {
        Toast.fail(e.message, 1.5)
      })
  }
  const handleAddSpan = () => {
    if (formList.length >= maxLength) {
      Toast.fail(`最大快捷键金额数量为${maxLength}条`, 1.5)
      return
    }
    setFormList(o => [...o, 10])
  }
  const handleDeleteSpan = index => {
    if (formList.length <= 5) {
      Toast.fail('最小快捷金额数量为5条', 1.5)
      return
    }
    setFormList(o => o.filter((s, i) => i !== index))
  }
  return (
    <StartFlex flexDirection="column" bg="#fff" padding="10px 20px 20px">
      <div
        style={{
          overflowY: 'auto',
          maxHeight: '50vh',
          flex: 1,
          width: '100%'
        }}
      >
        {formList.map((s, i) => {
          return (
            <GameAmountSetItem
              key={i}
              formList={formList}
              setFormList={setFormList}
              handleDeleteSpan={handleDeleteSpan}
              item={s}
              index={i}
              limit={extra[`limit${CURRENCY_UNIT[currency]}`]}
            />
          )
        })}
      </div>

      <CenterFlex
        border="1px solid #4080ff"
        borderRadius="8px"
        height="40px"
        mt="10px"
        onClick={handleAddSpan}
      >
        <Img
          src={require('assets/icons/add.jpg')}
          width="14px"
          height="auto"
          mr="8px"
        />
        <Text color="active" fontSize="14px">
          {t('增加快捷金额按钮')}
        </Text>
      </CenterFlex>
      <CenterFlex
        color="white"
        fontSize="14px"
        bg="active"
        borderRadius="8px"
        height="40px"
        mt="10px"
        onClick={handleSubmit}
        onTouchStart={() => playSound('click')}
      >
        {t('保存')}
      </CenterFlex>
    </StartFlex>
  )
}
const GameSetModal = () => {
  const { t } = useTranslation()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const dispatch = useDispatch()
  const show = visible && type === 'GameSetModal'
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t('设置快捷金额')}
      buttonShow={false}
      extra={extra}
      Contents={GameSetModalContent}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
      style={{
        ...styleCommon,
        width: '90%'
      }}
    />
  ) : null
}
const PlaceABetDrowContent = ({ extra, handleClose = () => {} }) => {
  const { t } = useTranslation()
  const { duration = 5000, bet_amount = 0, periods = 0, currency = 0 } = extra
  const time = useRef(Date.now() + duration)

  return (
    <BetweenFlex
      boxShadow="0 0 12px 0 rgba(0, 0, 0, 0.25)"
      border="1px solid  #fff"
      bg="#fff"
      flexDirection="column"
      alignItems="flex-start"
      height="auto"
      width="90%"
      padding="10px 15px"
      borderRadius="12px"
      style={{
        position: 'fixed',
        top: '10px',
        left: '50%',
        maxWidth: '500px',
        transform: 'translateX(-50%)',
        backdropFilter: 'blur(12px)',
        zIndex: 99
      }}
    >
      <BetweenFlex height="auto" flexDirection="column">
        <CenterFlex width="18px" />
        <Text fontSize="16px" color="#575e71" fontWeight="600">
          {t('投注成功')}
        </Text>
        <CenterFlex>
          <Text color="#575e71" fontSize="16px" fontWeight="600">
            <Text fontSize="14px" color="#575e71" mt="10px" textAlign="center">
              {t('投注期号')}：【{periods}】
            </Text>
            <Text fontSize="14px" color="#575e71" mt="10px" textAlign="center">
              {t('金额')}:
            </Text>
            <Text color="#CD863D">{bet_amount}</Text>
            <Text fontSize="14px" color="#575e71" mt="10px" textAlign="center">
              {CURRENCY_UNIT[currency]}
            </Text>
          </Text>
          <Icon
            className="icon-guanbi"
            color="#aab7cf"
            style={{
              fontSize: '18px',
              position: 'absolute',
              right: '5px',
              top: '5px'
            }}
            onClick={handleClose}
          />
        </CenterFlex>
      </BetweenFlex>
      <CenterFlex height="auto" textAlign="center"></CenterFlex>
      <Countdown
        date={time.current}
        onComplete={() => {
          handleClose()
        }}
        renderer={time => {
          // const { seconds } = time
          return (
            <Text color="active" fontSize="11px">
              {/* {seconds} */}
            </Text>
          )
        }}
      />
    </BetweenFlex>
  )
}
const HashLotteryDrawContent = ({ extra, handleClose = () => {} }) => {
  const { t } = useTranslation()
  const { item, duration = 5000 } = extra
  const { periods, net_amount, currency } = item
  const amount = Number(net_amount)
  const resultText = amount > 0 ? '已中奖，奖金金额为' : '未中奖，总投注金额为'
  const resultTextColor = amount > 0 ? '#24b3a2' : '#ff3636'
  const time = useRef(Date.now() + duration)
  return (
    <BetweenFlex
      boxShadow="0 0 12px 0 rgba(0, 0, 0, 0.25)"
      border="1px solid  #fff"
      bg="#fff"
      flexDirection="column"
      alignItems="flex-start"
      height="auto"
      width="90%"
      padding="10px 15px"
      borderRadius="12px"
      style={{
        position: 'fixed',
        top: '10px',
        left: '50%',
        maxWidth: '500px',
        transform: 'translateX(-50%)',
        backdropFilter: 'blur(12px)',
        zIndex: 99
      }}
    >
      <BetweenFlex height="auto">
        <CenterFlex width="18px" />
        <Text color="#575e71" fontSize="16px" fontWeight="600">
          {t('恭喜中奖')}
        </Text>
        <Icon
          className="icon-guanbi"
          color="#aab7cf"
          style={{ fontSize: '18px' }}
          onClick={handleClose}
        />
      </BetweenFlex>
      <CenterFlex height="auto" textAlign="center">
        <Text fontSize="14px" color="#575e71" mt="10px" textAlign="center">
          {t('您投注的第')}【{periods}】{t('期')}
          {t(resultText)}
          <Text
            color={resultTextColor}
            fontSize="14px"
            textAlign="center"
            fontWeight="bold"
          >
            &nbsp;{Math.abs(net_amount)}&nbsp;
            {CURRENCY_UNIT[currency]}
          </Text>
        </Text>
      </CenterFlex>
      <Countdown
        date={time.current}
        onComplete={() => {
          handleClose()
        }}
        renderer={time => {
          // const { seconds } = time
          return (
            <Text color="active" fontSize="11px">
              {/* {seconds} */}
            </Text>
          )
        }}
      />
    </BetweenFlex>
  )
}

const HashLotteryDraw = () => {
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const dispatch = useDispatch()
  const show = visible && type === 'HashLotteryDraw'
  return show ? (
    <HashLotteryDrawContent
      extra={extra}
      handleClose={() => {
        dispatch(setVisible(false))
      }}
    />
  ) : null
}

const ToastBindingTips = ({
  height = '64px',
  content = null,
  tipType = ''
}) => {
  const { visible, type } = useSelector(state => state.ui)
  const dispatch = useDispatch()
  const show = visible && type === tipType
  return show ? (
    <ToastView height={height}>
      <ToastContent
        height={height}
        style={{ padding: '0 15px' }}
        onClick={() => {
          dispatch(setVisible(false))
        }}
        flexDirection="column"
        onAnimationEnd={() => {
          dispatch(setVisible(false))
        }}
      >
        {content}
      </ToastContent>
    </ToastView>
  ) : null
}

const UnboundAddressModalContent = ({ hideClick }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { handleCheckBindingWp } = useCheckBinding()
  const handleGoToSetAddress = () => {
    const params = {}
    if (
      JSON.parse(window.sessionStorage.getItem('isNewRegisterAndNoAddress'))
    ) {
      params.isNewRegisterAndNoAddress = true
    }
    // navigate('/user/set_address', { state: { ...params } })
    navigate('/user/accountForm', { state: { ...params } })
    hideClick()
    window.sessionStorage.setItem('isNewRegisterAndNoAddress', null)
  }
  return (
    <StartFlex flexDirection="column" bg="#fff" padding="20px">
      <CenterFlex>
        <Text color="#575e71">{t('检测到您的账号未绑定TRC20协议地址')}</Text>
      </CenterFlex>
      <BetweenFlex height="40px" mt="20px">
        <CenterFlex
          color="active"
          fontSize="14px"
          bg="#e1f1ff"
          borderRadius="8px"
          width="48%"
          onClick={() => {
            dispatch(
              setShowModal({
                type: 'ADDRESS_BIND_CANCEL'
              })
            )
          }}
        >
          {t('稍后绑定')}
        </CenterFlex>
        <CenterFlex
          color="white"
          fontSize="14px"
          bg="active"
          borderRadius="8px"
          width="48%"
          onClick={() => {
            if (
              JSON.parse(
                window.sessionStorage.getItem('isNewRegisterAndNoAddress')
              )
            ) {
              handleGoToSetAddress()
            } else {
              handleCheckBindingWp(handleGoToSetAddress)
            }
          }}
        >
          {t('去绑定')}
        </CenterFlex>
      </BetweenFlex>
    </StartFlex>
  )
}

const UnboundAddress = () => {
  const { t } = useTranslation()
  const { visible, type } = useSelector(state => state.ui)
  const dispatch = useDispatch()
  const show = visible && type === 'UnboundAddress'
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t('温馨提示')}
      buttonShow={false}
      Contents={UnboundAddressModalContent}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
      style={styleCommon}
    />
  ) : null
}

const BindingTitle = ({ title, extra }) => {
  const { t } = useTranslation()
  const { hideTitleTag } = extra
  return (
    <CenterFlex height="auto">
      <Text color="#575e71" fontSize="14px" fontWeight="600">
        {t(title)}
      </Text>
      {!hideTitleTag && (
        <CenterFlex
          width="65px"
          height="18px"
          borderRadius="10px"
          bg="#ff3636"
          ml="2px"
        >
          <Text color="#fff" fontSize="10px">
            领取188红包
          </Text>
        </CenterFlex>
      )}
    </CenterFlex>
  )
}

// 绑定地址弹窗
const UnBindingAddress = () => {
  // const { t } = useTranslation()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const dispatch = useDispatch()
  const show = visible && type === 'UnBindingAddress'
  const title = extra?.title || '绑定并验证地址'
  return show ? (
    <MessageModel
      key={extra?.type || extra?.title}
      mask={show}
      model={show}
      title={<BindingTitle title={title} extra={extra} />}
      buttonShow={false}
      extra={extra}
      Contents={UnBindingAddressModalContent}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
      style={{
        ...styleCommon,
        zIndex: 10
      }}
    />
  ) : null
}

// 绑定前必读弹窗
const PreBindingAddress = () => {
  const { t } = useTranslation()
  const { address, address_confirmed } = useSelector(state => state.user)
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const { title = '' } = extra
  const dispatch = useDispatch()
  const show = visible && type === 'PreBindingAddress'
  return show ? (
    <MessageModel
      key={extra?.type || extra?.title}
      mask={show}
      model={show}
      title={
        title ||
        (address && !address_confirmed ? t('验证提示') : t('绑定前必读'))
      }
      buttonShow={false}
      extra={extra}
      Contents={PreBindingAddressModalContent}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
      style={styleCommon}
    />
  ) : null
}

const ExchangeInput = styled.input`
  width: auto;
  box-sizing: border-box;
  height: 16px;
  max-width: 100px;
  line-height: 16px;
  font-size: 12px;
  font-weight: bold;
  margin-left: 4px;
  color: #575e71;
  ::placeholder {
    color: #aab7cf;
    font-size: 10px;
  }
`
const ExchangeUsdtModalContent = ({ hideClick, extra }) => {
  const { t } = useTranslation()
  const { game } = extra
  const { balance, balance_cny, balance_trx, balance_fixed } =
    useSelector(state => state.user.account) || {}
  const exchangeState = useExchangeModalState({ game })
  const {
    tabData,
    tab,
    setTab,
    loading,
    c_to_u_rate,
    t_to_u_rate,
    handleExcBalanceAll,
    exc_total,
    inputT_To_U,
    setInputT_To_U,
    t_to_u_input_balance,
    inputC_To_U,
    setInputC_To_U,
    c_to_u_input_balance,
    handleInputT_TO_U_ExcBalance,
    handleInputC_TO_U_ExcBalance,
    c_ug_ex_enable,
    c_to_ug_rate,
    inputC_To_UG,
    setInputC_To_UG,
    c_to_ug_input_balance,
    handleInputC_TO_UG_ExcBalance,
    exc_fixed_total,
    handleStartGame
  } = exchangeState
  return (
    <StartFlex
      flexDirection="column"
      bg="#fff"
      padding="10px"
      style={{ gap: '8px' }}
    >
      <BetweenFlex
        height="36px"
        borderRadius="8px"
        bg="#f6f9fe"
        style={{ cursor: 'pointer' }}
      >
        {tabData.map((s, i) => {
          const active = s.value === tab
          return (
            <CenterFlex
              key={i}
              color={active ? '#fff' : '#575e71'}
              bg={active ? 'active' : 'transparent'}
              fontSize="12px"
              borderRadius="8px"
              onClick={() => {
                setTab(s.value)
              }}
            >
              {s.label}
            </CenterFlex>
          )
        })}
      </BetweenFlex>
      {tab === 0 ? (
        <CenterFlex height="auto" flexDirection="column" style={{ gap: '8px' }}>
          {/* 顶部 */}
          <Text
            fontSize="12px"
            color="#575e71"
            lineHeight="20px"
            textAlign="center"
          >
            当前游戏需要兑换为USDT币种进行游戏
          </Text>
          <Text
            fontSize="12px"
            color="#575e71"
            lineHeight="20px"
            textAlign="center"
          >
            当前USDT余额
            <Text
              fontSize="12px"
              color="active"
              lineHeight="20px"
              fontWeight="600"
              ml="2px"
            >
              {balance}
            </Text>
          </Text>
          {/* TRX转USDT */}
          <BetweenFlex
            height="auto"
            bg="#f6f9fe"
            borderRadius="8px"
            padding="8px"
          >
            <CenterFlex flex="1" flexDirection="column">
              <BetweenFlex height="16px">
                <Text color="#909fbb" fontSize="10px" lineHeight="16px">
                  TRX{t('余额')}
                </Text>
                <Text color="#909fbb" fontSize="10px" lineHeight="16px">
                  1TRX ≈ {t_to_u_rate}USDT
                </Text>
              </BetweenFlex>
              <BetweenFlex height="16px">
                <StartFlex width="auto">
                  <CurrencyIcon type="1" width="12px" height="auto" />
                  <ExchangeInput
                    value={inputT_To_U}
                    type={'number'}
                    placeholder={`1-${parseInt(balance_trx)}TRX`}
                    onKeyDown={event => {
                      const invalidChars = ['-', '+', 'e', 'E', '.']
                      if (
                        invalidChars.includes(event.key) ||
                        (inputT_To_U === '' && event.key === '0')
                      ) {
                        event.preventDefault()
                      }
                    }}
                    onChange={event => {
                      if (event.target.value < 1) {
                        event.target.value = ''
                      }
                      if (event.target.value?.includes('.')) {
                        event.target.value = Math.ceil(event.target.value)
                      }

                      let v = event.target.value.replace(/[^\d]/gi, '')
                      let value =
                        v >= parseInt(balance_trx) ? parseInt(balance_trx) : v
                      event.target.value = value
                      setInputT_To_U(value)
                    }}
                  />
                </StartFlex>
                <Text color="active" fontSize="12px" lineHeight="16px">
                  ≈
                </Text>
                <StartFlex width="80px" justifyContent="flex-end">
                  <CurrencyIcon type="0" width="12px" height="auto" />
                  <Text
                    color="#575e71"
                    fontSize="12px"
                    lineHeight="16px"
                    ml="4px"
                    fontWeight="bold"
                  >
                    {t_to_u_input_balance}
                  </Text>
                </StartFlex>
              </BetweenFlex>
            </CenterFlex>
            <CenterFlex
              ml="10px"
              fontSize="12px"
              bg={loading ? '#c5cee0' : '#e1f1ff'}
              color={loading ? '#fff' : 'active'}
              borderRadius="8px"
              width="52px"
              height="34px"
              style={{ cursor: 'pointer' }}
              onClick={() => {
                !loading && handleInputT_TO_U_ExcBalance()
              }}
            >
              {t('兑换')}
            </CenterFlex>
          </BetweenFlex>
          {/* CNY转USDT */}
          <BetweenFlex
            height="auto"
            bg="#f6f9fe"
            borderRadius="8px"
            padding="8px"
          >
            <CenterFlex flex="1" flexDirection="column">
              <BetweenFlex height="16px">
                <Text color="#909fbb" fontSize="10px" lineHeight="16px">
                  CNY{t('余额')}
                </Text>
                <Text color="#909fbb" fontSize="10px" lineHeight="16px">
                  1CNY ≈ {c_to_u_rate}USDT
                </Text>
              </BetweenFlex>
              <BetweenFlex height="16px">
                <StartFlex width="auto">
                  <CurrencyIcon type="3" width="12px" height="auto" />
                  <ExchangeInput
                    value={inputC_To_U}
                    type={'number'}
                    placeholder={`1-${parseInt(balance_cny)}CNY`}
                    onKeyDown={event => {
                      const invalidChars = ['-', '+', 'e', 'E', '.']
                      if (
                        invalidChars.includes(event.key) ||
                        (inputC_To_U === '' && event.key === '0')
                      ) {
                        event.preventDefault()
                      }
                    }}
                    onChange={event => {
                      if (event.target.value < 1) {
                        event.target.value = ''
                      }
                      let v = event.target.value.replace(/[^\d]/gi, '')
                      let value =
                        v >= parseInt(balance_cny) ? parseInt(balance_cny) : v
                      event.target.value = value
                      setInputC_To_U(value)
                    }}
                  />
                </StartFlex>
                <Text color="active" fontSize="12px" lineHeight="16px">
                  ≈
                </Text>
                <StartFlex width="80px" justifyContent="flex-end">
                  <CurrencyIcon type="0" width="12px" height="auto" />
                  <Text
                    color="#575e71"
                    fontSize="12px"
                    lineHeight="16px"
                    ml="4px"
                    fontWeight="bold"
                  >
                    {c_to_u_input_balance}
                  </Text>
                </StartFlex>
              </BetweenFlex>
            </CenterFlex>
            <CenterFlex
              ml="10px"
              fontSize="12px"
              bg={loading ? '#c5cee0' : '#e1f1ff'}
              color={loading ? '#fff' : 'active'}
              borderRadius="8px"
              width="52px"
              height="34px"
              style={{ cursor: 'pointer' }}
              onClick={() => {
                !loading && handleInputC_TO_U_ExcBalance()
              }}
            >
              {t('兑换')}
            </CenterFlex>
          </BetweenFlex>
          <Text fontSize="12px" color="#575e71" lineHeight="20px">
            {t('全部兑换后')}USDT{t('余额为')}：
            <Text
              fontSize="12px"
              color="active"
              fontWeight="bold"
              lineHeight="20px"
            >
              {exc_total}
            </Text>
          </Text>
        </CenterFlex>
      ) : (
        <CenterFlex height="auto" flexDirection="column" style={{ gap: '8px' }}>
          {/* 顶部 */}
          <Text
            fontSize="12px"
            color="#575e71"
            lineHeight="20px"
            textAlign="center"
          >
            当前游戏需要兑换为USDT币种进行游戏
          </Text>
          <Text
            fontSize="12px"
            color="#575e71"
            lineHeight="20px"
            textAlign="center"
          >
            当前固率钱包的USDT余额
            <Text
              fontSize="12px"
              color="active"
              lineHeight="20px"
              fontWeight="600"
              ml="2px"
            >
              {balance_fixed}
            </Text>
          </Text>
          {c_ug_ex_enable && (
            <>
              {/* CNY转固率USDT */}
              <BetweenFlex
                height="auto"
                bg="#f6f9fe"
                borderRadius="8px"
                padding="8px"
              >
                <CenterFlex flex="1" flexDirection="column">
                  <BetweenFlex height="16px">
                    <Text color="#909fbb" fontSize="10px" lineHeight="16px">
                      CNY{t('余额')}
                    </Text>
                    <Text color="#909fbb" fontSize="10px" lineHeight="16px">
                      1CNY ≈ {c_to_ug_rate}USDT
                    </Text>
                  </BetweenFlex>
                  <BetweenFlex height="16px">
                    <StartFlex width="auto">
                      <CurrencyIcon type="3" width="12px" height="auto" />
                      <ExchangeInput
                        value={inputC_To_UG}
                        type={'number'}
                        placeholder={`1-${parseInt(balance_cny)}CNY`}
                        onKeyDown={event => {
                          const invalidChars = ['-', '+', 'e', 'E', '.']
                          if (
                            invalidChars.includes(event.key) ||
                            (inputC_To_UG === '' && event.key === '0')
                          ) {
                            event.preventDefault()
                          }
                        }}
                        onChange={event => {
                          if (event.target.value < 1) {
                            event.target.value = ''
                          }
                          let v = event.target.value.replace(/[^\d]/gi, '')
                          let value =
                            v >= parseInt(balance_cny)
                              ? parseInt(balance_cny)
                              : v
                          event.target.value = value
                          setInputC_To_UG(value)
                        }}
                      />
                    </StartFlex>
                    <Text color="active" fontSize="12px" lineHeight="16px">
                      ≈
                    </Text>
                    <StartFlex width="80px" justifyContent="flex-end">
                      <CurrencyIcon type="4" width="12px" height="auto" />
                      <Text
                        color="#575e71"
                        fontSize="12px"
                        lineHeight="16px"
                        ml="4px"
                        fontWeight="bold"
                      >
                        {c_to_ug_input_balance}
                      </Text>
                    </StartFlex>
                  </BetweenFlex>
                </CenterFlex>
                <CenterFlex
                  ml="10px"
                  fontSize="12px"
                  bg={loading ? '#c5cee0' : '#e1f1ff'}
                  color={loading ? '#fff' : 'active'}
                  borderRadius="8px"
                  width="52px"
                  height="34px"
                  style={{ cursor: 'pointer' }}
                  onClick={() => {
                    !loading && handleInputC_TO_UG_ExcBalance()
                  }}
                >
                  {t('兑换')}
                </CenterFlex>
              </BetweenFlex>
              <Text fontSize="12px" color="#575e71" lineHeight="20px">
                {t('全部兑换后')}固率钱包USDT{t('余额为')}：
                <Text
                  fontSize="12px"
                  color="active"
                  fontWeight="bold"
                  lineHeight="20px"
                >
                  {exc_fixed_total}
                </Text>
              </Text>
            </>
          )}
        </CenterFlex>
      )}
      {(tab === 0 || (tab === 4 && c_ug_ex_enable)) && (
        <BetweenFlex height="36px">
          <CenterFlex
            color="active"
            fontSize="14px"
            bg="#e1f1ff"
            borderRadius="8px"
            width="48%"
            style={{ cursor: 'pointer' }}
            onClick={hideClick}
          >
            {t('暂不兑换')}
          </CenterFlex>
          <CenterFlex
            color="white"
            fontSize="14px"
            bg="active"
            borderRadius="8px"
            width="48%"
            style={{ cursor: 'pointer' }}
            onClick={() => {
              !loading && handleExcBalanceAll()
            }}
          >
            {t('一键兑换')}
          </CenterFlex>
        </BetweenFlex>
      )}
      <CenterFlex
        color="white"
        fontSize="14px"
        bg="active"
        borderRadius="8px"
        height="36px"
        style={{ cursor: 'pointer' }}
        onClick={() => {
          handleStartGame(() => {
            hideClick()
          })
        }}
      >
        {t('开始游戏')}
      </CenterFlex>
    </StartFlex>
  )
}

const ExchangeUsdtModal = () => {
  const { t } = useTranslation()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const dispatch = useDispatch()
  const show = visible && type === 'exchangeUsdtModal'
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t('温馨提示')}
      buttonShow={false}
      Contents={ExchangeUsdtModalContent}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
      extra={extra}
      style={styleCommon}
    />
  ) : null
}

const SecurityPasswordModelBottom = () => {
  const { t } = useTranslation()
  const { visible, type, extra } = useSelector(state => state.ui)
  const dispatch = useDispatch()
  const show = visible && type === 'securityPassword'
  return show ? (
    <AntdModal
      title={t('安全验证')}
      visible={visible}
      onClose={() => dispatch(setVisible(false))}
      style={{
        width: '90%',
        maxWidth: '500px'
      }}
    >
      <SecurityPassword
        extra={extra}
        onClose={() => dispatch(setVisible(false))}
      />
    </AntdModal>
  ) : null
}
const GoogleVerifyModelBottom = () => {
  const { t } = useTranslation()
  const { visible, type, extra } = useSelector(state => state.ui)
  const dispatch = useDispatch()
  const show = visible && type === 'googleVerify'
  return show ? (
    <AntdModal
      title={t('谷歌验证码')}
      visible={visible}
      onClose={() => dispatch(setVisible(false))}
    >
      <GoogleVerify extra={extra} onClose={() => dispatch(setVisible(false))} />
    </AntdModal>
  ) : null
}
const GoogleAuthenticatorModelBottom = () => {
  const { t } = useTranslation()
  const { visible, type, extra } = useSelector(state => state.ui)
  const dispatch = useDispatch()
  const show = visible && type === 'googleAuthenticator'
  return show ? (
    <AntdModal
      title={t('谷歌验证码')}
      visible={visible}
      onClose={() => dispatch(setVisible(false))}
    >
      <GoogleAuthenticator
        values={extra}
        onClose={() => dispatch(setVisible(false))}
      />
    </AntdModal>
  ) : null
}
const SecurityAuthenticatorModelBottom = () => {
  const { t } = useTranslation()
  const { visible, type, extra } = useSelector(state => state.ui)
  const dispatch = useDispatch()
  const show = visible && type === 'securityAuthenticator'
  return show ? (
    <AntdModal
      title={t('安全验证')}
      visible={visible}
      onClose={() => dispatch(setVisible(false))}
    >
      <SecurityAuthenticator
        values={extra?.values || {}}
        onClose={() => dispatch(setVisible(false))}
      />
    </AntdModal>
  ) : null
}

// 下注成功
const PlaceABetContentDrow = () => {
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const dispatch = useDispatch()
  const show = visible && type === 'PlaceABet'
  // const show = true

  return show ? (
    <PlaceABetDrowContent
      extra={extra}
      handleClose={() => {
        dispatch(setVisible(false))
      }}
    />
  ) : null
}
// 注册
const RegisterModal = () => {
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const dispatch = useDispatch()
  const show = visible && type === 'Register'
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={''}
      headStyle={{
        background: '#fff',
        borderBottom: 'none'
      }}
      buttonShow={false}
      extra={extra}
      Contents={Register}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
      style={{
        ...styleCommon,
        zIndex: 20
      }}
    />
  ) : null
}
// 登录
const LoginModal = () => {
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const dispatch = useDispatch()
  const show = visible && type === 'Login'
  const hideClick = useCallback(() => {
    dispatch(setVisible(false))
  }, [dispatch])
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={''}
      headStyle={{
        background: '#fff',
        borderBottom: 'none'
      }}
      buttonShow={false}
      extra={extra}
      Contents={Login}
      hideMaskClick={hideClick}
      hideClick={hideClick}
      style={{
        ...styleCommon,
        zIndex: 20
      }}
    />
  ) : null
}

// 验证
const ConfirmModal = () => {
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const dispatch = useDispatch()
  const show = visible && type === 'Confirm'

  const [title, setTitle] = useState('手机验证')
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={title}
      headStyle={{
        background: '#fff',
        borderBottom: 'none'
      }}
      buttonShow={false}
      extra={{ ...extra, setTitle, title }}
      Contents={Confirm}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
      style={{
        ...styleCommon,
        zIndex: 20
      }}
    />
  ) : null
}

// 提示 使用安全锁/谷歌 之前校验不通过的提示
const SecurityLockTipsModal = ({ t, dispatch }) => {
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const { current = 'default', affterSuccess } = extra

  // 使用安全锁提示逻辑 hook
  const {
    uncompletedMustList,
    uncompletedOptionalList,
    isPassed
  } = useSecurityLockTips({ current })

  const show = visible && type === 'SecurityLockTips' && !isPassed

  useEffect(() => {
    if (visible && type === 'SecurityLockTips' && isPassed) {
      dispatch(setVisible(false))
      affterSuccess()
    }
  }, [visible, type, isPassed, affterSuccess, dispatch])
  const TipsContent = useMemo(() => {
    return () => (
      <ColumnFlex padding="10px" style={{ gap: '10px' }}>
        <StartFlex height="auto">
          <Text>
            {t('使用')}
            {t(current)}
          </Text>
        </StartFlex>
        {uncompletedMustList.length === 0 ||
          (uncompletedMustList.length > 0 && (
            <>
              <StartFlex height="auto">
                <Text>
                  {t('必须先完成')}
                  {t(uncompletedMustList.map(i => i?.label).join('、'))}
                </Text>
              </StartFlex>
              <ColumnFlex style={{ gap: '10px' }}>
                {uncompletedMustList.map(i => (
                  <BetweenFlex
                    bg="#F6F9FE"
                    padding="10px"
                    key={i.label}
                    style={{ borderRadius: '8px' }}
                  >
                    <CenterFlex width="auto">
                      <CenterFlex
                        width="auto"
                        height="auto"
                        padding="4px 8px"
                        bg={i.iconBgColor}
                        borderRadius="4px"
                      >
                        <Icon2
                          className={i.icon}
                          color={i.iconColor}
                          fontSize="24px"
                        />
                      </CenterFlex>
                      <BetweenFlex ml="8px" flex={1}>
                        <Text color="#000" fontSize="14px">
                          {i.label}
                        </Text>
                      </BetweenFlex>
                    </CenterFlex>
                    <CenterFlex
                      style={{
                        cursor: 'pointer'
                      }}
                      width="auto"
                      onClick={() => {
                        dispatch(setVisible(false))
                        i.handleClick()
                      }}
                    >
                      <Text color="active" fontSize="14px">
                        {t('去设置')}
                      </Text>
                      <IconFont
                        className="icon-right"
                        color="active"
                        style={{
                          fontSize: '12px',
                          marginLeft: '5px',
                          cursor: 'pointer'
                        }}
                      />
                    </CenterFlex>
                  </BetweenFlex>
                ))}
              </ColumnFlex>
            </>
          ))}

        {uncompletedOptionalList.length > 0 && (
          <>
            <StartFlex height="auto">
              <Text>
                {t('需要完成以下任意一种验证')}
                {t(uncompletedOptionalList.map(i => i?.label).join('、'))}
              </Text>
            </StartFlex>
            <ColumnFlex style={{ gap: '10px' }}>
              {uncompletedOptionalList.map(i => (
                <BetweenFlex
                  bg="#F6F9FE"
                  padding="10px"
                  key={i?.label}
                  style={{ borderRadius: '8px' }}
                >
                  <CenterFlex width="auto">
                    <CenterFlex
                      width="auto"
                      height="auto"
                      padding="4px 8px"
                      bg={i?.iconBgColor}
                      borderRadius="4px"
                    >
                      <Icon2
                        className={i?.icon}
                        color={i?.iconColor}
                        fontSize="24px"
                      />
                    </CenterFlex>
                    <BetweenFlex ml="8px" flex={1}>
                      <Text color="#000" fontSize="14px">
                        {i?.label}
                      </Text>
                    </BetweenFlex>
                  </CenterFlex>
                  <CenterFlex
                    style={{
                      cursor: 'pointer'
                    }}
                    width="auto"
                    onClick={() => {
                      dispatch(setVisible(false))
                      i.handleClick()
                    }}
                  >
                    <Text color="active" fontSize="14px">
                      {t('去设置')}
                    </Text>
                    <IconFont
                      className="icon-right"
                      color="active"
                      style={{
                        fontSize: '12px',
                        marginLeft: '5px',
                        cursor: 'pointer'
                      }}
                    />
                  </CenterFlex>
                </BetweenFlex>
              ))}
            </ColumnFlex>
          </>
        )}
        <Text
          mt="10px"
          color="#909FBB"
          fontSize="14px"
          onClick={() => {
            dispatch(setVisible(false))
          }}
        >
          {t('以后再说')}
        </Text>
      </ColumnFlex>
    )
  }, [current, dispatch, uncompletedMustList, uncompletedOptionalList, t])

  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t('安全提示')}
      headStyle={{ background: '#fff', borderBottom: 'none' }}
      buttonShow={false}
      extra={{ ...extra }}
      Contents={TipsContent}
      hideMaskClick={() => dispatch(setVisible(false))}
      hideClick={() => dispatch(setVisible(false))}
      style={{ zIndex: 20 }}
    />
  ) : null
}
// 数据锁验证
const DataSecurityLockModal = () => {
  const { t } = useTranslation()
  const { visible, type } = useSelector(state => state.ui)
  const dispatch = useDispatch()
  const show = visible && type === 'dataSecurityLock'
  return show ? (
    <AntdModal
      title={t('安全验证')}
      visible={visible}
      onClose={() => dispatch(setVisible(false))}
      style={{
        width: '90%',
        maxWidth: '500px'
      }}
    >
      <DataSecurityLock onClose={() => dispatch(setVisible(false))} />
    </AntdModal>
  ) : null
}
// 异常提示
const ExceptionTipsModel = () => {
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const show = visible && type === 'ExceptionTips'
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t('异常提示')}
      buttonShow={false}
      Contents={ExceptionTipsContent}
      extra={{ ...extra, hideClick: () => dispatch(setVisible(false)) }}
      hideMaskClick={() => dispatch(setVisible(false))}
      style={{ zIndex: 20, maxWidth: '460px' }}
    />
  ) : null
}
// 三无 安全验证弹框
const SecurityVerificationModal = () => {
  const { t } = useTranslation()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const { maxWidth = '460px' } = extra
  const dispatch = useDispatch()
  const show = visible && type === 'SecurityVerification'

  const hideClick = () => {
    dispatch(setVisible(false))
  }
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t('安全验证')}
      buttonShow={false}
      extra={extra}
      Contents={SaveConfirm}
      hideMaskClick={hideClick}
      hideClick={hideClick}
      style={{
        height: 'auto',
        maxWidth
      }}
    />
  ) : null
}
// 包含其中一项的验证
const HasConfirmSaveModal = () => {
  const { t } = useTranslation()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const { maxWidth = '460px' } = extra
  const dispatch = useDispatch()
  const show = visible && type === 'hasConfirmSave'

  const hideClick = () => {
    dispatch(setVisible(false))
  }
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t('安全验证')}
      buttonShow={false}
      extra={extra}
      Contents={HasConfirmSave}
      hideMaskClick={hideClick}
      hideClick={hideClick}
      style={{
        height: 'auto',
        maxWidth
      }}
    />
  ) : null
}
// 开启谷歌验证器提示
const OpenGoogleAuthenticatorHintContent = ({ hideClick }) => {
  return (
    <ColumnFlex
      padding="10px"
      style={{
        gap: '10px'
      }}
    >
      <Text>设置成功!</Text>
    </ColumnFlex>
  )
}

const OpenGoogleAuthenticatorHintModel = () => {
  const { t } = useTranslation()
  const { visible, type } = useSelector(state => state.ui)
  const show = visible && type === 'OpenGoogleAuthenticatorHint'
  // const show = true

  const dispatch = useDispatch()
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t('温馨提示')}
      buttonShow={false}
      Contents={OpenGoogleAuthenticatorHintContent}
      hideClick={() => dispatch(setVisible(false))}
      hideMaskClick={() => dispatch(setVisible(false))}
    />
  ) : null
}

const AppleOfficialVersionInstallModalContent = () => {
  const { t } = useTranslation()
  const { vest_bag_download_url, vest_bag_name, vest_bag_icon } = useSelector(
    state => state.hash
  )
  const handleDownloadAppleOfficialVersion = () => {
    window._open(vest_bag_download_url, '_blank')
  }
  return (
    <ColumnFlex
      height="70vh"
      style={{
        maxHeight: '70vh',
        minHeight: '50vh',
        overflow: 'auto'
      }}
      position="relative"
      justifyContent="flex-end"
      padding="0 10px"
    >
      <ColumnFlex
        height="60%"
        padding="0 10px 10px 10px"
        position="relative"
        borderRadius="8px 8px 0 0"
        style={{
          background: 'linear-gradient(to right, #f5f4f5 0%, #e4e5ee 100%)'
        }}
      >
        <Img
          mt="-10%"
          width="25%"
          height="auto"
          src={require('assets/modal/openModal/title.png')}
        />
        <ColumnFlex style={{ gap: '10px' }} justifyContent="center">
          <Text fontSize="20px" color="#575e71" fontWeight="600">
            {t('请及时更新最新版本APP')}
          </Text>
          <Text
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}
          >
            <Text fontSize="14px" color="#575e71">
              {addEllipsis(vest_bag_name)}
            </Text>
            <Text fontSize="12px">
              {t('前往APP Store下载')}[{addEllipsis(vest_bag_name)}]APP
            </Text>
          </Text>
          <Grid
            borderRadius="8px"
            bg="#fff"
            style={{
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '5px',
              padding: '10px 20%'
            }}
          >
            <ColumnFlex style={{ gap: '5px' }}>
              <Img
                borderRadius="8px"
                src={require('assets/home/mobile/old_package_icon.jpg')}
                height="54px"
                width="auto"
              />
              <Text fontSize="14px" color="#575e71">
                Reodaoy
              </Text>
            </ColumnFlex>
            <ColumnFlex style={{ gap: '5px' }} justifyContent="center">
              <Text fontSize="14px" color="#575e71">
                =
              </Text>
            </ColumnFlex>
            <ColumnFlex style={{ gap: '5px' }}>
              <Img src={vest_bag_icon} height="auto" width="54px" />

              <Text fontSize="12px" color="active">
                {addEllipsis(vest_bag_name)}
              </Text>
            </ColumnFlex>
          </Grid>
          <Button
            onClick={handleDownloadAppleOfficialVersion}
            style={{
              borderRadius: '24px'
            }}
            bg="active"
            border="none"
          >
            <Text fontSize="14px" color="#fff">
              {t('立即下载')}
            </Text>
          </Button>
        </ColumnFlex>
      </ColumnFlex>
    </ColumnFlex>
  )
}
// 开屏 苹果官方版安装教学
const AppleOfficialVersionInstallModal = () => {
  const { visible, type } = useSelector(state => state.ui)
  const show = visible && type === 'AppleOfficialVersionInstall'
  const dispatch = useDispatch()
  const hideClick = () => {
    dispatch(setVisible(false))
  }
  return show ? (
    <MessageModelBottom
      mask={show}
      model={show}
      buttonShow={false}
      Contents={AppleOfficialVersionInstallModalContent}
      hideMaskClick={hideClick}
      hideClick={hideClick}
      style={{
        zIndex: 30
      }}
      extra={{
        showTitle: false,
        showCloseIcon: false,
        maskClosable: false,
        backgroundImage: require('assets/modal/openModal/apple-official-version-install.jpg')
      }}
    />
  ) : null
}
export default () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()

  return (
    <>
      <AppleOfficialVersionInstallModal />
      <CancelLotteryBetModal />
      <ExceptionTipsModel />
      <InitialBindingPasswordModal />
      <HasConfirmSaveModal />
      <OpenGoogleAuthenticatorHintModel />
      <SecurityVerificationModal />
      <DataSecurityLockModal />
      <SecurityLockTipsModal t={t} dispatch={dispatch} />
      <MessageModal />
      <RetrievePasswordModal />
      <ConfirmModal />
      <PlaceABetContentDrow />
      <RegisterModal />
      <LoginModal />
      <HashLotteryDraw />
      <ExchangeUsdtModal />
      <PrizeExplosionDetailsModal />
      <LoginTipModel />
      <BetModel />
      <ToastCopyBetAddress />
      <ReceiptModal />
      <ReceiptAddressBindingTiPModal />
      <SoundSetModal />
      <GameSetModal />
      <RoadSettingsModal /> {/* 好路设置弹框 */}
      <UnboundAddress />
      <UnBindingAddress />
      <PreBindingAddress />
      <SecurityPasswordModelBottom />
      <GoogleAuthenticatorModelBottom />
      <SecurityAuthenticatorModelBottom />
      <PopupKitComponent />
      <ToastBindingTips
        height="64px"
        tipType="ADDRESS_BIND_CANCEL"
        // eslint-disable-next-line react/jsx-pascal-case
        content={<ADDRESS_BIND_CANCEL_CONTENT />}
      />
      <ToastBindingTips
        height="64px"
        tipType="FUND_PASSWORD_BIND_CANCEL"
        // eslint-disable-next-line react/jsx-pascal-case
        content={<FUND_PASSWORD_BIND_CANCEL_CONTENT />}
      />
      <ToastBindingTips
        height="64px"
        tipType="CARDS_BIND_CANCEL"
        // eslint-disable-next-line react/jsx-pascal-case
        content={<CARDS_BIND_CANCEL_CONTENT />}
      />
      <InitialBindingModal />
      <HashGameListModal />
      <ForceUpdateModal />
      <RegisterVerificationAddress />
      <ToastBindingTips
        height="64px"
        tipType="FUND_ACCOUNT_CANCEL"
        // eslint-disable-next-line react/jsx-pascal-case
        content={<FUND_ACCOUNT_CANCEL_CONTENT />}
      />
      <GoogleVerifyModelBottom />
      <ExchangeModal />
      <ServiceModal />
      <ErrorModal /> {/* 错误弹框组件 */}
    </>
  )
}
