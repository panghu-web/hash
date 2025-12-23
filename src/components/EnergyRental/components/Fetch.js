// 获取租赁需要进入页面后需要打的接口

import { Toast } from 'antd-mobile'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { fetchEnergyConfig, fetchRemain } from 'slices/energy'
import { fetchExchangeBalance } from 'slices/hash'

export default function EnergyFetch() {
  const dispatch = useDispatch()
  console.log('EnergyFetch')
  useEffect(() => {
    // 获取配置
    dispatch(fetchEnergyConfig()).catch(error => {
      error && Toast.fail(error.message || '获取租赁配置失败')
    })

    // 获取剩余能量和带宽
    dispatch(fetchRemain()).catch(error => {
      error && Toast.fail(error.message || '获取剩余能量和带宽失败')
    })
    // 获取汇率数据
    dispatch(fetchExchangeBalance()).catch(error => {
      error && Toast.fail(error.message || '获取汇率失败')
    })
  }, [dispatch])
  return null
}
