import React from 'react'
import styled from 'styled-components'
import { FadingCircle } from 'styled-spinkit'
import { Button } from 'components/El'

// 封装一个带 loading 的按钮
const LoadingButton = ({ children, loading, loadingText = '提交中...', ...props }) => {
  return (
    <Wrapper>
      <StyledButton {...props} disabled={loading}>
        {loading ? (
          <LoaderWrapper>
            <FadingCircle color="#fff" size={16} />
            <span className="loading-text">{loadingText}</span>
          </LoaderWrapper>
        ) : (
          children
        )}
      </StyledButton>
    </Wrapper>
  )
}

const Wrapper = styled.div`
  width: 100%;
`

const StyledButton = styled(Button)`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px; /* loader 和文字间距 */
`

const LoaderWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;

  .loading-text {
    font-size: 14px;
    color: #fff;
  }
`

export default LoadingButton
