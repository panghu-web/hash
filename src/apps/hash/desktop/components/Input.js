/**
 *
 * 表单组件
 */

import React from 'react'
import {
  color,
  space,
  typography,
  layout,
  border,
  background,
  borderRadius
} from 'styled-system'
import styled from 'styled-components'
import { CommonSpan } from './Text'
import { StartFlex } from './Flex'
import withField from 'hoc/withField'
import { Field, ErrorMessage } from 'formik'
import Icon from './IconFont'

export const Input = styled.input`
  ${color};
  ${space};
  ${typography};
  ${layout};
  ${border};
  ${background};
  ${borderRadius}
`
Input.defaultProps = {
  width: '70%',
  color: 'golds.5',
  height: '40px',
  border: 'none',
  background: 'none',
  textAlign: 'center'
}

export const TextField = withField(Input)
/**
 * 转账类型分子组件
 */
const InputItemLayout = styled.div`
  ${color};
  ${space};
  ${typography};
  ${layout};
  ${border};
  ${background};
`
InputItemLayout.defaultProps = {
  width: '100%',
  height: '45px',
  border: '1px solid',
  borderColor: '#D9C795',
  borderRadius: '5px'
}
export const InputItem = ({
  label,
  value,
  balance,
  handClick = value => {},
  showArrow = false,
  ...props
}) => {
  return (
    <StartFlex
      border="1px solid #ccc"
      borderRadius="5px"
      backgroundColor="#fff"
      px="10px"
      style={{ boxSizing: 'border-box', color: '#9d7e47' }}
    >
      <CommonSpan
        color="#aaa"
        lineHeight="40px"
        style={{ whiteSpace: 'nowrap' }}
      >
        {label}：
      </CommonSpan>
      <Input
        style={{ color: '#8e8e99' }}
        {...props}
        value={value}
        onChange={e => {
          handClick(e.target.value)
        }}
      />
      <CommonSpan active lineHeight="40px" ml="auto">
        {balance}
      </CommonSpan>
      {showArrow && (
        <Icon
          className="icon-return"
          style={{
            color: '#8e8e99',
            fontSize: '14px',
            marginLeft: '10px',
            transform: 'rotate(90deg)'
          }}
        />
      )}
    </StartFlex>
  )
}

export const ErrorText = styled.div`
  color: red;
`

/**
 *  下边框带金线Input
 */
export const TextInput = styled(Input)`
  width: 100%;
  height: 40px;
  border-radius: 6px;
  color: ${p => p.theme.colors.active};
  padding-left: 5px;
  border: 1px solid ${p => p.theme.colors.borderDark};
  box-sizing: border-box;
  &:focus {
    border-color: ${p => p.theme.colors.active};
  }
  &::placeholder {
    color: ${p => p.theme.colors['light-silver']};
  }
`

export const BoxTextInput = styled.input`
  background-color: ${p => p.theme.colors.navy};
  box-sizing: border-box;
  font-size: 14px;
  line-height: 48px;
  height: 48px;
  width: 100%;
  border-radius: 6px;
  padding: 0 10px;
  color: ${p => p.theme.colors.active};
  position: relative;
  border: 1px solid #ddd;
  &::placeholder {
    color: #7f7f7f;
    font-size: 14px;
  }
  &:focus {
    border-color: ${p => p.theme.colors.active};
  }
`
BoxTextInput.defaultProps = {
  type: 'text'
}

const InputB = ({ ...props }) => {
  return <BoxTextInput {...props} />
}
const InputErrorSetText = styled(ErrorText)`
  position: absolute;
  top: 48px;
  left: 0;
`
const InputA = withField(InputB)
export const BoxInput = ({ name, placeholder, error, ...props }) => (
  <div style={{ position: 'relative', flex: '1' }}>
    <Field
      name={name}
      placeholder={placeholder}
      {...props}
      component={InputA}
    />
    {!(
      window.location.pathname === '/login' ||
      window.location.pathname === '/register'
    ) && <ErrorMessage name={name} component={InputErrorSetText} />}
  </div>
)
