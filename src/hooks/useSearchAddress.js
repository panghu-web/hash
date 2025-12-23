import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import * as queryString from 'query-string'
import { Toast } from 'antd-mobile'

//查询地址及历史地址
const useSearchAddress = () => {
  const { t } = useTranslation()
  const user = useSelector(state => state.user)
  const queryAddress = queryString.parse(window.location.search).address

  let historyAddressList = []
  try {
    historyAddressList =
      JSON.parse(localStorage.getItem('history_address')) || []
  } catch (e) {
    localStorage.setItem('history_address', JSON.stringify(historyAddressList))
  }
  const defaultAddress = queryAddress || user.address || ''
  const [address, setAddress] = useState(defaultAddress)
  const [searchValue, setSearchValue] = useState(address)
  const pathname = window.location.pathname

  const handleSelect = o => {
    let address = o || ''
    setAddress(address)
    setSearchValue(address)
    if (o) {
      let historyAddressList =
        JSON.parse(localStorage.getItem('history_address')) || []
      historyAddressList = historyAddressList.filter(s => s !== address)
      historyAddressList.unshift(address)
      localStorage.setItem(
        'history_address',
        JSON.stringify(historyAddressList.filter(s => Boolean(s)))
      )
    }
  }
  //登录状态设置为 user.address
  useEffect(() => {
    handleSelect(user.isAuthenticated ? user.address : '')
  }, [user.address, user.isAuthenticated, pathname])

  //点击查询输入框地址 searchValue
  const handleSearch = () => {
    if (searchValue) {
      handleSelect(searchValue)
    } else {
      Toast.fail(t('输入您的地址查询开奖结果'), 1)
    }
  }
  const wsParams = useMemo(() => {
    let token = 'Anonymous'
    if (
      !!address &&
      !!user.address &&
      address === user.address &&
      !!user.token
    ) {
      token = user.token
    } else if (!user.address && !address && !!user.token) {
      token = user.token
    }
    // 未登录时，传入地址 token
    // 登录时，传入token
    return {
      token,
      ...(user.isAuthenticated ? {} : { address })
    }
  }, [address, user.address, user.isAuthenticated, user.token])
  return {
    address,
    setAddress,
    searchValue,
    setSearchValue,
    historyAddressList: historyAddressList.filter(s => Boolean(s)),
    handleSearch,
    handleSelect,
    wsParams
  }
}

export default useSearchAddress
