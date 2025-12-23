/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import React from 'react'
import PropTypes from 'prop-types'
import hasData from 'hoc/hasData'
import Select from 'components/Form/Select'
import { components } from 'react-select'
import BankImage from 'components/BankImage'
import bankData from 'data/bank'
import Text from 'components/Text'
import Inline from 'components/Form/Layout'

const BankSelectOption = ({ value, label }) => (
  <Inline>
    <BankImage code={value} />
    <Text>{label}</Text>
  </Inline>
)

const BankOption = ({ innerProps, isDisabled, data }) => {
  return !isDisabled ? (
    <div {...innerProps}>
      <BankSelectOption {...data} />
    </div>
  ) : null
}

const SingleValue = ({ children, ...props }) => (
  <components.SingleValue {...props}>
    <BankSelectOption {...props.data} />
  </components.SingleValue>
)

/**
 * 银行卡选择组件
 * @param data
 * @param props
 * @returns {*}
 * @constructor
 */
export const BankSelect = ({ data: options, handleChange, ...props }) => {
  return (
    <Select
      options={options}
      onChange={({ value }) => handleChange(value)}
      components={{ SingleValue, Option: BankOption }}
      {...props}
    />
  )
}

BankSelect.propTypes = {
  data: PropTypes.array.isRequired,
  handleChange: PropTypes.func.isRequired,
  value: PropTypes.string
}

export const parseBankData = bankData =>
  Object.keys(bankData)
    .map(code => ({
      value: code,
      label: bankData[code]
    }))
    .reduce((acc, i) => acc.concat([i]), [])

export const bankOptions = parseBankData(bankData)

export default hasData(bankOptions)(BankSelect)
