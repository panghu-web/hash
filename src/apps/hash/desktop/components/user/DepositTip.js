/**
 *
 * 存款提示
 */
import React from 'react'
import styled from 'styled-components'
import CenterFlex from '../Flex'
import { CommonSpan } from '../Text'
import withServer from 'hoc/withServer'

const AmountTipLayout = styled.div`
  margin-top: 8px;
`
const ServerHelp = () => (
  <CommonSpan active fontSize="12px">
    &nbsp;在线客服
  </CommonSpan>
)
const ServerLink = withServer(ServerHelp)
export const AmountTip = () => (
  <AmountTipLayout>
    <div
      style={{
        fontSize: '12px',
        color: '#EC808D',
        lineHeight: '16px'
      }}
    >
      【温馨提示】建议存入特殊金额，以便款项能更快匹配到账。
    </div>
    <div
      style={{
        fontSize: '12px',
        color: '#8E8E99',
        lineHeight: '16px'
      }}
    >
      （例如：7659、9527、13569、20000.33）
    </div>
  </AmountTipLayout>
)

export const DepositBottomHelp = () => (
  <CenterFlex mt="8px" height="20px">
    <CommonSpan color="silver" fontSize="12px">
      如需帮助，请联系
    </CommonSpan>
    <ServerLink k="payment_cs" />
  </CenterFlex>
)
