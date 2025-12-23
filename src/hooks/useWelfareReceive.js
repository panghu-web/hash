import { useState, useEffect, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { joinJob, checkJob } from 'slices/discount'
import { Toast } from 'antd-mobile'

export default (current = {}, isLoaded = true) => {
    const dispatch = useDispatch()
    const { isAuthenticated } = useSelector(state => state.user)
    const { id } = current
    const { loading } = useSelector(state => state.discount)
    const [data, setData] = useState([])
    // 获取活动流水列表
    const getList = useCallback(() => {
      if (isAuthenticated && id && isLoaded) {
            dispatch(checkJob(id))
            .then(res => {
                setData(res.data)
            })
            .catch(error => {
            })
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [dispatch, id, isAuthenticated])
    const handleReceiveSubmit = (amount) => {
        if (isAuthenticated) {
            if (!loading) {
                dispatch(joinJob(id, '', amount))
                .then(res => {
                    getList()
                    Toast.success('领取成功')
                })
                .catch(error => {
                    if (error?.code === 40070) {
                        Toast.fail('您已领取过该活动')
                    } else {
                        Toast.fail(error.message || '领取失败，请稍后再领取或联系客服')
                    }
                    
                })
            }
        } else {
            Toast.fail('您还未登录，请先登录')
        }
    }

    useEffect(() => {
       getList()
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return { data, loading, handleReceiveSubmit }
}
