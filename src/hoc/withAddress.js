/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */
/**
 * 省市级联高阶组件
 */

import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProv, validateCity } from 'slices/card'

export const withAddress = (Component, prov) => props => {
  const dispatch = useDispatch()
  const [state, setState] = useState(prov)
  const [cities, setCities] = useState([])
  const loading = useSelector(state => state.card.loading)
  const [province, setProvince] = useState([])

  const updateCities = prov => {
    dispatch(validateCity({ prov }))
      .then(({ data }) => {
        if (props.onCitiesUpdate) props.onCitiesUpdate(data)
        setCities(data)
      })
      .catch(console.warn)
  }

  useEffect(() => {
    dispatch(fetchProv()).then(resp => {
      setProvince(resp.data)
    })
  }, [dispatch])

  useEffect(() => {
    if (state) {
      updateCities(state)
    }
  }, [state])

  return (
    <Component
      {...props}
      province={province}
      loading={loading}
      state={state}
      cities={cities}
      handleProvSelect={setState}
    />
  )
}
