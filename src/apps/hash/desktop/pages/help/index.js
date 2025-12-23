import Loadable from 'react-loadable'
import { MainLoading } from '../../components/Loading'

const AsyncApp = Loadable({
  loader: () => import('./App'),
  loading: MainLoading
})

export default AsyncApp
