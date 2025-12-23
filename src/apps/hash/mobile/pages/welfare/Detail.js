import React from 'react'
import styled from 'styled-components'
import { useLocation } from '@reach/router'
import { useTranslation } from 'react-i18next'
import { Header } from '../../components/Header'
import { StartFlex } from '../../components/Flex'

import NewUser from './NewUser' //新玩家3次包赢
import Streak from './Streak' //连赢奖励
import Alms from './Alms' //救济金奖励
import Rescue from './Rescue' //救援金奖励
import Full from './Full' //满勤签到
import Week from './Week' //周累计投注
import BetHands from './BetHands' //投注把数奖励
import BetSendTRX from './BetSendTRX' // 投注就送trx
import Explosive from './Explosive' //爆庄奖励
import Reserve from './Reserve' //验资活动
import Punch from './Punch' //打卡签到，满勤奖励
import Punch2 from './Punch2' //打卡签到，满勤奖励2
import Activity12 from './Activity12' //绑定机器人送10U
import Activity13 from './Activity13' // 尽享全网最高返水
import Activity14 from './Activity14' // 全民代理
import Activity15 from './Activity15' // 领取手续费
import Activity16 from './Activity16' // 投注手续费全免
import Activity17 from './Activity17'
import Activity18 from './Activity18'
import Activity19 from './Activity19'
import Activity20 from './Activity20'
import LuckyArrange5 from './LuckyArrange5'
import Activity21 from './Activity21'
import Activity22 from './Activity22'
import Activity23 from './Activity23'
// import LuckyArrange5 from './LuckyArrange5'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 45px 0 60px;
  overflow: hidden;
  background: #ffffff;
`
const ContentMaps = {
  Activity12,
  Activity13,
  Activity14,
  Activity15,
  Activity16,
  Activity17,
  Activity18,
  Activity19,
  Activity20,
  Activity21,
  Activity22,
  Activity23,
  NewUser,
  Streak,
  Alms,
  Rescue,
  Full,
  Punch,
  Punch2,
  Week,
  BetSendTRX,
  Explosive,
  BetHands,
  Reserve,
  LuckyArrange5
}
const Empty = () => <div></div>
export default () => {
  const { t } = useTranslation()
  const { state = {} } = useLocation()
  const current = state?.current || {}
  const progress = state?.progress || {}
  const Component = ContentMaps[current.component] || Empty

  return (
    <Layout>
      <Header
        title={t(current?.title || '福利详情')}
        bgc={'white'}
        textColor={'#333'}
        serverColor={'#4080FF'}
      />
      <StartFlex flexDirection="column">
        <Component current={current} progress={progress} />
      </StartFlex>
    </Layout>
  )
}
