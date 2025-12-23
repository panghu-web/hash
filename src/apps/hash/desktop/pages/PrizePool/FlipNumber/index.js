import { CenterFlex, StartFlex, Text } from 'components/El'
import React from 'react'
import styled from 'styled-components'

// 判断是否为数字
function isNumber(value) {
  return typeof value === 'number' && !isNaN(value)
}

function formatIntegerToThousands(value) {
  const valueStr = String(Number(value).toFixed(2))

  const [integer, decimal] = valueStr.split('.')

  const formattedInteger = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ',')

  return decimal ? `${formattedInteger}.${decimal}` : formattedInteger
}

const NumberContainer = styled(CenterFlex)`
  height: auto;
  width: auto;
  background: linear-gradient(
    180deg,
    rgba(240, 248, 255, 1) 0%,
    rgba(220, 235, 255, 1) 100%
  );
  border: 1px solid #fff;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  padding: 0 8px;
  margin: 0 5px;
`

export default ({ value = '' }) => {
  const formattedValue = formatIntegerToThousands(value)
  const valueArr = String(formattedValue).split('')

  return (
    <StartFlex marginTop="15px" height="auto" width="auto">
      {valueArr.map((s, i) => {
        const isNum = isNumber(Number(s))

        return isNum ? (
          <NumberContainer key={i}>
            <Text fontBold="bold" fontSize="42px" color="#5080F6">
              {s}
            </Text>
          </NumberContainer>
        ) : (
          <Text key={i} fontBold="bold" fontSize="42px" color="#000">
            {s}
          </Text>
        )
      })}
    </StartFlex>
  )
}
