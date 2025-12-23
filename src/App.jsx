import React from 'react'
import { Provider } from 'react-redux'
import store from './store'
import './App.css'
import Responsive from './hoc/responsive'
import { Desktop, Mobile } from '@app'
import useLoginByToken from 'hooks/useLoginByToken'
import useResetLoadingOnRefresh from 'hooks/useResetLoadingOnRefresh'
import { getAppEnvironment } from 'utils'

// 内部组件，在 Provider 内部使用 Redux hooks
function AppContent() {
  window.appEnvironment = getAppEnvironment()
  const Screen = Responsive({ Mobile, Desktop })

  useLoginByToken()
  useResetLoadingOnRefresh() // 页面刷新后重置loading状态
  
  return <Screen />
}

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  )
}

export default App
