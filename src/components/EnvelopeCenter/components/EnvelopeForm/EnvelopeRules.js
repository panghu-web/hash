import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { BetweenFlex, StartFlex, Text, Img } from 'components/El'

const EnvelopeRules = () => {
  const { t } = useTranslation()
  const [visible, setVisible] = useState(false)
  const { data } = useSelector(state => state.envelope)
  return (
    <div>
      <BetweenFlex mt="10px" mb="10px">
        <StartFlex
          pl="6px"
          borderLeft="3px solid #4080ff"
          height="14px"
          fontSize="14px"
          color="#575e71"
          fontWeight="600"
          onClick={() => setVisible(!visible)}
        >
          {t('规则介绍')}
          <Img
            src={require('assets/agent/sjx.png')}
            width="10px"
            height="auto"
            style={{
              marginLeft: 5,
              transform: `rotate(${visible ? '180deg' : '0deg'})`
            }}
          />
        </StartFlex>
      </BetweenFlex>
      {!visible && (
        <BetweenFlex
          bg="#fff"
          padding="12px 16px"
          boxShadow="0 0 12px 0 #cfdff0"
          borderRadius="8px"
        >
          <Text color="#6476a0" fontSize="12px" style={{ lineHeight: 1.5 }}>
            完成下面配置生成红包，放入红包金额为当前存在账户的钱包余额，不包括佣金/红包余额/三方游戏中暂扣余额。发送的红包若长时间无人领取，会在
            {data?.expired_nums}
            分钟内退回发送账户，每次只能生成一条链接，通过该链接，玩家会绑定成为您的下级，好处多多，快去发送吧！
          </Text>
        </BetweenFlex>
      )}
    </div>
  )
}
export default EnvelopeRules
