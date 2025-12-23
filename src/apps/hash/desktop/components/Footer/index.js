import { BetweenFlex, CenterFlex, Text } from 'components/El'
import CONFIG from 'config'
import React from 'react'
export default ({ ...props }) => {
  return (
    <CenterFlex
      bg="#E7EBF9"
      height="43px"
      marginTop="20px"
      style={{
        position: 'absolute',
        bottom: 0,
        flexWrap: '1'
      }}
      {...props}
    >
      <BetweenFlex width="1300px">
        <Text color="#909FBB" fontSize="16px">
          "{CONFIG.site_name}娱乐"由{CONFIG.site_name}娱乐公司 所属和经营
        </Text>
        <Text color="#909FBB" fontSize="16px">
          {CONFIG.site_name}娱乐 © 版权所有 侵权必究
        </Text>
      </BetweenFlex>
    </CenterFlex>
  )
}
