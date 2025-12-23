import React from 'react'
// import * as Sentry from '@sentry/react'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null
    }
  }

  static getDerivedStateFromError(error) {
    // 更新状态以触发备用 UI
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    // 打印错误到控制台
    console.error('ErrorBoundary 捕获到错误:', error, errorInfo)

    // 保存错误信息到 state
    this.setState({ error, errorInfo })

    // 如果需要上传到日志监控服务（如 Sentry）
    if (this.props.onError) {
      this.props.onError(error, errorInfo)
      // Sentry.captureException(error)
    }

    // 自动回首页（延迟 2 秒可让用户看到提示）
    setTimeout(() => {
      if (localStorage.getItem('isDev') === 'yes') {
        window.location.href = window.location.origin
      }
    }, 2000)
  }

  render() {
    const { hasError, error, errorInfo } = this.state
    if (hasError) {
      return (
        <div
          style={{
            padding: '0 12px',
            // textAlign: 'center',
            fontFamily: 'Arial, sans-serif',
            maxWidth: '500px',
            margin: '0 auto'
          }}
        >
          <div
            style={{
              color: '#ff4d4f',
              padding: '10px 0',
              margin: '0',
              fontSize: '20px',
              fontWeight: 'bold'
            }}
          >
            页面加载失败
          </div>
          <div style={{ color: '#010101', fontSize: '14px' }}>
            很抱歉，页面遇到了一些问题。
          </div>
          {error && (
            <div
              style={{
                textAlign: 'left',
                background: '#f8f8f8',
                padding: '10px',
                borderRadius: '5px',
                marginTop: '10px'
              }}
            >
              <div
                style={{
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                  color: '#ff4d4f'
                }}
              >
                {error.toString()}
              </div>
            </div>
          )}
          <p
            style={{
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word'
            }}
          >
            UA： {navigator.userAgent}
          </p>
          <p
            style={{
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word'
            }}
          >
            域名： {window.location.href}
          </p>
          {/* <div style={{ textAlign: 'center' }}>
            <button
              style={{
                padding: '10px 12px',
                backgroundColor: '#1890ff',
                color: '#fff',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer'
              }}
              onClick={() => {
                window.location.href = window.location.origin
              }}
            >
              回到首页
            </button>
          </div> */}

          {errorInfo && (
            <>
              <div style={{ margin: '10px 0 0' }}>
                errorInfo.componentStack：
              </div>
              <div
                style={{
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                  color: '#ff4d4f'
                }}
              >
                {errorInfo?.componentStack}
              </div>
            </>
          )}
          {error && (
            <>
              <div style={{ margin: '10px 0' }}>error.stack：</div>
              <div
                style={{
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                  color: '#ff4d4f'
                }}
              >
                {error?.stack}
              </div>
            </>
          )}
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
