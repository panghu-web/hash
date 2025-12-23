import { useMemo } from 'react'
import { useSelector } from 'react-redux'
import useStartBehavior from './useStartBehavior'

/**
 * 安全锁提示逻辑 Hook
 * @param {string} current - 当前操作类型
 * @returns {Object} 包含验证列表、通过状态等信息
 */
export const useSecurityLockTips = ({ current = 'default' }) => {
  const { cards = [] } = useSelector(state => state.cards)

  const {
    startEmail,
    startGoogle,
    startSecretSecurity,
    startWp,
    startRealName,
    startPhone,
    startTrcBindAddress,
    startBindBank,
    startBindBopay,
    startBindAlipay,
    startBindKpay,
    startBindTopay,
    startBindGopay
  } = useStartBehavior()

  const {
    email_confirmed,
    wp_confirmed,
    two_factor_auth = {},
    phone_confirmed,
    real_name,
    address
  } = useSelector(state => state.user)
  const { currency } = useSelector(state => state.wallet)
  const { enabled_google = false, enabled_security = false } =
    two_factor_auth || {}

  // 可验证列表配置
  const verificationList = useMemo(
    () => [
      {
        label: '资金密码',
        handleClick: startWp,
        icon: 'icon-zjmm_icon',
        iconBgColor: '#DCE5F5',
        iconColor: '#7693CC',
        confirmed: wp_confirmed
      },
      {
        label: '实名认证',
        handleClick: startRealName,
        icon: 'icon-shiming_icon',
        iconBgColor: '#FFEFE0',
        iconColor: '#FC9B41',
        confirmed: Boolean(real_name)
      },
      {
        label: '绑定手机',
        handleClick: startPhone,
        icon: 'icon-phone_icon',
        iconBgColor: '#E4FBFA',
        iconColor: '#21C3BB',
        confirmed: phone_confirmed
      },
      {
        label: '绑定邮箱',
        handleClick: startEmail,
        icon: 'icon-email_icon',
        iconBgColor: '#FFE0FD',
        iconColor: '#EC5CE5',
        confirmed: email_confirmed
      },
      {
        label: '设置密保',
        handleClick: startSecretSecurity,
        icon: 'icon-mibao_icon',
        iconBgColor: '#FFEAF3',
        iconColor: '#FF4693',
        confirmed: enabled_security
      },
      {
        label: '谷歌验证器',
        handleClick: startGoogle,
        icon: 'icon-google_icon',
        iconBgColor: '#E1EFFF',
        iconColor: '#4593E7',
        confirmed: enabled_google
      },
      {
        label: 'TRC绑定地址',
        handleClick: startTrcBindAddress,
        icon: 'icon-google_icon',
        iconBgColor: '#E1EFFF',
        iconColor: '#4593E7',
        confirmed: Boolean(address)
      },
      {
        label: 'TRX地址',
        handleClick: startTrcBindAddress,
        img:
          currency === '0'
            ? require('assets/currency/USDT.png')
            : require('assets/currency/TRX.png'),
        iconBgColor:
          currency === '0'
            ? '#CDF5E9'
            : currency === '1'
            ? '#FFEFE0'
            : '#E4FBFA',
        iconColor:
          currency === '0'
            ? '#21C3BB'
            : currency === '1'
            ? '#FC9B41'
            : '#21C3BB',
        confirmed: Boolean(address)
      },
      {
        label: '绑定波币',
        handleClick: startBindBopay,
        img: require('assets/recharge/bopay.png'),
        confirmed: cards?.find(i => i?.name === 'bopay')?.items?.length > 0
      },
      {
        label: '绑定银行卡',
        handleClick: startBindBank,
        img: require('assets/recharge/bankpay.png'),
        confirmed: cards?.find(i => i?.name === 'bank')?.items?.length > 0
      },
      {
        label: '绑定支付宝',
        handleClick: startBindAlipay,
        img: require('assets/recharge/alipay.png'),
        confirmed: cards?.find(i => i?.name === 'alipay')?.items?.length > 0
      },
      {
        label: '绑定K-Plus',
        handleClick: startBindKpay,
        img: require('assets/recharge/kkpay.png'),
        confirmed: cards?.find(i => i?.name === 'kkpay')?.items?.length > 0
      },
      {
        label: '绑定TOPAY',
        handleClick: startBindTopay,
        img: require('assets/recharge/topay.png'),
        confirmed: cards?.find(i => i?.name === 'topay')?.items?.length > 0
      },
      {
        label: '绑定GOPAY',
        handleClick: startBindGopay,
        img: require('assets/recharge/gopay.png'),
        confirmed: cards?.find(i => i?.name === 'gopay')?.items?.length > 0
      }
    ],
    [
      startWp,
      wp_confirmed,
      startRealName,
      real_name,
      startPhone,
      phone_confirmed,
      startEmail,
      email_confirmed,
      startSecretSecurity,
      enabled_security,
      startGoogle,
      enabled_google,
      startTrcBindAddress,
      address,
      currency,
      startBindBopay,
      cards,
      startBindBank,
      startBindAlipay,
      startBindKpay,
      startBindTopay,
      startBindGopay
    ]
  )

  // 验证规则配置
  const verificationRules = useMemo(
    () => ({
      default: {
        mustList: ['资金密码'],
        optionalList: ['绑定手机', '绑定邮箱', '谷歌验证器', '设置密保']
      },
      绑定谷歌: {
        mustList: ['资金密码'],
        optionalList: ['设置密保']
      },
      绑定邮箱: {
        mustList: ['资金密码']
      },
      修改邮箱: {
        optionalList: ['绑定手机', '谷歌验证器']
      },
      绑定手机: {
        mustList: ['资金密码']
      },
      修改资金密码: {
        optionalList: ['绑定手机', '绑定邮箱', '谷歌验证器', '设置密保']
      },
      修改密保: {
        optionalList: ['绑定手机', '绑定邮箱', '谷歌验证器', '设置密保']
      },
      设置密保: {
        mustList: ['资金密码']
      },
      修改登录密码: {
        optionalList: ['绑定手机', '绑定邮箱', '谷歌验证器', '设置密保']
      },
      数据锁: {
        mustList: ['设置密保'],
        optionalList: ['资金密码', '谷歌验证器']
      },
      账户管理: {
        mustList: ['资金密码']
      },
      TRC绑定地址: {
        mustList: ['资金密码'],
        optionalList: ['绑定手机', '绑定邮箱', '谷歌验证器', '设置密保']
      },
      TRC提现: {
        mustList: ['资金密码', 'TRC绑定地址'],
        optionalList: ['绑定手机', '绑定邮箱', '谷歌验证器', '设置密保']
      },

      修改地址: {
        mustList: ['资金密码'],
        optionalList: ['绑定手机', '绑定邮箱', '谷歌验证器', '设置密保']
      },
      'USDT/TRC提现': {
        mustList: ['资金密码', 'TRX地址'],
        optionalList: ['绑定手机', '绑定邮箱', '谷歌验证器']
      },
      CNY提现: {
        mustList: ['资金密码', '绑定手机', '绑定银行卡']
      },
      绑定TRC20地址: {
        mustList: ['资金密码'],
        optionalList: ['绑定手机', '绑定邮箱', '谷歌验证器']
      },
      修改TRC20地址: {
        mustList: ['资金密码'],
        optionalList: ['绑定手机', '绑定邮箱', '谷歌验证器']
      },
      波币提现: {
        mustList: ['资金密码', '绑定波币', '绑定银行卡'],
        optionalList: ['绑定手机', '绑定邮箱', '谷歌验证器']
      },
      支付宝提现: {
        mustList: ['资金密码', '绑定支付宝'],
        optionalList: ['绑定手机', '绑定邮箱', '谷歌验证器']
      },
      银行卡提现: {
        mustList: ['资金密码', '绑定银行卡'],
        optionalList: ['绑定手机', '绑定邮箱', '谷歌验证器']
      },
      'K-Plus提现': {
        mustList: ['资金密码', '绑定K-Plus', '绑定银行卡'],
        optionalList: ['绑定手机', '绑定邮箱', '谷歌验证器']
      },
      绑定支付宝: {
        mustList: ['资金密码'],
        optionalList: ['绑定手机', '绑定邮箱', '谷歌验证器']
      },
      '绑定K-Plus': {
        mustList: ['资金密码'],
        optionalList: ['绑定手机', '绑定邮箱', '谷歌验证器']
      },
      绑定波币: {
        mustList: ['资金密码'],
        optionalList: ['绑定手机', '绑定邮箱', '谷歌验证器']
      },
      TOPAY提现: {
        mustList: ['资金密码', '绑定TOPAY'],
        optionalList: ['绑定手机', '绑定邮箱', '谷歌验证器']
      },
      绑定TOPAY: {
        mustList: ['资金密码'],
        optionalList: ['绑定手机', '绑定邮箱', '谷歌验证器']
      },
      GOPAY提现: {
        mustList: ['资金密码', '绑定GOPAY'],
        optionalList: ['绑定手机', '绑定邮箱', '谷歌验证器']
      },
      绑定GOPAY: {
        mustList: ['资金密码'],
        optionalList: ['绑定手机', '绑定邮箱', '谷歌验证器']
      },
      当前功能: {
        optionalList: ['绑定手机', '绑定邮箱', '谷歌验证器']
      },
      能量租赁: {
        mustList: ['资金密码']
      }
    }),
    []
  )

  // 根据当前操作类型获取验证规则
  const currentRule = verificationRules[current] || verificationRules.default

  // 计算必须完成的验证项
  const mustList = useMemo(() => {
    return (
      currentRule?.mustList
        ?.map(label => verificationList.find(item => item.label === label))
        .filter(Boolean) || []
    )
  }, [currentRule, verificationList])

  // 计算可选验证项
  const optionalList = useMemo(() => {
    const optionalListTemp =
      currentRule?.optionalList
        ?.map(label => verificationList.find(item => item.label === label))
        .filter(Boolean) || []

    // 如果可选项中有任意一项已完成，则返回空数组
    return optionalListTemp.some(item => item?.confirmed)
      ? []
      : optionalListTemp
  }, [currentRule, verificationList])

  // 判断是否通过验证
  const isPassed = useMemo(() => {
    const mustPassed = mustList.every(item => item?.confirmed)
    const optionalPassed =
      optionalList.length === 0 || optionalList.some(item => item?.confirmed)
    return mustPassed && optionalPassed
  }, [mustList, optionalList])

  // 获取未完成的必须项
  const uncompletedMustList = useMemo(() => {
    return mustList.filter(item => !item?.confirmed)
  }, [mustList])

  // 获取未完成的可选项
  const uncompletedOptionalList = useMemo(() => {
    return optionalList.filter(item => !item?.confirmed)
  }, [optionalList])

  return {
    verificationList,
    verificationRules,
    currentRule,
    mustList,
    optionalList,
    uncompletedMustList,
    uncompletedOptionalList,
    isPassed,
    // 辅助方法
    findVerificationItem: label =>
      verificationList.find(item => item.label === label),
    hasUncompletedMust: uncompletedMustList.length > 0,
    hasUncompletedOptional: uncompletedOptionalList.length > 0
  }
}

export default useSecurityLockTips
