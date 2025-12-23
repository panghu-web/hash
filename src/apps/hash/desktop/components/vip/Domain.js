import React from 'react'
import styled from 'styled-components'
import CenterFlex, { BetweenFlex } from '../Flex'
import { CommonSpan } from '../Text'
import Button from '../Button'

const InLeft = styled(BetweenFlex)`
  width: 100%;
  height: 40px;
  border-radius: 6px;
  padding: 0 10px;
  margin-bottom: 7px;
  border: 1px solid ${p => p.theme.colors.borderDark};
  input::placeholder {
    color: ${p => p.theme.colors['light-silver']};
  }
`
const InRight = styled.div`
  width: 100%;
  height: 40px;
`
const Text = styled.div``
const TextError = styled.div`
  color: red;
  margin-bottom: 10px;
`
export const Enter = ({ ShowModel, Onchange, textError, permissionDomain }) => {
  return (
    <>
      <InLeft>
        <input
          onChange={e => Onchange(e.target.value)}
          onBlur={e => Onchange(e.target.value)}
          placeholder="输入5-10位数或字母组合"
          min="5"
          max="10"
          type="text"
          style={{
            width: '100%',
            border: '1px solid transparent',
            padding: '8px 4px',
            background: 'transparent',
            color: '#9d7e47'
          }}
        />
        <Text>
          <CommonSpan active>.vip</CommonSpan>
        </Text>
      </InLeft>

      {!!textError && <TextError>{textError}</TextError>}
      <InRight>
        {permissionDomain.code === 1 ? (
          <Button disabled={true} variant="other" width="100%" height="100%">
            审核中...
          </Button>
        ) : (
          <Button
            variant="primary"
            width="100%"
            height="100%"
            style={{
              border: 'none'
            }}
            onClick={() => ShowModel()}
          >
            立即申请
          </Button>
        )}
      </InRight>
    </>
  )
}
const TextCenter = styled(CenterFlex)`
  height: 35px;
  width: 100%;
  color: ${p => p.theme.colors.active};
`

export const DomainText = ({ domain }) => {
  return <TextCenter>{domain}</TextCenter>
}
