/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import React from 'react'
import { Circle } from 'styled-spinkit'
import styled from 'styled-components'
import BackgroundLayout from './BackgroundLayout'

const Layout = styled.div`
  display: ${props => (props.visible ? 'block' : 'none')};
  position: fixed;
  width: 150px;
  height: 150px;
  z-index: 5;
  top: 30%;
  left: 34%;
`
const Layout2 = styled.div`
  position: fixed;
  width: 100%;
  height: 100%;
  z-index: 500;
  top: 0;
  left: 0;
  -background: rgba(0, 0, 0, 0.3);
`
/**
 * 进入游戏loading
 */
export default ({ loading = true }) => (
  <Layout visible={loading}>
    <Circle size="40" color="active" />
  </Layout>
)

/**
 * 普通网络状态loading
 */

export const PrimaryLoading = () => (
  <Layout2>
    <Layout visible>
      <Circle size="40" color="active" />
    </Layout>
  </Layout2>
)

/**
 * 当切换到个人中心时时显示的页面
 */

export const MainLoading = () => (
  <Layout visible>
    <BackgroundLayout />
    <Circle size="40" color="#4080FF" />
  </Layout>
)

/**
 * 滚动加载表单loading
 */

export const ListLoading = () => (
  <Layout2>
    <Layout visible>
      <Circle size="40" color="lightGrey" />
    </Layout>
  </Layout2>
)
