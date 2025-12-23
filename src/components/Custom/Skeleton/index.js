import React from 'react'
import styled, { keyframes } from 'styled-components'

const SkeletonList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
`

const SkeletonItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`

const shimmer = keyframes`
  0% {
    opacity: 0.2;
  }
  70% {
    opacity: 0.6;
  }
  100% {
    opacity: 1.0;
  }
`

const SkeletonLine = styled.div`
  width: 100%;
  height: 40px;
  background: linear-gradient(-90deg, #f7f7f7 0%, #f0f0f0 50%, #f7f7f7 100%);
  animation: ${shimmer} 1500ms infinite linear;
`

const Skeleton = () => {
  return (
    <SkeletonList>
      {Array.from({ length: 5 }).map((_, index) => (
        <SkeletonItem key={index.toString()}>
          <SkeletonLine></SkeletonLine>
        </SkeletonItem>
      ))}
    </SkeletonList>
  )
}

export default Skeleton
