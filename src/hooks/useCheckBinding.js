import { Toast } from 'antd-mobile'
import { useTranslation } from 'react-i18next'
import { useSelector, useDispatch } from 'react-redux'
import { setShowModal } from 'slices/ui'
import useStartBehavior from './useStartBehavior'

//认证状态拦截器
const useCheckBinding = () => {
  const { t } = useTranslation()
  const user = useSelector(state => state.user)
  const { startLogin } = useStartBehavior()
  const {
    isAuthenticated,
    address,
    phone_confirmed, // 当前的账号手机号是否已经绑定
    email_confirmed, // 当前的账号邮箱是否已经绑定
    address_confirmed,
    wp_confirmed,
    security,
    two_factor_auth
  } = user
  const is_dangerous = security?.is_dangerous
  const enabled_google = two_factor_auth?.enabled_google || false // 是否开启谷歌验证器
  const verified_google = two_factor_auth?.verified_google || false // 是否绑定谷歌验证器
  const { currency } = useSelector(state => state.wallet)
  const { cards = [] } = useSelector(state => state.cards)
  const card_confirmed = cards.some(s => s.confirmed)
  const currentCurrencyConfirmedMap = {
    0: {
      confirm: !address,
      modalType: 'UnboundAddress'
    },
    1: {
      confirm: !address,
      modalType: 'UnboundAddress'
    },
    3: {
      confirm: !card_confirmed,
      modalType: 'UnboundCards'
    }
  }
  const dispatch = useDispatch()
  const openDangerousUsers = () => {
    let data = {
      entrance: 'dangerous',
      hideTitleTag: true,
      title: '验证地址',
      activeTab: '验证地址',
      hideTab: true,
      values: { address },
      onOk: (data = {}) => {
        Toast.success(t('验证成功！'), 2)
      }
    }
    dispatch(
      setShowModal({
        type: 'UnBindingAddress',
        extra: { ...data }
      })
    )
  }
  const handleCheckBinding = (callback, _currency) => {
    const c = _currency !== undefined ? _currency : currency
    const currentCurrencyConfirmed = currentCurrencyConfirmedMap[c]
    if (!isAuthenticated) {
      startLogin()
    } else if (!wp_confirmed) {
      dispatch(
        setShowModal({
          type: 'UnboundFundPassword',
          extra: { title: '资金安全提示' }
        })
      )
    } else if (currentCurrencyConfirmed?.confirm) {
      callback && callback()
      dispatch(
        setShowModal({
          type: currentCurrencyConfirmed?.modalType
        })
      )
    } else {
      callback && callback()
    }
  }
  const handleCheckBindingDangerous = (callback, _extra = {}) => {
    const currentCurrencyConfirmed = currentCurrencyConfirmedMap[currency]
    if (!isAuthenticated) {
      startLogin()
    } else if (!wp_confirmed) {
      dispatch(
        setShowModal({
          type: 'UnboundFundPassword',
          extra: { title: '资金安全提示' }
        })
      )
    } else if (is_dangerous) {
      openDangerousUsers()
    } else if (currentCurrencyConfirmed.confirm) {
      callback && callback()
      dispatch(
        setShowModal({
          type: currentCurrencyConfirmed.modalType
        })
      )
    } else {
      callback && callback()
    }
  }

  const handleCheckGoogleAuthenticator = (callback, _currency) => {
    const c = _currency !== undefined ? _currency : currency
    const currentCurrencyConfirmed = currentCurrencyConfirmedMap[c]
    if (!isAuthenticated) {
      startLogin()
    } else if (!wp_confirmed) {
      dispatch(
        setShowModal({
          type: 'UnboundFundPassword',
          extra: { title: '资金安全提示' }
        })
      )
    } else if (!verified_google) {
      dispatch(setShowModal({ type: 'BindingGoogleAuthenticator', extra: { zIndex: 20 } }))
    } else if (verified_google && !enabled_google) {
      dispatch(setShowModal({ type: 'OpenGoogleAuthenticator', extra: { zIndex: 20 } }))
    } else if (is_dangerous) {
      dispatch(setShowModal({ type: 'RiskyUsersAddress', extra: { zIndex: 20 }}))
    } else if (currentCurrencyConfirmed.confirm) {
      callback && callback()
      dispatch(
        setShowModal({
          type: currentCurrencyConfirmed.modalType
        })
      )
    } else {
      callback && callback()
    }
  }

  const handleCheckBindingWp = callback => {
    if (!isAuthenticated) {
      startLogin()
    } else if (!wp_confirmed) {
      dispatch(
        setShowModal({
          type: 'UnboundFundPassword',
          extra: { title: '资金安全提示' }
        })
      )
    } else {
      callback && callback()
    }
  }

  const handleCheckBindingWpAndAddress = callback => {
    if (!isAuthenticated) {
      startLogin()
    } else if (!wp_confirmed) {
      dispatch(setShowModal({ type: 'CheckBindingPhoneOrEmail' }))
    } else if (!phone_confirmed && !email_confirmed) {
      dispatch(setShowModal({ type: 'CheckBindingPhoneOrEmail' }))
    } else {
      callback && callback()
    }
  }

  const handleCheckBindingWpDangerous = callback => {
    if (!isAuthenticated) {
      startLogin()
    } else if (!wp_confirmed) {
      dispatch(
        setShowModal({
          type: 'UnboundFundPassword',
          extra: { title: '资金安全提示' }
        })
      )
    } else if (is_dangerous) {
      openDangerousUsers()
    } else {
      callback && callback()
    }
  }

  const handleOpenBindingAddress = (_extra = {}, callback) => {
    let data = {
      noSecurityPassword: Boolean(address_confirmed)
    }
    if ((address && address_confirmed) || _extra?.isCallback) {
      data.onOk = (data = {}) => {
        if (callback) {
          callback(data)
        } else {
          Toast.success(t('验证成功！'), 2)
        }
      }
    }
    if (address) {
      data.hideTitleTag = true
      data.title = '验证地址'
      data.activeTab = '验证地址'
      data.hideTab = true
      data.values = { address }
    }
    if (address && !address_confirmed) {
      // 已绑定未验证
      dispatch(
        setShowModal({
          type: 'PreBindingAddress',
          extra: { ...data, ..._extra }
        })
      )
    } else {
      dispatch(
        setShowModal({
          type: 'UnBindingAddress',
          extra: { ...data, ..._extra }
        })
      )
    }
  }

  return {
    handleCheckBinding,
    handleCheckBindingWp,
    handleCheckBindingDangerous,
    handleCheckBindingWpDangerous,
    handleCheckBindingWpAndAddress,
    handleCheckGoogleAuthenticator,
    handleOpenBindingAddress
  }
}
export default useCheckBinding
