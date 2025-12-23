import { BetweenFlex } from 'components/El'
import React, { useState, useRef, useEffect } from 'react'
import styled from 'styled-components'

// 样式
const Container = styled(BetweenFlex)`
  gap: 8px;
  width: 100%;
`

const InputBox = styled.input`
  height: 40px;
  text-align: center;
  font-size: 18px;
  border: 1px solid #ccc;
  border-radius: 8px;
  outline: none;
  transition: border-color 0.3s;
  background-color: ${props => (props.value ? '#ebf0f6' : '#fff')};
  color: ${props => (props.value ? props.colors.game_primary : '#999')};
  flex: 1;
  padding: 0;
  min-width: 1px;
  &:focus {
    border-color: #007bff;
    background-color: #ffffff;
  }
  ${p =>
    p.isValid &&
    `
          background-color:#ffe8e8;
          border:1px solid #ff3636;
          &:focus {
                border: 1px solid #ff3636;
            }
 
  `}
`

const SplitInput = ({
  disabledArr = [],
  size = 6,
  onComplete = () => {},
  value = '',
  type = 'number',
  isValid,
  validateForm,
  ...props
}) => {
  const inputsRef = useRef([])

  // 新增一个 state 保存内部值（如果想要的话，也可以完全用外部 value）
  // 但建议内部值同步外部 value：
  const [values, setValues] = useState(Array(size).fill(''))

  // 每当外部 value 改变时，更新内部状态
  useEffect(() => {
    const valArr = value ? value.split('').slice(0, size) : []
    const paddedValues = Array(size)
      .fill('')
      .map((_, i) => valArr[i] || '')
    setValues(paddedValues)
  }, [value, size])

  const handleChange = (e, index) => {
    const val = e.target.value.slice(0, 1)
    const newValues = [...values]
    newValues[index] = val
    setValues(newValues)

    const fullValue = newValues.join('')
    // 如果是最后一位且有值，触发表单验证
    if (index === size - 1 && val) {
      onComplete(fullValue) // 等待值设置完成
      validateForm && validateForm()
    } else if (val && index < size - 1) {
      onComplete(fullValue)
      inputsRef.current[index + 1].focus()
    } else {
      onComplete(fullValue)
    }
  }

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !values[index] && index > 0) {
      inputsRef.current[index - 1].focus()
    }
  }

  const handlePaste = e => {
    const pasteData = e.clipboardData.getData('text').slice(0, size)
    const newValues = pasteData.split('')
    const paddedValues = Array(size)
      .fill('')
      .map((_, i) => newValues[i] || '')
    setValues(paddedValues)

    const lastFilledIndex = newValues.length - 1
    if (lastFilledIndex >= 0) {
      inputsRef.current[lastFilledIndex].focus()
    } else {
      inputsRef.current[0].focus()
    }

    if (paddedValues.every(v => v)) {
      onComplete(paddedValues.join('')) // 等待值设置完成
      validateForm && validateForm() // 粘贴完整内容时也触发验证
    }
  }

  return (
    <Container onPaste={handlePaste} {...props}>
      {values.map((val, idx) => (
        <InputBox
          isValid={isValid}
          key={idx}
          inputMode="numeric"
          pattern="[0-9]*"
          type={type}
          disabled={disabledArr.includes(idx)}
          value={val}
          maxLength="1"
          colors="active"
          onChange={e => handleChange(e, idx)}
          onKeyDown={e => handleKeyDown(e, idx)}
          ref={el => (inputsRef.current[idx] = el)}
        />
      ))}
    </Container>
  )
}

export default SplitInput
