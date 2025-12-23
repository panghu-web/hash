// 优惠活动 hook

import { useCallback, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchDiscounts, fetchSitesJjobs } from 'slices/discount'

export const useDiscount = () => {
  const dispatch = useDispatch()
  const { isAuthenticated } = useSelector(state => state.user)

  const fetchDiscountsData = useCallback(() => {
    if (isAuthenticated) {
      dispatch(fetchSitesJjobs())
    } else {
      dispatch(fetchDiscounts())
    }
  }, [dispatch, isAuthenticated])
  // 获取活动列表 登录/未登录使用不同接口请求
  useEffect(() => {
    fetchDiscountsData()
  }, [fetchDiscountsData])
}
