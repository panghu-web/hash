/**
 *
 * 游戏角标组件
 */

import React from 'react'
import styled from 'styled-components'
import Icon from './IconFont'
import { CommonSpan } from './Text'
import { StartFlex } from './Flex'
import FillImg from './Img'

const tryImg = require('../assets/img/home/shiwan.png')

const LeftBadgeLayout = styled.div`
  padding: 0 5px;
  height: 18px;
  background: inherit;
  background-color: rgba(237, 204, 94, 1);
  border: none;
  border-radius: 6px;
  border-top-left-radius: 0px;
  border-bottom-right-radius: 0px;
  box-shadow: none;
  color: #3e1401;
  font-weight: 400;
  font-style: normal;
  font-size: 10px;
  line-height: 18px;
  text-align: center;
`
const LeftBadgeBox = styled(LeftBadgeLayout)`
  width: auto;
  height: 24px;
  line-height: 24px;
`
const PlatformNameLayout = styled.span`
  font-weight: 400;
  font-style: normal;
  color: #edcc5e;
  line-height: 14px;
  font-size: 14px;
  text-align: left;
`
const PeopleNumberLayout = styled.div`
  height: 14px;
  line-height: 14px;
  margin-top: 4px;
`
const TryImgLayout = styled.img`
  position: absolute;
  top: 0;
  right: 0;
  width: 36px;
  height: 36px;
`
const LeftTopLayout = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  margin-top: 8px;
  margin-left: 8px;
`
const CoverLayout = styled.div`
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
`
const LeftBottomBadgeLayout = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
`
const CommonStyle = styled.div`
  border-width: 0px;
  position: absolute;
  background: inherit;
  background-color: rgba(237, 204, 94, 1);
  border: none;
  border-radius: 6px;
  border-top-right-radius: 0px;
  border-bottom-left-radius: 0px;
  box-shadow: none;
  font-weight: 400;
  font-style: normal;
  font-size: 12px;
  color: #3e1401;
  text-align: center;
  line-height: 24px;
`
const VarietyBadgeLayout = styled(CommonStyle)`
  left: 0px;
  top: 0px;
  width: 37px;
  height: 24px;
`
const RightBottomBoxLayout = styled(CommonStyle)`
  width: 65px;
  height: 24px;
  right: 0;
  bottom: 0;
`
const HotBadgeLayout = styled(CommonStyle)`
  left: 0;
  top: 14px;
  width: 38px;
  height: 16px;
  line-height: 16px;
`
const GoGameButtonLayout = styled.div`
  width: 127px;
  height: 37px;
  position: absolute;
  bottom: 10px;
  left: 0;
  right: 0;
  margin: auto;
`
const LimitTimeLayout = styled(CommonStyle)`
  width: 38px;
  height: 16px;
  right: 0;
  bottom: 0;
  line-height: 16px;
`

//平台名角标  AG
const LeftBottomBadge = ({ value }) => (
  <LeftBadgeLayout>{value}</LeftBadgeLayout>
)

//平台名角标（左上角） AG
export const VarietyBadge = ({ value }) => (
  <VarietyBadgeLayout>{value}</VarietyBadgeLayout>
)

//优惠-热门角标
const HotBadge = () => <HotBadgeLayout>热门</HotBadgeLayout>
//优惠-限时
const LimitTime = () => <LimitTimeLayout>限时</LimitTimeLayout>
//游戏名 AG旗舰厅
export const PlatformNameBadge = ({ value }) => (
  <PlatformNameLayout>{value}</PlatformNameLayout>
)

//首页-平台在线人数
export const PeopleNumber = ({ value, ...props }) => (
  <PeopleNumberLayout {...props}>
    <Icon className="icon-renshu" active style={{ fontSize: '12px' }} />
    <CommonSpan ml="1" lineHeight="14px" size="small">
      {value}
    </CommonSpan>
  </PeopleNumberLayout>
)

//试玩角标
export const TryImg = ({ style }) => <TryImgLayout src={tryImg} style={style} />

//分子组件：游戏名+平台在线人数
export const LeftTopContent = ({
  gameName,
  peopleNum,
  PeopleNumberFlag,
  leftTopBoxStyle
}) => (
  <LeftTopLayout style={leftTopBoxStyle}>
    <PlatformNameBadge value={gameName} />
    {PeopleNumberFlag && <PeopleNumber value={peopleNum} />}
  </LeftTopLayout>
)
// 首页页左下角角标
const LeftBottomContent = ({ value }) => (
  <LeftBottomBadgeLayout>
    <LeftBottomBadge value={value} />
  </LeftBottomBadgeLayout>
)

// 分类页左下角角标
const LeftBottomBox = ({ platformName, leftBottomStyle }) => (
  <LeftBottomBadgeLayout>
    <LeftBadgeBox style={leftBottomStyle}>{platformName}</LeftBadgeBox>
  </LeftBottomBadgeLayout>
)
//分类页右下角角标 人数
export const RightBottomBox = ({ peopleNum }) => (
  <RightBottomBoxLayout>
    <StartFlex>
      <Icon
        className="icon-renshu"
        style={{ color: 'black', fontSize: '12px', margin: 'auto 4px' }}
      />
      <CommonSpan color="black">{peopleNum}</CommonSpan>
    </StartFlex>
  </RightBottomBoxLayout>
)
//进入游戏分子组件
const buttonImg = require('../assets/img/classify/button.png')
const GoGameButton = () => (
  <GoGameButtonLayout>
    <FillImg src={buttonImg} />
  </GoGameButtonLayout>
)

//分子组件:整个图片遮罩层 首页
export const Cover = ({
  platform,
  gameName,
  peopleNum,
  tryImgFlag = true,
  LeftBottomFlag = true,
  LeftTop = true,
  style,
  PeopleNumberFlag = true,
  leftTopBoxStyle = {}
}) => (
  <CoverLayout>
    {tryImgFlag && <TryImg style={style} />}
    {LeftBottomFlag && <LeftBottomContent value={platform} />}
    {LeftTop && (
      <LeftTopContent
        gameName={gameName}
        peopleNum={peopleNum}
        PeopleNumberFlag={PeopleNumberFlag}
        leftTopBoxStyle={leftTopBoxStyle}
      />
    )}
  </CoverLayout>
)

//分子组件 分类页角标组件
export const ClassifyCover = ({
  tryImgFlag = false,
  style = { width: '48px', height: '48px' },
  platformName = 'PA真人',
  peopleNum = '1365',
  leftBottomStyle = {}
}) => {
  return (
    <CoverLayout>
      {tryImgFlag && <TryImg style={style} />}
      <LeftBottomBox
        platformName={platformName}
        leftBottomStyle={leftBottomStyle}
      />
      <RightBottomBox peopleNum={peopleNum} />
      <GoGameButton />
    </CoverLayout>
  )
}

//分子组件 优惠页角标组件
export const DiscountCover = ({ isHot = true, isLimit = true }) => (
  <CoverLayout>
    {isHot && <HotBadge />}
    {isLimit && <LimitTime />}
  </CoverLayout>
)
export default LeftBottomBadge
