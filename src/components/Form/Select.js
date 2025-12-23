/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */
import React from 'react'
import Select from 'react-select'
import AsyncSelect from 'react-select/async'

export { AsyncSelect }

const defaultTheme = theme => ({
  ...theme,
  borderRadius: 0,
  colors: {
    ...theme.colors,
    primary25: 'hotpink',
    primary: 'black'
  }
})

export default ({ theme = defaultTheme, value, defaultValue, ...props }) => {
  const selectedOption =
    (typeof value === 'object'
      ? value
      : props.options.filter(x => x.value === (value || defaultValue))[0]) || ''
  return <Select theme={theme} value={selectedOption} {...props} />
}
