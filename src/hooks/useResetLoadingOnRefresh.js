import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { setBetLotteryLoading } from 'slices/lottery'
import { showLoading } from 'slices/loading'

/**
 * 页面刷新后强制重置loading状态的hook
 */
const useResetLoadingOnRefresh = () => {
  const dispatch = useDispatch()

  useEffect(() => {
    // 页面加载时强制重置所有loading状态
    console.log('页面刷新，强制重置所有loading状态')
    dispatch(setBetLotteryLoading(false))
    dispatch(showLoading(false))
  }, [dispatch])

  return null
}

export default useResetLoadingOnRefresh
