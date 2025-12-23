/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import Loadable from 'react-loadable'
import Loading from 'components/Loading'

const AsyncApp = Loadable({
  loader: () => import(/* webpackChunkName: "DESKTOP" */ './App'),
  loading: Loading
})

export default AsyncApp
