import { useClickAway } from 'ahooks'
import React, { useRef, useState } from 'react'
import styled from 'styled-components'
import NoData from 'components/NoData'

const SelectContainer = styled.div`
  width: 100%;
  position: relative;
  margin-bottom: 5px;
`

const SelectTrigger = styled.div`
  height: 40px;
  border-radius: 8px;
  border: 1px solid #e7ebf9;
  background: #fff;
  padding: 0 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
`

const DropdownContainer = styled.div`
  background: #fff;
  border: 1px solid #e7ebf9;
  width: 100%;
  box-sizing: border-box;
  position: absolute;
  top: 45px;
  left: 0;
  z-index: 10;
  padding: 8px 0;
  max-height: 200px;
  overflow: auto;
  /* border-radius: 8px; */
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
`

const Option = styled.div`
  padding: 8px 12px;
  cursor: pointer;
  /* border-radius: 4px; */
  text-align: left;
  &:hover {
    background: #e1f1ff;
  }

  ${props =>
    props.selected &&
    `
    background: #e1f1ff;
    color: #1890ff;
  `}

  ${props =>
    props.disabled &&
    `
    cursor: not-allowed;
    opacity: 0.5;
    &:hover {
      background: transparent;
    }
  `}
`

const ArrowIcon = styled.span`
  border: solid #999;
  border-width: 0 2px 2px 0;
  display: inline-block;
  padding: 3px;
  transform: ${props => (props.open ? 'rotate(-135deg)' : 'rotate(45deg)')};
  transition: transform 0.2s;
`
const ValueText = styled.span`
  font-size: 14px;
  color: ${p => (p.disabled ? '#aab7cf' : '#575e71')};
`

const Select = ({
  valueMode = 'string',
  options = [], // 选项列表：[{label: string, value: any, disabled?: boolean}]
  value, // 当前选中值
  onChange, // 值改变回调
  placeholder = '请选择', // 占位文本
  disabled = false, // 是否禁用
  style = {}, // 容器样式
  triggerStyle = {},
  dropdownStyle = {}, // 下拉框样式
  optionStyle = {}, // 选项样式
  placeholderStyle = {}, 
  renderItem,
  renderButton,
  suffixIcon,
  ...props
}) => {
  const selectRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useClickAway(() => {
    setVisible(false)
  }, [selectRef])

  const handleSelect = option => {
    if (option.disabled) return
    if (valueMode === 'object') {
      onChange && onChange(option)
    } else {
      onChange && onChange(option.value)
    }
    setVisible(false)
  }

  const selectedOption = options.find(option => option.value === value)

  return (
    <SelectContainer {...props} ref={selectRef} style={style}>
      <SelectTrigger
        onClick={() => !disabled && setVisible(!visible)}
        style={{
          cursor: disabled ? 'not-allowed' : 'pointer',
          opacity: disabled ? 0.5 : 1,
          ...triggerStyle
        }}
      >
        {renderItem ? (
          selectedOption ? (
            renderItem(selectedOption)
          ) : (
            <ValueText style={placeholderStyle} disabled={true}>{placeholder}</ValueText>
          )
        ) : (
          <ValueText style={placeholderStyle} disabled={!Boolean(selectedOption?.label)}>
            {selectedOption?.label || placeholder}
          </ValueText>
        )}
        {suffixIcon ? suffixIcon(visible) : <ArrowIcon open={visible} />}
      </SelectTrigger>

      {visible && !disabled && (
        <DropdownContainer style={dropdownStyle}>
          {options.length > 0 ? (
            options.map((option, index) => (
              <Option
                key={index}
                selected={option.value === value}
                disabled={option.disabled}
                onClick={() => handleSelect(option)}
                style={optionStyle}
              >
                {renderItem ? renderItem(option) : option.label}
              </Option>
            ))
          ) : (
            <Option disabled>
              <NoData height="100%" />
            </Option>
          )}
          {renderButton && renderButton()}
        </DropdownContainer>
      )}
    </SelectContainer>
  )
}

export default Select
