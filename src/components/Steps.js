import React from 'react'
import styled, { keyframes } from 'styled-components'
import { CenterFlex, ColumnFlex } from './El'

const StepCircle = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: ${({ active }) => (active ? '#E1F1FF' : '#fff')};
  border: 1px solid ${({ active }) => (active ? '#4080ff' : '#bfc8da')};
  color: ${({ active }) => (active ? '#4080ff' : '#bfc8da')};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  transition: all 0.3s ease;
  z-index: 1;
`

const StepLabel = styled.div`
  margin-top: 8px;
  color: ${({ active }) => (active ? '#4080ff' : '#bfc8da')};
  text-align: center;
  width: 100%;
  transition: color 0.3s ease;
`

// 线条填充动画
const fillLine = keyframes`
  from {
    background-position: right bottom;
  }
  to {
    background-position: left bottom;
  }
`

const StepLine = styled.div`
  position: absolute;
  top: 16px;
  right: -50%;
  width: 100%;
  height: 4px;
  background: #e7ebf9;
  z-index: 0;
  overflow: hidden;

  &:after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: ${({ active }) =>
      active
        ? 'linear-gradient(to right, #4080ff 50%, #e7ebf9 50%)'
        : 'linear-gradient(to right, #e7ebf9 50%, #e7ebf9 50%)'};
    background-size: 200% 100%;
    background-position: ${({ active }) => (active ? 'left bottom' : 'right bottom')};
    transition: all 0.3s ease;
    animation: ${({ active }) => active && fillLine} 0.5s ease forwards;
  }
`

function Steps({ steps, current }) {
  return (
    <CenterFlex>
      {steps.map((step, idx) => (
        <ColumnFlex
          style={{
            position: 'relative'
          }}
          key={step.label || idx}
        >
          <StepCircle active={idx <= current}>{idx + 1}</StepCircle>
          <StepLabel active={idx <= current}>{step.label}</StepLabel>
          {idx < steps.length - 1 && <StepLine active={idx < current} />}
        </ColumnFlex>
      ))}
    </CenterFlex>
  )
}

export default Steps
