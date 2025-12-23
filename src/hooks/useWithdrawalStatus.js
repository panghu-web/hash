import { useState, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Toast } from 'antd-mobile'
import { useDebounceFn } from 'ahooks'
import {
    withdrawalFast,
    withdrawalCancel,
    fetchWithdrawalsList,
    fetchWithdrawalsDetail,
    setResultData,
    fetchHandleFee
} from 'slices/withdrawal'
import { setShowModal } from 'slices/ui'
import { setLocalCache } from 'utils'
import { toDayAndTomorrowTimeList } from 'components/Filter'

export default () => {
    const dispatch = useDispatch()
    const { loading } = useSelector(state => state.withdrawal)
    const [waitingData, setWaitingData] = useState(null)
    const [feesData, setFeesData] = useState(null)

    const getWithdrawalsDetail = useCallback(async(order_no) => {
        try {
            const res = await dispatch(fetchWithdrawalsDetail(order_no))
            if (res?.data) {
                dispatch(setResultData(res?.data))
            } else {
                Toast.fail('获取失败')
            }
            
        } catch (error) {
           Toast.fail(error.message || '获取失败')
        }
       
    }, [dispatch])
    
    // 加速提款
    const onFastWithdrawal = useCallback(async(data) => {
        try {
            const result = await dispatch(withdrawalFast({ order_no: data.order_no || data.bill_no }))
            if (result) {
                setLocalCache(data.order_no, Date.now() + 1000 * 60 * 30)
                dispatch(setResultData(result))
                Toast.success('提款已加速')
            }
        } catch (error) {
            Toast.fail(error.message || '提款加速失败')
        }
    }, [dispatch])

   // 取消提款
    const onCancelWithdrawal = useCallback((data, callback) => {
        dispatch(setShowModal({
            type: 'CancelWithdrawal',
            extra: {
                onComfirm: async() => {
                     try {
                        const result = await dispatch(withdrawalCancel({ order_no: data.order_no || data.bill_no }))
                        if (result) {
                            callback && callback()
                            dispatch(setResultData(result))
                            Toast.success('提款已取消')
                        }
                    } catch (error) {
                        Toast.fail(error.message || '取消提款失败')
                    }
                }
            }
        }))
       
    }, [dispatch])

    const getWithdrawalsList = useCallback(async() => {
        try {
           const res = await dispatch(fetchWithdrawalsList({ filters: { status: 'pending', w_type: 'balance', created_dr: toDayAndTomorrowTimeList[0]?.value} }))
           if (res?.data?.length >  0) {
                setWaitingData(res.data[0])
           } else {
            setWaitingData(null)
           }
        } catch (error) { setWaitingData(null) }
        
    }, [dispatch])

    // 💡 防抖版本的手续费计算函数
    const { run: getHandleFee } = useDebounceFn(
        async ({ w_type, amount }) => {
            if (!amount) return
            try {
                const data = await dispatch(fetchHandleFee({ w_type, amount }))
                if (data) {
                    setFeesData(data)
                }
            } catch (error) {}
        },
        { wait: 500 } // 输入结束 500ms 后才调用
    )
    return {
      loading,
      waitingData,
      feesData,
      setFeesData,
      getHandleFee,
      onFastWithdrawal,
      onCancelWithdrawal,
      getWithdrawalsList,
      getWithdrawalsDetail
    }
}
