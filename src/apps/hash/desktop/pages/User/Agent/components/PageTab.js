import React from 'react'
import styled from 'styled-components'
import { CenterFlex, AroundFlex, Text } from 'components/El'
import { useTranslation } from 'react-i18next'
import { navigate } from '@reach/router'

const TabItem = styled(CenterFlex)`
  position: relative;
  flex: 1 1 20%;
  cursor: pointer;
`

export default ({ data = [], tabIndex }) => {
  const { t } = useTranslation()
  return (
    <AroundFlex
      height="40px"
      borderRadius="8px"
      // style={{ position: 'fixed', top: '44px', zIndex: 1, maxWidth: '500px' }}
    >
      {data.map((s, i) => {
        const active = tabIndex === s.value
        return (
          <TabItem
            // borderRadius={
            //   i === 0
            //     ? '8px 0 0 8px'
            //     : i === data.length - 1
            //     ? '0 8px 8px 0'
            //     : '8px'
            // }
            width="auto"
            fontSize="14px"
            key={i}
            style={{
              boxSizing: 'border-box'
            }}
            // bg={active ? '#5180f6' : '#f6f9fe'}
            color={active ? '#4080FF' : '#000'}
            active={active}
            onClick={() => {
              navigate(`/user/promote?tabIndex=${s.value}`)
            }}
          >
            <Text
              style={{
                borderBottom: active
                  ? '3px solid #4080FF'
                  : '3px solid transparent',
                display: 'inline-block'
              }}
              fontSize="16px"
              color={active ? '#4080FF' : '#6476a0'}
            >
              {t(s.label)}
            </Text>
          </TabItem>
        )
      })}
    </AroundFlex>
  )
}
