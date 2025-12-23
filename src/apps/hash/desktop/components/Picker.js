/**
 *
 * 定制符合项目picker组件
 */

import React from 'react'
import styled from 'styled-components'
import { Picker as Select, List } from 'antd-mobile'

const Layout = styled(List)`
  flex: 1;
  .am-list-item {
    position: relative;
    border: 1px solid rgba(241, 244, 255, 1);
    box-sizing: border-box;
    border-radius: 6px;
    vertical-align: middle;
    overflow: hidden;
    height: 30px;
    min-height: 30px;
    padding-left: 5px;
  }

  .am-list-line {
    padding-right: 5px !important;
  }

  .am-list-extra {
    font-size: 12px !important;
    flex: 1 !important;
    color: #333 !important;
    text-align: left !important;
  }
  .am-list-arrow,
  .am-list-arrow-horizontal {
    color: red !important;
  }
  .am-list-body .am-list-item:last-child {
    border-bottom: 1px solid rgba(241, 244, 255, 1);
  }
`

const Picker = ({ data, value, handClick, dismissText = '选择', cols = 1 }) => (
  <Layout>
    <Select
      data={data}
      value={[value]}
      cols={cols}
      onChange={value => {
        handClick(value[0])
      }}
      dismissText={dismissText}
    >
      <List.Item key={value} arrow="horizontal"></List.Item>
    </Select>
  </Layout>
)

export default Picker
