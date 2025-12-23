/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import Select from './Select'

import provData from '../../data/prov.json'
import { Stack } from 'components/Layout'
import { fetchCities } from 'slices/card'
import Label from 'components/Form/Label'
import Inline from 'components/Form/Layout'
import Box from 'components/Box'
import { normalizeAddress } from 'utils'
import useData from 'hooks/useData'

export const parseData = data =>
  data
    .map(i => ({ label: i, value: i }))
    .reduce((acc, i) => acc.concat([i]), [])

/**
 * 省份选择器
 * @param data
 * @param handleChange
 * @param props
 * @returns {*}
 * @constructor
 */
export const ProvSelect = ({ data = provData, handleChange, ...props }) => (
  <Select
    onChange={({ value }) => handleChange(value)}
    options={parseData(data)}
    {...props}
  />
)

ProvSelect.propTyps = {
  handleChange: PropTypes.func.isRequired,
  data: PropTypes.array.isRequired
}

/**
 * 城市选择器
 * @param prov
 * @param onChange
 * @param value
 * @param props
 * @returns {*}
 * @constructor
 */
export const CitySelect = ({ prov, handleChange, value, ...props }) => {
  const [{ data = [] }, loading] = useData({ action: fetchCities, prov })

  useEffect(() => {
    const v = normalizeAddress(value, data) || data[0]
    handleChange(v)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data])
  return (
    <Select
      cacheOptions
      isLoading={loading}
      value={value}
      onChange={({ value }) => handleChange(value)}
      options={parseData(data)}
      {...props}
    />
  )
}

CitySelect.propTypes = {
  prov: PropTypes.string.isRequired,
  handleChange: PropTypes.func.isRequired,
  value: PropTypes.string
}

/**
 * 默认的关联地址组件
 * @param prov
 * @param city
 * @param loading
 * @param labelProps
 * @param onProvChange
 * @param onCityChange
 * @returns {*}
 * @constructor
 */
export const AddressForm = ({
  prov,
  city,
  labelProps = { width: 75 },
  onProvChange,
  onCityChange
}) => (
  <Stack>
    <Inline>
      <Label {...labelProps}>省份: </Label>
      <Box width={200}>
        <ProvSelect value={prov} data={provData} handleChange={onProvChange} />
      </Box>
    </Inline>
    <Inline>
      <Label {...labelProps}>城市: </Label>
      <Box width={200}>
        <CitySelect prov={prov} value={city} handleChange={onCityChange} />
      </Box>
    </Inline>
  </Stack>
)
