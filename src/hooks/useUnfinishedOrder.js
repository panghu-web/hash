import React, { useCallback, useState } from 'react'
import { useDispatch } from 'react-redux'
import { Toast } from 'antd-mobile'
import { fetchRechargeLog } from 'slices/recharge'
import { setShowModal } from 'slices/ui'
import { StartFlex, Text } from 'components/El'

const useUnfinishedOrder = ({ reCreateOrderCallback = null }) => {
  const dispatch = useDispatch()
  const [unfinishedOrder, setUnfinishedOrder] = useState(null)

  const reCreateOrder = useCallback(
    async data => {
      if (!data) {
        Toast.fail('没有查询到未完成订单参数', 2)
        return
      }
      reCreateOrderCallback &&
        reCreateOrderCallback({
          data,
          isFixedInline: ['rgalipay', 'bank'].includes(data.channel_name)
        })
    },
    [reCreateOrderCallback]
  )

  const openUnfinishedTipModal = useCallback(
    data => {
      dispatch(
        setShowModal({
          type: 'Message',
          extra: {
            title: '温馨提示',
            Custom: (
              <StartFlex height="auto" flexDirection="column" padding="0 15px">
                <Text color={'#575e71'} fontSize="14px" textAlign="center">
                  您有一笔笔订单尚未完成，支付金额为{data?.amount}
                  元，是否前往支付？
                </Text>
              </StartFlex>
            ),
            confirmText: '前往支付',
            onConfirm: () => {
              reCreateOrder(data)
            }
          }
        })
      )
    },
    [dispatch, reCreateOrder]
  )

  const checkUnfinishedOrder = useCallback(async () => {
    try {
      const res = await dispatch(
        fetchRechargeLog({
          page: 1,
          limit: 1,
          filters: {
            channel_name_in: ['rgalipay', 'bank'],
            status: 'pending'
          }
        })
      )
      const _data = res?.data?.[0]
      if (!_data) return false
      setUnfinishedOrder(_data)
      setTimeout(() => {
        openUnfinishedTipModal(_data)
      }, 10)
      return true
    } catch (e) {
      console.error('Error checking unfinished order:', e)
      return false
    }
  }, [openUnfinishedTipModal, dispatch])

  return {
    checkUnfinishedOrder,
    openUnfinishedTipModal,
    unfinishedOrder,
    reCreateOrder
  }
}

export default useUnfinishedOrder
