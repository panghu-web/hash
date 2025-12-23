import React from 'react'
import { CenterFlex } from 'components/El'

export default ({ odds, extraText = '', ...props }) => {
  return Boolean(odds?.length) ? (
    <CenterFlex
      width="auto"
      fontSize="16px"
      minWidth="200px"
      height="30px"
      border="1px solid #cf2020"
      borderRadius="5px"
      color="#cf2020"
      {...props}
    >
      {extraText}赔率：{odds.join('/')}
    </CenterFlex>
  ) : null
}
