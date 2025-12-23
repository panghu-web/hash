import React from 'react'
import styled from 'styled-components'
import { StartFlex } from 'components/El'

const Com = styled(StartFlex)`
  padding-left: 8px;
  border-left: 3px solid #4080ff;
  width: auto;
  height: 14px;
  line-height: 14px;
  color: #575e71;
  font-weight: 600;
  font-size: 14px;
`
export default ({ title = '' }) => {
  return <Com>{title}</Com>
}
