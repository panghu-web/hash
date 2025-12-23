import React, { useState } from 'react'
import styled from 'styled-components'
import { DatePicker as Picker, List } from 'antd-mobile'

const Layout = styled.div`
  width: 100%;
  .am-list-line {
    padding-right: 10px !important;
  }
  .am-list-item {
    padding: 0 !important;
    height: 44px;
    background: none !important;
    :active {
      background: none !important;
    }
    :hover {
      background: none !important;
    }
  }
  .am-list-content {
    color: ${p => p.theme.colors['light-silver']} !important;
    font-size: 12px !important;
  }
  .am-list-extra {
    color: ${p => p.theme.colors.active} !important;
    font-size: 12px !important;
  }
  .am-list-arrow,
  .am-list-arrow-horizontal {
    color: red !important;
  }
`
const DatePicker = ({ handClick }) => {
  const [value, setValue] = useState('')
  return (
    <Layout>
      <Picker
        mode="date"
        title="选择日期"
        extra="请选择日期"
        minDate={new Date(1900, 1, 1, 0, 0, 0)}
        maxDate={new Date(2020, 1, 1, 23, 59, 59)}
        value={value}
        onChange={date => {
          setValue(date)
          handClick(date)
        }}
      >
        <List.Item>生日</List.Item>
      </Picker>
    </Layout>
  )
}
export default DatePicker
