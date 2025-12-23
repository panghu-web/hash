/**
 * 安全中心各种组件
 */

import React from 'react'
import styled from 'styled-components'
import { BetweenFlex } from '../Flex'
import { CommonSpan } from '../Text'
import Icon from '../IconFont'

const ItemLayout = styled(BetweenFlex)`
  height: 44px;
  box-sizing: border-box;
  border-bottom: 1px solid rgba(192, 215, 255, 0.15);
  position: relative;
`
/**
 * 账号组件
 */

export const UserName = ({ data }) => (
  <ItemLayout>
    <CommonSpan color="main">账号</CommonSpan>
    <CommonSpan color="main">{data.username}</CommonSpan>
  </ItemLayout>
)

/**
 * 提款密码
 */

export const WithdrawPassword = ({ data, handWithdraw }) => (
  <ItemLayout onClick={() => handWithdraw()}>
    <CommonSpan color="main">提款密码</CommonSpan>
    <div>
      <CommonSpan active={data.wp_confirmed ? false : true} mr="2">
        {data.wp_confirmed ? '' : '未设置'}
      </CommonSpan>
      <Icon className="icon-return" />
    </div>
  </ItemLayout>
)

/**
 * 修改登录密码
 */

export const LoginPassword = ({ handLog }) => (
  <ItemLayout onClick={() => handLog()} style={{ border: 'none' }}>
    <CommonSpan color="#aaa" fontSize="12px">
      登录密码
    </CommonSpan>
    <div>
      <CommonSpan color="#7f7f7f" fontSize="12px" mr="2">
        修改
      </CommonSpan>
      <Icon
        className="icon-return"
        style={{ color: '#4f4f4f', fontSize: '12px' }}
      />
    </div>
  </ItemLayout>
)

/**
 * 手机号码
 */
export const PhoneNumber = ({ data, handPhone }) => (
  <ItemLayout onClick={() => handPhone()}>
    <CommonSpan color="main">手机号码</CommonSpan>
    <div>
      <CommonSpan active={data.phone_confirmed ? false : true} mr="2">
        {data.phone_confirmed ? data.phone : '未绑定'}
      </CommonSpan>
      <Icon
        className="icon-return"
        style={{ display: data.phone_confirmed ? 'none' : 'inline-block' }}
      />
    </div>
  </ItemLayout>
)

/**
 * 电子邮箱
 */
export const Email = ({ data, handEmail }) => (
  <ItemLayout onClick={() => handEmail()} style={{ border: 'none' }}>
    <CommonSpan color="#aaa" fontSize="12px">
      邮箱
    </CommonSpan>
    <div>
      <CommonSpan
        color={data.email ? '#7f7f7f' : 'active'}
        mr="2"
        fontSize="12px"
      >
        {data.email ? data.email : '未设置'}
      </CommonSpan>
      <Icon
        className="icon-return"
        style={{
          color: '#7f7f7f',
          fontSize: '12px',
          display: data.email_confirmed ? 'none' : 'inline-block'
        }}
      />
    </div>
  </ItemLayout>
)

/**
 * 实名认证
 */
export const Certification = ({ data, handIndent }) => (
  <ItemLayout onClick={() => handIndent()}>
    <CommonSpan color="main">实名认证</CommonSpan>
    <div>
      <CommonSpan active={data.ident_confirmed ? false : true} mr="2">
        {data.ident_confirmed ? '已认证' : '未设置'}
      </CommonSpan>
      <Icon
        className="icon-return"
        style={{ display: data.ident_confirmed ? 'none' : 'inline-block' }}
      />
    </div>
  </ItemLayout>
)

/**
 * 银行卡绑定
 */
export const BankBind = ({ data, handBank }) => (
  <ItemLayout onClick={() => handBank()}>
    <CommonSpan color="main">银行卡绑定</CommonSpan>
    <div>
      <CommonSpan active={data.card_confirmed ? false : true} mr="2">
        {data.card_confirmed ? '已设置' : '未设置'}
      </CommonSpan>
      <Icon
        className="icon-return"
        style={{ display: data.card_confirmed ? 'none' : 'inline-block' }}
      />
    </div>
  </ItemLayout>
)
