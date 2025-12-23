import Loadable from 'react-loadable'
import Loading from 'components/Loading'

const AsyncApp = Loadable({
  loader: () => import('./App'),
  loading: Loading
})

export default AsyncApp
