/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import Loadable from 'react-loadable'
import SkeletonLoading from 'components/SkeletonLoading'


const AsyncApp = Loadable({
  loader: () => import(/* webpackChunkName: "MOBILE" */ './App'),
  loading: SkeletonLoading
})

export default AsyncApp
