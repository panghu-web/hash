import React, { Fragment } from 'react'
import styled from 'styled-components'
import { StartFlex } from 'components/El'
import Balance from './Balance'
import DepositChannel from './DepositChannel'
import DepositAmount from './DepositAmount'
import Service from 'components/Service'
import KindTips from './KindTips'
import DepositButtonGroup from './DepositButtonGroup'

const View = styled(StartFlex)`
  height: auto;
  flex-direction: column;
  padding: 15px 10px;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 0 12px 0 #cfdff0;
  margin-top: 10px;
`

export const DepositForm = props => {
  return (
    <Fragment>
      <View>
        <Balance {...props} />
        <DepositChannel {...props} />
        <DepositAmount {...props} />
      </View>
      <Service />
      <KindTips {...props} />
      <DepositButtonGroup {...props} />
    </Fragment>
  )
}
