import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { setShowModal } from 'slices/ui'
import { Toast } from 'antd-mobile'
import { navigate } from '@reach/router'
import { copyTextToClipboard } from 'utils'
import { useState, useCallback } from 'react'
import { setCardDetail } from 'slices/user'

/**
 * TRC20 策略
 */
const trc20Strategy = {
  getActionName: operation => {
    console.log(operation, 'operation')
    const actionMap = {
      watch: 'getAddressDetail',
      copy: 'getAddressDetail',
      delete: 'deleteAddress'
    }
    return actionMap[operation]
  },

  handleWatchSuccess: ({ data, item, setIsShowDetail, address_detail }) => {
    // TRC20 使用 Redux 存储的 address_detail
    setIsShowDetail(true)
  },

  handleCopySuccess: ({
    props,
    item,
    address_detail,
    copyTextToClipboard,
    Toast,
    t
  }) => {
    const { address } = props || {}

    const detailText = address || address_detail
    if (detailText) {
      copyTextToClipboard(detailText)
      Toast.success(t('复制成功'), 2)
    } else {
      console.warn('复制失败', props)
    }
  },

  canDirectCopy: (item, address_detail) => {
    return !!address_detail
  },

  getDirectCopyText: (item, address_detail) => {
    return address_detail
  }
}

/**
 * Card 策略
 */
const cardStrategy = {
  getActionName: operation => {
    const actionMap = {
      watch: 'getCardDetail',
      copy: 'getCardDetail',
      delete: 'delCard'
    }
    return actionMap[operation]
  },

  handleWatchSuccess: ({
    data,
    item,
    setIsShowDetail,
    triggerUpdate,
    dispatch,
    ...props
  }) => {
    setIsShowDetail(true)
  },

  handleCopySuccess: ({
    data,
    item,
    address_detail,
    copyTextToClipboard,
    Toast,
    t,
    dispatch,
    props
  }) => {
    console.log(data, item, props, 'data')

    const detailText = props?.account || ''

    // Dispatch to Redux instead of modifying item directly
    dispatch(setCardDetail({ id: item.id, account: detailText }))

    if (detailText) {
      copyTextToClipboard(detailText)
      Toast.success(t('复制成功'), 2)
    } else {
      Toast.fail('获取地址失败', 2)
    }
  },

  canDirectCopy: (item, card_details) => {
    return !!card_details[item.id]
  },

  getDirectCopyText: (item, card_details) => {
    return card_details[item.id]
  }
}

/**
 * 策略工厂
 */
const getStrategy = paymentType => {
  return paymentType === 'TRC20' ? trc20Strategy : cardStrategy
}

/**
 * 支付策略 Hook
 */
export const usePaymentStrategies = () => {
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const { address_detail, card_details } = useSelector(state => state.user)
  const [, forceUpdate] = useState({})

  // 强制更新函数
  const triggerUpdate = useCallback(() => {
    forceUpdate({})
  }, [])

  // 通用安全密码弹窗
  const showSecurityModal = (next, item, onSuccess) => {
    console.log(next, 'next')
    const extra = {
      next,
      type: item.type || item.name,
      onSuccess
    }

    // 卡片操作需要 cardId
    if ((item.type || item.name) !== 'TRC20' && item.id) {
      extra.cardId = item.id
    }

    dispatch(setShowModal({ type: 'securityPassword', extra }))
  }

  // 查看详情
  const handleWatch = (item, setIsShowDetail, externalTriggerUpdate) => {
    const paymentType = item.type || item.name
    const strategy = getStrategy(paymentType)
    const actionName = strategy.getActionName('watch')

    showSecurityModal(actionName, item, ({ data, ...props }) => {
      strategy.handleWatchSuccess({
        data,
        item,
        dispatch,
        setIsShowDetail,
        triggerUpdate: externalTriggerUpdate || triggerUpdate,
        ...props
      })
    })
  }

  // 复制
  const handleCopy = item => {
    const paymentType = item.type || item.name
    const strategy = getStrategy(paymentType)

    // 优先使用缓存的数据
    if (
      strategy.canDirectCopy(
        item,
        paymentType === 'TRC20' ? address_detail : card_details
      )
    ) {
      const directText = strategy.getDirectCopyText(
        item,
        paymentType === 'TRC20' ? address_detail : card_details
      )
      copyTextToClipboard(directText)
      Toast.success(t('复制成功'), 5)
      return
    }

    // 如果没有缓存数据，调用接口获取
    const actionName = strategy.getActionName('copy')
    showSecurityModal(actionName, item, ({ props }) => {
      console.log(props, 'props')
      setTimeout(() => {
        strategy.handleCopySuccess({
          props,
          item,
          address_detail,
          copyTextToClipboard,
          Toast,
          t,
          dispatch
        })
      }, 100)
    })
  }

  // 删除
  const handleDelete = item => {
    const paymentType = item.type || item.name
    const strategy = getStrategy(paymentType)
    const actionName = strategy.getActionName('delete')

    showSecurityModal(actionName, item, () => {
      Toast.success(t('删除成功'), 2)
      navigate('/user/safety', { replace: true })
    })
  }

  return {
    handleWatch,
    handleCopy,
    handleDelete
  }
}
