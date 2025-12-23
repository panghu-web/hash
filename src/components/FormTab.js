import React from 'react'
import { CenterFlex, Text } from 'components/El'

export default ({ style = {}, handleClick = () => {}, ...props }) => {
  const { active, label } = props
  return (
    <CenterFlex
      width="auto"
      height="auto"
      style={{ position: 'relative', ...style }}
      onClick={() => {
        handleClick(props)
      }}
      {...props}
    >
      <Text
        fontSize="18px"
        fontWeight="450"
        color={active ? 'active' : '#909fbb'}
        style={{ position: 'relative', zIndex: 1 }}
      >
        {label}
      </Text>
      {active && (
        <CenterFlex
          width="60%"
          height="8px"
          borderRadius="4px"
          bg="#e7ebf9"
          style={{
            position: 'absolute',
            bottom: '-2px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 0
          }}
        />
      )}
    </CenterFlex>
  )
}
