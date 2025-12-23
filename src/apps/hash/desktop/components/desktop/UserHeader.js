import React from 'react'
import { StartFlex, Text, BetweenFlex } from 'components/El'

export default ({ title = '标题', right = null, ...props }) => {
  return (
    <BetweenFlex height="72px" {...props}>
      <StartFlex width="auto">
        {typeof title === 'string' && (
          <Text
            fontSize="20px"
            fontWeight="500"
            style={{ fontFamily: 'PingFangSC' }}
          >
            {title}
          </Text>
        )}
        {typeof title === 'object' && title}
      </StartFlex>
      {right}
    </BetweenFlex>
  )
}
