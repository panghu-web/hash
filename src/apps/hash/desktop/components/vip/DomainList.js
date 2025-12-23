import React from 'react'
import styled from 'styled-components'
import { AroundFlex } from '../Flex'
import Flex from 'components/Flex'
import { CommonSpan } from '../Text'
import withServer from 'hoc/withServer'

const ReBox = styled(Flex)`
  width: 100%;
  flex-direction: column;
`
const ReBody = styled(AroundFlex)`
  width: 100%;
  flex-wrap: wrap;
  margin-bottom: 5px;
`
const ReSmall = styled.div`
  width: 32%;
  background-color: ${p => p.theme.colors['text-gray']};
  text-align: center;
  font-size: 12px;
  border-radius: 5px;
  line-height: 30px;
  color: ${p => p.theme.colors.silver};
  margin-bottom: 7px;
  &:not(:nth-child(3n + 1)) {
    margin-left: 2%;
  }
`
const InfoText = styled.p`
  margin: 0;
  color: ${p => p.theme.colors.silver};
  font-size: 12px;
  line-height: 20px;
`
const Recommend = ({ data, title }) => (
  <ReBox>
    <CommonSpan my="2">{title}</CommonSpan>
    <ReBody>
      {data.map((item, index) => (
        <ReSmall key={index}>{item.text}</ReSmall>
      ))}
    </ReBody>
  </ReBox>
)

const Space = () => <CommonSpan active>在线客服</CommonSpan>
const ServiceLink = withServer(Space)
export const Annotation = () => (
  <CommonSpan fontSize="0" lineHeight="18px">
    注：需在专属域名尚未被注册的前提下，我们才能为您注册申请！若您还有疑问，可直接联系
    <ServiceLink style={{ display: 'inline-block' }} />
    为您申请专属域名。
  </CommonSpan>
)
export const Rules = () => (
  <>
    <InfoText>活动对象：澳门银河全体会员</InfoText>
    <InfoText>
      活动内容：会员VIP等级提升后，可以自主申请专属域名，或联系在线客服申请。拥有专属域名后，您以后都可以通过这个地址来访问我们的官网。私人独享线路，访问无忧，从此以后网站卡，网站打不开，被劫持等问题统统远离。
    </InfoText>
  </>
)

export const Activities = () => (
  <>
    <InfoText>1、 申请通过后，工作人员会在3个工作日内为您注册完成。</InfoText>
    <InfoText>2、 每个会员仅限申请一个专属域名，审核通过后无法修改。</InfoText>
    <InfoText>
      3、 通过审核的域名将以站内信、微信、短信、电话的形式通知您。
    </InfoText>
  </>
)

export default Recommend
