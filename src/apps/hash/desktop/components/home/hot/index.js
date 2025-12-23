/**
 *
 * 这里是热门组件
 */

import React from 'react'
import CenterFlex, { AroundFlex, ColumnFlex } from '../../Flex'
import Icon from '../../IconFont'
import { CommonSpan } from '../../Text'
import HotData from '../../../data/home/hot.json'

import { OnlineNumber, LotteryNumber, SlotNumber } from '../../Number'

const RealTimeContent = ({ title, num }) => (
  <ColumnFlex>
    <CommonSpan fontSize="0" color="help" mb="1">
      {title}
    </CommonSpan>
    {/* 实时在线人数 */}
    {num === 3000 && <OnlineNumber />}
    {/* 今日总派彩金 */}
    {num === 2280 && <LotteryNumber />}
    {/* 奖池 */}
    {num === 50000 && <SlotNumber />}
  </ColumnFlex>
)

const Item = ({ icon, title, num }) => (
  <CenterFlex mx="1">
    <Icon
      className={icon}
      color="golds.4"
      mr="2px"
      style={{ fontSize: '24px' }}
    />
    <RealTimeContent title={title} num={num} />
  </CenterFlex>
)

const Hot = ({ data = HotData.top.data }) => (
  <AroundFlex>
    {data.map((s, i) => (
      <Item title={s.title} icon={s.icon} num={s.num} key={i} />
    ))}
  </AroundFlex>
)

export default Hot
