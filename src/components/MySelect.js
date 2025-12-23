import React, { useState, useRef } from 'react'
import styled from 'styled-components'
import { BetweenFlex, StartFlex, Text } from 'components/El'
import IconFont from 'components/IconFont2'
import { useClickAway } from 'ahooks'

const OptionsWrap = styled.div`
  position: absolute;
  border-radius: 8px;
  z-index: 10;
  padding: 5px;
  min-width: 100%;
  box-sizing: border-box;
  height: auto;
  max-height: 32vh;
  overflow: auto;
  background: ${p => p.bg || '#F6F9FE'};
  box-shadow: 0px 3px 10px rgba(0, 0, 0, 0.25);
`

const DefaultContent = ({ current }) => {
  return (
    <BetweenFlex
      height="40px"
      bg="#F6F9FE"
      padding="0 10px"
      borderRadius="8px"
      border="1px solid #E7EBF9"
    >
      <Text color="#575e71">{current?.label}</Text>
      <IconFont
        className="icon-xl"
        color="#aebad1"
        style={{ fontSize: '8px' }}
      />
    </BetweenFlex>
  )
}

export default ({
  renderContent = null,
  renderOption = null,
  optionsWrapStyle = null,
  contentWrapStyle = null,
  width = '100%',
  onChange = () => {},
  disabled = false,
  style = {},
  activeOptionBg = 'active',
  activeOptionHeight = '30px',
  ...props
}) => {
  const { value, options = [] } = props
  const current = options.find(s => s.value === value) || {}
  const [visible, setVisible] = useState(false)
  const handleToggle = () => {
    !disabled && setVisible(!visible)
  }
  const refDropdown = useRef(null)
  useClickAway(() => {
    setVisible(false)
  }, [refDropdown])
  return (
    <StartFlex
      ref={refDropdown}
      style={{
        position: 'relative',
        height: 'auto',
        width: width,
        display: 'inline-flex',
        ...style
      }}
      {...props}
    >
      <StartFlex
        height="auto"
        width={width}
        onClick={handleToggle}
        style={contentWrapStyle ? contentWrapStyle : {}}
      >
        {renderContent ? (
          renderContent(current, props)
        ) : (
          <DefaultContent {...props} current={current} />
        )}
      </StartFlex>
      {visible && (
        <OptionsWrap
          style={optionsWrapStyle ? optionsWrapStyle : { left: 0, top: '42px' }}
        >
          {options.map((s, i) => {
            const active = s.value === value
            return (
              <StartFlex
                key={i}
                bg={active ? activeOptionBg : 'transparent'}
                height={activeOptionHeight}
                borderRadius="6px"
                padding="0 10px"
                onClick={() => {
                  onChange && onChange(s)
                  setVisible(false)
                }}
              >
                {renderOption ? (
                  renderOption(s, current, props)
                ) : (
                  <Text color={active ? '#fff' : '#575e71'} fontSize="14px">
                    {s?.label}
                  </Text>
                )}
              </StartFlex>
            )
          })}
        </OptionsWrap>
      )}
    </StartFlex>
  )
}
