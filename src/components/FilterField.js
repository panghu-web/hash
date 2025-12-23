/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import React from 'react'
import Flex from 'components/Flex'
import Space from 'components/Space'
import { Label } from 'components/Form'
import { getToday } from 'utils'
import Button from 'components/Button'

/**
 * 过滤器字段
 **/

/**
 * 普通文字过滤选项
 * @param filters
 * @param field
 * @param value
 * @param label
 * @param onFilter
 * @returns {*}
 * @constructor
 */
export const TextFilterField = ({ filters, field, value, label, onFilter }) => {
  return (
    <Button
      variant={value === filters[field] ? 'primary' : 'outline'}
      active={value === filters[field]}
      onClick={() => {
        onFilter(field, value)
      }}
    >
      {label} - {value}
    </Button>
  )
}

/**
 * 日期过滤选项字段
 * @param filters
 * @param label
 * @param data
 * @param onFilter
 * @returns {*}
 * @constructor
 */
export const DateTimeFilterField = ({
  filters,
  label,
  field,
  value,
  q,
  onFilter
}) => (
  <Flex alignItems={'center'}>
    <Space mx={1}>
      <Label>{label}: </Label>
      <input
        value={filters[field]}
        onChange={e => onFilter(field, e.target.value)}
      />
      {q.map(days => (
        <TextFilterField
          key={days.value}
          filters={filters}
          value={days.value}
          label={days.label}
          onFilter={(f, v) => {
            const today = getToday()
            const fmt = 'YYYY-MM-DD HH:mm:ss'
            const begin = today.subtract(v, 'day')
            const end = today
            const qs = `${begin.format(fmt)} ~ ${end.format(fmt)}`
            onFilter(field, qs)
          }}
        />
      ))}
    </Space>
  </Flex>
)

/**
 * 渲染过滤字段
 * @param label
 * @param data
 * @param rest
 * @returns {*}
 */
export const FilterField = ({ label, data, ...rest }) => {
  return (
    <Flex alignItems={'center'} key={label}>
      <Space mx={1}>
        <Label>{label}: </Label>
        {data.map(({ type, ...props }, index) => {
          const Field = filterFields[type || 'text']
          return <Field key={index} {...props} {...rest} />
        })}
      </Space>
    </Flex>
  )
}

/**
 * 过滤字段对应的组件映射对象
 */
const filterFields = {
  datetime: DateTimeFilterField,
  text: TextFilterField
}

export default FilterField
