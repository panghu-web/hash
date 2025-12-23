import { useClickAway } from 'ahooks'
import React, { useRef, useState } from 'react'
import styled, { keyframes } from 'styled-components'
import { BetweenFlex, Img, StartFlex, Text } from './El'

// 下拉动画
const dropdownIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(-10px) translateZ(0);
  }
  to {
    opacity: 1;
    transform: translateY(0) translateZ(0);
  }
`

const dropdownOut = keyframes`
  from {
    opacity: 1;
    transform: translateY(0) translateZ(0);
  }
  to {
    opacity: 0;
    transform: translateY(-10px) translateZ(0);
  }
`

const DropdownMenu = styled.div`
  border-radius: 6px;
  background: #f6f9fe;
  border: 1px solid #e7ebf9;
  height: auto;
  width: 100%;
  box-sizing: border-box;
  position: absolute;
  top: calc(${props => props.height} + 5px);
  left: 0;
  z-index: 10;
  padding: 10px;
  max-height: 200px;
  overflow-y: auto;
  transform: translateZ(0);
  will-change: transform, opacity;
  text-rendering: optimizeLegibility;
  animation: ${props => (props.isClosing ? dropdownOut : dropdownIn)} 0.2s
    ease-out forwards;
`

const DropdownItem = styled(BetweenFlex)`
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover:not([disabled]) {
    transform: scale(1.03) translateZ(0);
    background: ${props =>
      props.isSelected ? 'var(--active)' : 'rgba(206, 28, 13, 0.08)'};

    span {
      color: ${props => (props.isSelected ? '#fff' : 'var(--active)')} !important;
      font-weight: 600 !important;
      transition: all 0.2s ease-out;
    }
  }
`

const DropdownSelect = ({
  options,
  selectedValue,
  setSelectedValue,
  labelFormatter,
  selectedFormatter, // 可选：专门用于格式化选中显示框的内容
  name = '',
  minValue = null,
  maxValue = null,
  dropdownSelectHeight = '40px',
  placeholder = '未设置',
  ...props
}) => {
  const dropdownRef = useRef(null)
  const [visible, setVisible] = useState(false)
  const [isClosing, setIsClosing] = useState(false)

  useClickAway(() => {
    handleClose()
  }, [dropdownRef])

  const handleClose = () => {
    if (visible) {
      setIsClosing(true)
      setTimeout(() => {
        setVisible(false)
        setIsClosing(false)
      }, 200) // 与动画时间一致
    }
  }

  const isOptionDisabled = option => {
    return minValue === null || option >= minValue
  }

  // 格式化选中显示框的内容
  const formatSelectedLabel = option => {
    if (option === undefined) return placeholder

    // 优先使用 selectedFormatter
    if (selectedFormatter) {
      const formatted = selectedFormatter(option)
      return typeof formatted === 'string'
        ? `${name}${name ? '：' : ''}${formatted}`
        : formatted
    }

    // 否则使用 labelFormatter
    const formatted = labelFormatter(option)
    const isJSX = typeof formatted === 'object' && formatted !== null

    // 如果是字符串，添加 name 前缀
    if (!isJSX) {
      return `${name}${name ? '：' : ''}${formatted}`
    }

    // 如果是 JSX，返回 JSX（让调用方决定如何展示）
    return formatted
  }

  // 格式化下拉列表项的内容
  const formatDropdownLabel = option => {
    if (option === undefined) return placeholder

    const formatted = labelFormatter(option)
    const isJSX = typeof formatted === 'object' && formatted !== null

    // 如果是 JSX 就直接返回
    if (isJSX) {
      return formatted
    }

    // 如果是字符串，添加 name 前缀
    return `${name}${name ? '：' : ''}${formatted}`
  }

  return (
    <div
      ref={dropdownRef}
      style={{
        width: '100%',
        position: 'relative',
        cursor: 'pointer',
        ...(props?.style || {})
      }}
    >
      <BetweenFlex
        borderRadius="8px"
        border="1px solid #e7ebf9"
        bg="#f6f9fe"
        padding="10px"
        onClick={() => (visible ? handleClose() : setVisible(true))}
      >
        <StartFlex width="auto" style={{ overflow: 'hidden', flex: 1 }}>
          {selectedValue ? (
            (() => {
              const formattedLabel = formatSelectedLabel(selectedValue)
              const isJSX =
                typeof formattedLabel === 'object' && formattedLabel !== null

              return isJSX ? (
                formattedLabel
              ) : (
                <Text
                  color={'#575e71'}
                  fontSize="12px"
                  fontWeight="500"
                  style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}
                >
                  {formattedLabel}
                </Text>
              )
            })()
          ) : (
            <Text
              color={'#575e71'}
              fontSize="12px"
              fontWeight="500"
              style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}
            >
              {`${name}${name ? '：' : ''}${placeholder}`}
            </Text>
          )}
        </StartFlex>
        <Img
          src={require('assets/agent/sjx.png')}
          width="10px"
          height="auto"
          style={{
            transform: `rotate(${visible ? '180deg' : '0deg'})`,
            transition: 'transform 0.2s ease-out',
            flexShrink: 0,
            marginLeft: '5px'
          }}
        />
      </BetweenFlex>
      {visible && (
        <DropdownMenu height={dropdownSelectHeight} isClosing={isClosing}>
          {options.length ? (
            options
              .filter(item => isOptionDisabled(item))
              .map((option, i) => {
                const formatted = formatDropdownLabel(option)
                const isJSX =
                  typeof formatted === 'object' && formatted !== null

                return (
                  <DropdownItem
                    key={i}
                    height="auto"
                    minHeight={dropdownSelectHeight}
                    bg={option === selectedValue ? 'var(--active)' : 'transparent'}
                    padding="10px"
                    borderRadius="8px"
                    isSelected={option === selectedValue}
                    disabled={!isOptionDisabled(option)}
                    onClick={() => {
                      if (isOptionDisabled(option)) {
                        handleClose()
                        setSelectedValue(option)
                      }
                    }}
                    style={{
                      cursor: isOptionDisabled(option)
                        ? 'pointer'
                        : 'not-allowed',
                      opacity: isOptionDisabled(option) ? 1 : 0.5
                    }}
                  >
                    {isJSX ? (
                      // 渲染 JSX 内容
                      formatted
                    ) : (
                      // 渲染字符串内容
                      <Text
                        color={option === selectedValue ? '#fff' : '#575e71'}
                        fontSize="12px"
                        style={{
                          textRendering: 'optimizeLegibility',
                          fontWeight: option === selectedValue ? '600' : '500',
                          transition:
                            'color 0.2s ease-out, font-weight 0.2s ease-out'
                        }}
                      >
                        {formatted}
                      </Text>
                    )}
                  </DropdownItem>
                )
              })
          ) : (
            <BetweenFlex
              height={dropdownSelectHeight}
              bg={'transparent'}
              borderRadius="8px"
            >
              <Text color={'#575e71'} fontSize="12px">
                没有可选项
              </Text>
            </BetweenFlex>
          )}
        </DropdownMenu>
      )}
    </div>
  )
}

export default DropdownSelect
