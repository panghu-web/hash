import React from 'react'
import { CenterFlex, StartFlex } from 'components/El'

export default ({ odds, extraText = '', ...props }) => {
  return Boolean(odds?.length) ? (
    <StartFlex {...props}>
      <CenterFlex
        width="auto"
        fontSize="12px"
        height="20px"
        border="1px solid #cf2020"
        borderRadius="5px"
        padding="10px"
        color="#cf2020"
      >
        {extraText}赔率：{odds.join('/')}
      </CenterFlex>
    </StartFlex>
  ) : null
}
