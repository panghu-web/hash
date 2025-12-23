import React from 'react'
import styled from 'styled-components'
import CONFIG from 'config'
import { navigate } from '@reach/router'
import { Text } from 'components/El'

const Wrap = styled.div`
  display: inline-flex;
  justify-content: space-between;
  align-items: center;
  width: ${p => p.width};
  height: ${p => p.height};
  position: relative;
  box-sizing: border-box;
`
const Logo = styled.img``
const Right = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  margin-left: 3px;
`

export default ({
  width = CONFIG?.logo_size?.[0],
  height = CONFIG?.logo_size?.[1],
  fontSize = '14px',
  subFontSize = '12px',
  domainFontSize = '14px',
  ...props
}) => {
  return (
    <Wrap
      onClick={() => {
        navigate('/')
      }}
      style={{
        gap: '4px'
      }}
      {...props}
    >
      <Logo src={CONFIG?.logo} height={height} width={width} />
      <Right>
        <Text
          style={{ whiteSpace: 'nowrap' }}
          fontSize={fontSize}
          color="#575E71"
          fontWeight="bold"
        >
          {CONFIG.site_name}哈希
        </Text>

        <Text
          style={{ whiteSpace: 'nowrap', lineHeight: domainFontSize }}
          fontSize={domainFontSize}
          color="active"
          fontWeight="bold"
        >
          {CONFIG?.domain}
        </Text>

        <Text fontSize={subFontSize} color="#575e71" fontWeight="bold">
          {CONFIG?.alias_domain}
        </Text>
      </Right>
    </Wrap>
  )
}
