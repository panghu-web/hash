/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

/**
 * 银行卡信息联动组件
 */

import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCardInfo } from 'slices/card'
import { debounce } from 'throttle-debounce'

const withBankInfo = Component => props => {
  const dispatch = useDispatch()
  const { loading } = useSelector(state => state.card)
  const [info, setInfo] = useState({})
  const [validate, setValidate] = useState(false)
  const [account, setAccount] = useState('')
  const [error, setError] = useState(props.error)

  const updateCardInfo = debounce(500, () => {
    setError(null)
    if (account) {
      dispatch(fetchCardInfo(account))
        .then(({ data }) => {
          if (data.validated) {
            setInfo(data)
            if (props.handleCardInfoUpdate) {
              props.handleCardInfoUpdate(data)
            }
          } else {
            setError(data)
          }
        })
        .catch(console.warn)
    }
  })
  useEffect(() => {
    if (validate) {
      updateCardInfo()
      setValidate(false)
    }
  }, [dispatch, updateCardInfo, validate])
  return (
    <Component
      account={account}
      loading={loading}
      cardInfo={info}
      error={error}
      handleValidate={() => {
        setValidate(true)
      }}
      handleChangeAccount={value => setAccount(value)}
      {...props}
    />
  )
}

export default withBankInfo
