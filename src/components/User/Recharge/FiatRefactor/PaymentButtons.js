import React, { useMemo } from 'react'
// import { navigate } from '@reach/router'
import { useSelector, useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Toast } from 'antd-mobile'
import Icon from 'components/IconFont'
import { FadingCircle } from 'styled-spinkit'
import useService from 'hooks/useService'
import CurrencyIcon from 'components/CurrencyIcon'
import { CenterFlex, Text } from 'components/El'
import { FAIT_INFO } from 'enum'
import { setShowModal } from 'slices/ui'
import { fetchkkpayInfo } from 'slices/recharge'
import { setCurrency } from 'slices/wallet'

export default props => {
  const {
    channel,
    channels = [],
    handleSubmit,
    validateForm,
    loading,
    values
    // checkUnfinishedOrder
  } = props
  const { real_name = '' } = useSelector(state => state.user)
  const { bopayData, kkpayData } = useSelector(state => state.recharge)
  const { cards = [] } = useSelector(state => state.cards)
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const kkpay_confirmed =
    cards.find(i => i.name === 'kkpay')?.confirmed || false
  const checkRealName = ['rgalipay', 'kkpay'].includes(channel?.name)

  const active = useMemo(() => {
    return checkRealName
      ? Boolean(values.amount) && Boolean(values.real_name)
      : Boolean(values.amount)
  }, [values, checkRealName])
  const { download } = FAIT_INFO[channel?.name] || {}
  const { handleOpenServiceModel } = useService()

  return (
    <CenterFlex
      height="60px"
      bg="#fff"
      style={{
        position: 'fixed',
        bottom: 0,
        maxWidth: '500px',
        zIndex: 4,
        left: '50%',
        transform: 'translateX(-50%)'
      }}
      boxShadow="0 0 12px 0 #cfdff0"
      padding="0 10px"
    >
      {['gopay', 'okpay', 'topay'].includes(channel?.name) && (
        <CenterFlex
          height="40px"
          width="48%"
          borderRadius="8px"
          mr="10px"
          bg="#e1f1ff"
          onClick={() => {
            download && window._open(download, '_blank')
          }}
        >
          <CurrencyIcon
            type={channels.find(item => item.name === channel?.name)?.name}
            width="14px"
          />
          <Text color="active" fontSize="14px" ml="4px">
            {t('下载')}
            {channels.find(item => item.name === channel?.name)?.alias}
          </Text>
        </CenterFlex>
      )}
      <CenterFlex
        height="40px"
        width="48%"
        borderRadius="8px"
        mr="10px"
        bg="#e1f1ff"
        onClick={() => handleOpenServiceModel()}
      >
        <Icon className={'icon-kefu'} color="active" />
        <Text color="active" fontSize="14px" ml="4px">
          {t('联系客服')}
        </Text>
      </CenterFlex>
      <CenterFlex
        height="40px"
        width="48%"
        borderRadius="8px"
        bg={active ? 'active' : '#c5cee0'}
        onClick={async () => {
          if (loading || !active) return
          // if (['rgalipay', 'bank'].includes(channel?.name)) {
          //   if (await checkUnfinishedOrder()) return
          // }

          validateForm().then(e => {
            const errorsText = Object.values(e).join(',')
            if (errorsText) {
              Toast.fail(errorsText, 1.5)
            } else if (
              channel?.name === 'bopay' &&
              bopayData.url &&
              Number(bopayData.balance) < Number(values.amount)
            ) {
              dispatch(
                setShowModal({
                  type: 'InsufficientBalance',
                  extra: { channel }
                })
              )
            } else if (
              channel?.name === 'kkpay' &&
              kkpayData.url &&
              Number(kkpayData.balance) < Number(values.amount)
            ) {
              dispatch(
                setShowModal({
                  type: 'InsufficientBalance',
                  extra: { channel }
                })
              )
            } else {
              if (checkRealName && !Boolean(real_name) && values.real_name) {
                dispatch(
                  setShowModal({
                    type: 'BindRealName',
                    extra: {
                      values,
                      onComfirm: () => {
                        if (channel?.name === 'kkpay' && !kkpay_confirmed) {
                          dispatch(
                            fetchkkpayInfo({
                              real_name: values.real_name || ''
                            })
                          )
                        }
                      }
                    }
                  })
                )
              } else {
                if (channel.withdraw_guide) {
                  dispatch(
                    setShowModal({
                      type: 'ChangeChannel',
                      extra: {
                        onComfirm: () => {
                          // 切换到usdt
                          dispatch(setCurrency('0'))
                        },
                        onCancel: () => {
                          handleSubmit()
                        }
                      }
                    })
                  )
                } else {
                  handleSubmit()
                }
              }
            }
          })
        }}
      >
        {loading ? (
          <>
            <CenterFlex width="18px" height="18px">
              <FadingCircle size={16} color={'white'} />
            </CenterFlex>
            <Text fontSize="14px" color="white" ml="5px">
              {t('提交中')}...
            </Text>
          </>
        ) : (
          <Text fontSize="14px" color={active ? 'white' : '#909fbb'}>
            {t('立即充值')}
          </Text>
        )}
      </CenterFlex>
    </CenterFlex>
  )
}
