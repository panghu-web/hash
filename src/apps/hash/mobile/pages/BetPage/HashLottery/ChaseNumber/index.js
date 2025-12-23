import Loadable from 'react-loadable'
import SkeletonLoading from 'components/SkeletonLoading'

const AsyncApp = Loadable({
  loader: () => import('./App'),
  loading: SkeletonLoading
})

export default AsyncApp
