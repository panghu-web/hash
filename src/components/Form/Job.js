/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import React from 'react'
import Inline from 'components/Form/Layout'
import Checkbox from 'components/Form/Checkbox'
import Text from 'components/Text'
import { fetchAvailableJobs } from 'slices/jobs'
import { Label } from 'components/Form/Label'
import useData from 'hooks/useData'

/**
 * 活动参与表单控件
 */

/**
 * 活动勾选组件
 * @param title
 * @param id
 * @param value
 * @param handleChange
 * @returns {*}
 * @constructor
 */
export const JobCheckbox = ({ title, id, value, handleChange }) => {
  const checked = id === value
  const handleCheck = () => {
    handleChange({ value: id, checked: !checked })
  }
  return (
    <Inline>
      <Checkbox checked={checked} onClick={handleCheck} />
      <Text onClick={handleCheck}>{title}</Text>
    </Inline>
  )
}

export const JobField = ({ className = '', job, labelProps, ...props }) => (
  <Inline className={className}>
    <Label {...labelProps}>参加活动:</Label>
    <JobCheckbox {...job} {...props} />
  </Inline>
)

export const JobList = ({ value, ...props }) => {
  const [{ data }, loading] = useData({ action: fetchAvailableJobs })
  const t = !loading && data && data.length > 0 && data[0]
  return t ? <JobField value={value} job={data[0]} {...props} /> : null
}

export default JobList
