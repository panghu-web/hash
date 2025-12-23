import React from 'react'
import { BetweenFlex, CenterFlex, ColumnFlex } from 'components/El'
import styled from 'styled-components'

// 骨架屏Line 闪烁动画
const SkeletonLine = styled(CenterFlex)`
  animation: skeleton-line 1s ease-in-out infinite;
  background-color: ${({ bg }) => bg};
  border-radius: 4px;
  filter: brightness(${({ bg }) => (bg === '#fff' ? '0.7' : '1.2')});

  /* 更流畅的呼吸灯闪烁动画 */
  @keyframes skeleton-line {
    0% {
      opacity: 0.2;
      transform: scale(1);
    }
    50% {
      opacity: 0.8;
      transform: scale(1.01);
    }
    100% {
      opacity: 0.2;
      transform: scale(1);
    }
  }
`

// 骨架屏Item
export const SkeletonItem = ({ bg = '#fff', ...props }) => {
  return (
    <BetweenFlex
      flexDirection="column"
      style={{
        // 保持宽高比
        aspectRatio: '16/9',
        maxHeight: '100%',
        maxWidth: '100%',
      }}
      {...props}
      flex={1}
    >
      <SkeletonLine bg={bg} height="58%" />
      <SkeletonLine bg={bg} height="28%" />
      <SkeletonLine bg={bg} height="8%" />
    </BetweenFlex>
  )
}

const SkeletonLoading = ({ style = {}, ...props }) => {
  const bg = '#fff'
  return (
    <ColumnFlex
      padding="10px"
      bg={bg}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        zIndex: 99,
        maxHeight: '100vh',
        gap: '15px', 
        ...style
      }}
    >
      {[...Array(3)].map((_, index) => (
        <SkeletonItem
          style={{
            minHeight: '200px',
            width: '100%',
            marginBottom: index !== 2 ? '0' : '0' // 可选，gap已生效
          }}
          key={index}
          bg={bg}
        />
      ))}
    </ColumnFlex>
  )
}

export default SkeletonLoading
