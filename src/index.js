import React from 'react'
import ReactDOM from 'react-dom'
import App from './App'
import ErrorBoundary from 'components/ErrorBoundary'
// import * as Sentry from '@sentry/react'

// if (process.env.NODE_ENV === 'production') {
//   Sentry.init({
//     dsn:
//       'https://f2fcdba3f348d4f340a22d5bf4a7339c@o28588.ingest.us.sentry.io/4508555645616128',
//     integrations: []
//   })
//   window.onerror = function(message, source, lineno, colno, error) {
//     Sentry.captureException(error) // 将错误上报到 Sentry
//     return true // 防止浏览器默认的错误处理
//   }
//   window.onunhandledrejection = function(event) {
//     Sentry.captureException(event.reason) // 将未处理的拒绝错误上报到 Sentry
//   }
// }

window._open = function(url, target) {
  if (window.AndroidWebView && window.AndroidWebView?.postMessage) {
    window.AndroidWebView.postMessage(
      JSON.stringify({
        type: 'redirect',
        data: url
      })
    )
  } else if (window.webkit?.messageHandlers?.TzSar?.postMessage) {
    window.webkit.messageHandlers.TzSar.postMessage({
      body: url
    })
  } else {
    window.open(url, target)
  }
}

console.log('version.2025.8.31 23:56')

ReactDOM.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>,
  document.getElementById('root')
)

// serviceWorker.unregister()
