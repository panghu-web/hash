import { useSelector, useDispatch } from 'react-redux'
import { navigate } from '@reach/router'
import { profile } from 'slices/user'
import { useEffect } from 'react'
import useStartBehavior from 'hooks/useStartBehavior'
import useTgAuth from 'hooks/useTgAuth'

const useSecurityScore = () => {
  const dispatch = useDispatch()
  const {
    email_confirmed,
    wp_confirmed,
    address,
    t_id,
    two_factor_auth = {},
    phone_confirmed,
    real_name,
    last_login_at,
    last_login_ip
    // data_security_lock = {}
  } = useSelector(state => state.user)

  const { cards = [] } = useSelector(state => state.cards)
  const { enabled_security = false, verified_google = false } =
    two_factor_auth || {}

  const address_confirmed = Boolean(address)
  const kkpay_confirmed =
    cards.find(i => i.name === 'kkpay')?.confirmed || false
  const bopay_confirmed =
    cards.find(i => i.name === 'bopay')?.confirmed || false
  const alipay_confirmed =
    cards.find(i => i.name === 'alipay')?.confirmed || false
  const bank_confirmed = cards.find(i => i.name === 'bank')?.confirmed || false

  // 计算账户管理的动态分数 (满分30分)
  const accountManageScore =
    (address_confirmed ? 10 : 0) +
    (kkpay_confirmed ? 5 : 0) +
    (bopay_confirmed ? 5 : 0) +
    (alipay_confirmed ? 5 : 0) +
    (bank_confirmed ? 5 : 0)

  const account_confirmed =
    address_confirmed &&
    kkpay_confirmed &&
    bopay_confirmed &&
    alipay_confirmed &&
    bank_confirmed

  useEffect(() => {
    dispatch(profile()).catch(console.warn)
  }, [dispatch])

  const {
    startEmail,
    startGoogle,
    startSecretSecurity,
    startWp,
    startRealName,
    startPhone,
    startPassword,
    // startDataSecurityLock,
    startAccountManage
  } = useStartBehavior()

  const { authTg } = useTgAuth()

  const data = [
    {
      handleClick: () => {
        startAccountManage()
      },
      path: '/user/accountForm',
      icon: 'icon-zhgl_icon',
      iconBgColor: '#FFE9E9',
      iconColor: '#FF6565',
      label: '账户管理',
      desc: '完成绑定TRC地址,K-Plus钱包,波币钱包,支付宝,银行卡',
      tip: account_confirmed ? 'icon-wc' : 'icon-wwc',
      confirmed: account_confirmed,
      score: 30
    },
    {
      handleClick: () => {
        startWp()
      },
      path: '/user/set_wp',
      icon: 'icon-zjmm_icon',
      iconBgColor: '#F3F5FF',
      iconColor: '#7693CC',
      desc: '设置资金密码,保障资金安全',
      label: wp_confirmed ? '修改资金密码' : '设置资金密码',
      tip: wp_confirmed ? 'icon-wc' : 'icon-wwc',
      confirmed: wp_confirmed,
      score: 10
    },
    {
      handleClick: () => {
        startRealName()
      },
      icon: 'icon-shiming_icon',
      iconBgColor: '#FFEFE0',
      iconColor: '#FC9B41',
      label: '实名认证',
      desc: '保证隐私安全',
      tip: Boolean(real_name) ? 'icon-wc' : 'icon-wwc',
      confirmed: Boolean(real_name),
      score: 10
    },
    {
      handleClick: () => {
        startPhone()
      },
      icon: 'icon-phone_icon',
      iconBgColor: '#E4FBFA',
      iconColor: '#21C3BB',
      path: phone_confirmed ? '/user/phone_bound' : '/user/set_phone',
      label: phone_confirmed ? '修改手机' : '绑定手机',
      desc: '完成绑定后,账户更安全',
      tip: phone_confirmed ? 'icon-wc' : 'icon-wwc',
      confirmed: phone_confirmed,
      score: 15
    },
    {
      handleClick: () => {
        startSecretSecurity()
      },
      icon: 'icon-mibao_icon',
      iconBgColor: '#FFEAF3',
      iconColor: '#FF4693',
      path: enabled_security ? '/user/security_center' : '/user/set_security',
      label: enabled_security ? '修改密保' : '设置密保',
      desc: '更好保障账户安全',
      tip: enabled_security ? 'icon-wc' : 'icon-wwc',
      confirmed: enabled_security,
      score: 10
    },
    {
      handleClick: () => {
        startGoogle()
      },
      icon: 'icon-google_icon',
      iconBgColor: '#E1EFFF',
      iconColor: '#4593E7',
      path: verified_google ? '/user/authenticator' : '/user/set_authenticator',
      label: verified_google ? '更改谷歌验证器' : '设置谷歌验证器',
      desc: '账户验证,保障账户安全',
      tip: verified_google ? 'icon-wc' : 'icon-wwc',
      confirmed: verified_google,
      score: 10
    },
    {
      handleClick: () => {
        startEmail()
      },
      icon: 'icon-email_icon',
      iconBgColor: '#FFE0FD',
      iconColor: '#EC5CE5',
      label: email_confirmed ? '修改邮箱' : '绑定邮箱',
      desc: '用户接收账户异常通知',
      tip: email_confirmed ? 'icon-wc' : 'icon-wwc',
      confirmed: email_confirmed,
      score: 15
    },
    {
      handleClick: () => {
        !Boolean(t_id) ? authTg() : navigate('/user/telegram')
      },
      icon: 'icon-telegram_icon',
      iconBgColor: '#E7F2FF',
      iconColor: '#6FB0FF',
      label: 'Telegram',
      desc: '快捷登录,发红包',
      tip: Boolean(t_id) ? 'icon-wc' : 'icon-wwc',
      confirmed: Boolean(t_id)
    },
    {
      handleClick: () => {
        startPassword()
      },
      icon: 'icon-xgdlmm_icon',
      iconBgColor: '#FFF8EE',
      iconColor: '#FFAF46',
      path: '/user/changeSecurityFirstStep',
      label: '修改登录密码',
      desc: '定期修改,有效提高账户安全',
      tip: 'icon-wc',
      confirmed: false
    }
  ]

  // 计算安全分数
  const totalScore = data.reduce((sum, item) => sum + (item.score || 0), 0)
  const currentScore = data.reduce((sum, item) => {
    // 账户管理特殊处理：使用动态分数而不是根据confirmed状态
    if (item.label === '账户管理') {
      return sum + accountManageScore
    }
    return sum + (item.confirmed ? item.score || 0 : 0)
  }, 0)
  const scorePercent = totalScore ? currentScore / totalScore : 0

  // 计算未绑定完成的数量
  const uncompletedCount = data.filter(item => !item.confirmed).length - 2

  return {
    data,
    totalScore,
    currentScore,
    scorePercent,
    uncompletedCount,
    lastLoginIP: last_login_ip,
    lastLoginTime: last_login_at
  }
}

export default useSecurityScore
