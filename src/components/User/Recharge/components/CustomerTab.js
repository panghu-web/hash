import React from 'react'
// import styled from 'styled-components'
import { StartFlex, Text, CenterFlex } from 'components/El'

const CustomerTab = ({
  amountList = [],
  values,
  setFieldValue,
  setFieldTouched
}) => {
  return (
    <StartFlex flexWrap="wrap" height="auto" mt="10px">
      {amountList.map((s, i) => {
        const active = Number(s) === values.amount
        return (
          <CenterFlex
            key={i}
            width="19%"
            height="28px"
            borderRadius="8px"
            mb="5px"
            bg={active ? 'active' : '#e7ebf9'}
            mr={(i + 1) % 5 === 0 ? '0' : '1.25%'}
            onClick={() => {
              setTimeout(() => {
                setFieldTouched('amount', true)
              }, 0)
              setFieldValue('amount', Number(s))
            }}
          >
            <Text
              fontSize="12px"
              lineHeight="28px"
              color={active ? '#fff' : '#575e71'}
            >
              {s}
            </Text>
          </CenterFlex>
        )
      })}
    </StartFlex>
  )
}
export default CustomerTab
