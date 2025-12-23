import React from 'react'
import { useSelector } from 'react-redux'
import { Text } from 'components/El'

const EnvelopeRules = () => {
  const { data } = useSelector(state => state.envelope)
  return (
    <Text color="#6476a0" fontSize="12px" style={{ lineHeight: 1.5 }}>
      完成下面配置生成红包，放入红包金额为当前存在账户的钱包余额，不包括佣金/红包余额/三方游戏中暂扣余额。发送的红包若长时间无人领取，会在
      {data?.expired_nums}
      分钟内退回发送账户，每次只能生成一条链接，通过该链接，玩家会绑定成为您的下级，好处多多，快去发送吧！
    </Text>
  )
}
export default EnvelopeRules
