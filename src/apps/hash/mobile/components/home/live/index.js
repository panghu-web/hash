/**
 *
 * 这里是真人组件
 */

import React from 'react'
import { Link } from '@reach/router'
import { AroundFlex } from '../../Flex'
import FillImg from '../../Img'

const liveImg = {
  tit: require('../../../assets/img/live/tit.png')
}
const Live = () => (
  <AroundFlex>
    <Link to="/classify">
      <FillImg src={liveImg.tit} />
    </Link>
  </AroundFlex>
)

export default Live
