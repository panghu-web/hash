import React, { useState, createContext, useContext, useEffect } from 'react'
import styled from 'styled-components'
import Flex from 'components/Flex'
import { CommonSpan } from '../Text'
import CenterFlex, { BetweenFlex } from '../Flex'
import { Link } from '@reach/router'
import vipGradeData from '../../../data/vipGrade'
import Slider from 'react-slick'
import { CardBox } from '../Box'
import IconFont from '../IconFont'
const LevelsCtx = createContext()
const IMAGES = {
  levelsBgSilver: require('../../assets/img/vip/levelsBgSilver.svg'),
  levelsBgGold: require('../../assets/img/vip/levelsBgGold.svg'),
  lulu: require('../../assets/img/vip/lulu.png'),
  withdrawCount: require('../../assets/img/vip/withdrawCount.png'),
  reward: require('../../assets/img/vip/reward.png'),
  giftPackage: require('../../assets/img/vip/giftPackage.png'),
  backwater: require('../../assets/img/vip/backwater.png'),
  exclusiveDomain: require('../../assets/img/vip/domain.png')
}
const handleGetVipImgSrc = num => require(`assets/vip/vip${num}.png`)
const LevelTabWrap = styled(CenterFlex)``
const TabLine = styled.div`
  width: 20px;
  height: 3px;
  background-color: ${p => p.theme.colors.default};
  flex-shrink: 0;
`

const LevelTab = styled(CenterFlex)`
  padding: 2px;
  border-radius: 50px;
  background-color: rgba(206, 192, 179, 1);
`
const LevelTabInner = styled.span`
  font-size: 12px;
  border-radius: 50px;
  padding: 3px 7px;
  background-color: ${p =>
    p.isCurrent ? p.theme.colors.active : 'rgba(206, 192, 179, 1)'};
  color: #fff;
`

const LevelTabC = ({ num }) => {
  const { currentLevel, userInfo } = useContext(LevelsCtx)
  return (
    <LevelTabWrap>
      <LevelTab level={userInfo.level}>
        <LevelTabInner
          isUser={userInfo.level === num}
          isCurrent={currentLevel === num}
        >
          VIP{num}
        </LevelTabInner>
      </LevelTab>
      {userInfo.level < 30 && <TabLine />}
    </LevelTabWrap>
  )
}
const LevelTabItem = styled.div`
  position: relative;
  border-radius: 20px;
  margin-right: 10px;
  img {
    opacity: ${p => (p.isFinished ? 1 : 0.6)};
  }
`
const LevelTabFlag = styled.span`
  background-color: ${p => (p.isFinished ? 'rgb(202, 249, 130)' : '#D7D7D7')};
  border-radius: 6px;
  border-top-right-radius: 0;
  color: ${p => (p.isFinished ? '#2b3e0b' : '#7F7F7F')};
  font-size: 12px;
  padding: 5px 7px;
  display: inline-block;
  position: absolute;
  top: 0;
  left: 0;
`
const LevelImg = styled.div`
  width: 58px;
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  img {
    width: 100%;
  }
`
const LevelTabItemContent = styled(Flex)`
  flex-direction: column;
  position: absolute;
  bottom: 10px;
  left: 10px;
  color: #fff;
  font-size: 12px;
  span {
    line-height: 22px;
  }
`
const LevelTabItemC = ({ level, deposit, betting }) => {
  const { userInfo } = useContext(LevelsCtx)
  const isFinished = level <= userInfo.level
  return (
    <LevelTabItem isFinished={isFinished}>
      <img src={IMAGES[`levelsBg${isFinished ? 'Silver' : 'Gold'}`]} alt="" />
      <LevelTabFlag isFinished={isFinished}>
        {isFinished ? '已' : '未'}达成
      </LevelTabFlag>
      <LevelImg>
        <img src={handleGetVipImgSrc(level)} alt="" />
      </LevelImg>
      <LevelTabItemContent>
        <span>累计存款 ￥{deposit}</span>
        <span>有效投注 ￥{betting}</span>
      </LevelTabItemContent>
    </LevelTabItem>
  )
}
const LevelTabContent = () => {
  const { userInfo, setCurrentLevel } = useContext(LevelsCtx)
  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    variableWidth: true,
    initialSlide: userInfo.level,
    afterChange: function(index) {
      setCurrentLevel(index)
    }
  }
  return (
    <Slider {...settings}>
      {vipGradeData.map(i => (
        <LevelTabItemC {...i} key={i.level} />
      ))}
    </Slider>
  )
}
export const LevelTabsC = () => {
  const { currentLevel } = useContext(LevelsCtx)
  const [levelSlider, setLevelSlider] = useState(null)
  const settings = {
    infinite: false,
    slidesToScroll: 3,
    arrows: false,
    variableWidth: true,
    speed: 500,
    draggable: false
  }
  useEffect(() => {
    levelSlider &&
      currentLevel > 3 &&
      currentLevel < 28 &&
      levelSlider.slickGoTo(currentLevel)
  })
  return (
    <CardBox mt="2">
      <Slider
        ref={slider => setLevelSlider(slider)}
        {...settings}
        centerMode={currentLevel > 3 && currentLevel < 27}
        style={{ marginBottom: '10px' }}
      >
        {vipGradeData.map(i => (
          <LevelTabC num={i.level} key={i.level} />
        ))}
      </Slider>
      <LevelTabContent />
    </CardBox>
  )
}
const DetainWrap = styled(Flex)`
  flex-wrap: wrap;
`
const DetailItem = styled(CenterFlex)`
  flex-direction: column;
  background-color: ${p => p.theme.colors.secondBg};
  padding: 10px;
  width: 32%;
  border-radius: 8px;
  margin-bottom: 10px;
  &:not(:nth-child(3n + 1)) {
    margin-left: 2%;
  }
  img {
    width: 100%;
    max-width: 28px;
    margin-bottom: 8px;
    opacity: ${p => (p.isDisabled ? 0.4 : 1)};
  }
`
const DetailItemC = ({ title, keyname, unit }) => {
  const { currentLevel, userInfo } = useContext(LevelsCtx)
  const obj = vipGradeData.find(i => i.level === currentLevel) || {}
  const pureValue = obj[keyname]?.replace(unit, '')
  const isDisabled = () => {
    const grayText = ['0元', '0%', '+0%', '不可申请']
    return userInfo.userLevel < currentLevel || grayText.includes(obj[keyname])
  }
  return (
    <DetailItem isDisabled={isDisabled()}>
      <img src={IMAGES[keyname]} alt="" />
      <CommonSpan fontSize="0" mb="2">
        {title}
      </CommonSpan>
      {pureValue === '不可申请' ? (
        <CommonSpan fontSize="0" color="#7f7f7f" lineHeight="23px" ml="1">
          {pureValue}
        </CommonSpan>
      ) : (
        <CommonSpan
          color={!isDisabled() ? '#9d7e47' : '#7f7f7f'}
          fontSize="20px"
          active={!isDisabled()}
        >
          {pureValue}
          <CommonSpan fontSize="0" ml="1" color="#7f7f7f">
            {unit}
          </CommonSpan>
        </CommonSpan>
      )}
    </DetailItem>
  )
}
const DetailC = () => {
  const { currentLevel } = useContext(LevelsCtx)
  return (
    <CardBox mt="2">
      <BetweenFlex mb="2">
        <CommonSpan color="#333">VIP{currentLevel}专享特权</CommonSpan>
        <Link to="/user/equity">
          <CommonSpan fontSize="12px" active>
            全部特权{' '}
            <IconFont className="icon-return" style={{ fontSize: '12px' }} />
          </CommonSpan>
        </Link>
      </BetweenFlex>
      <DetainWrap>
        <DetailItemC title="周俸禄" keyname="lulu" unit="元" />
        <DetailItemC title="提现次数" keyname="withdrawCount" unit="次" />
        <DetailItemC title="转账充值比例" keyname="reward" unit="%" />
        <DetailItemC title="晋级礼包" keyname="giftPackage" unit="元" />
        <DetailItemC title="超级返水" keyname="backwater" unit="%" />
        <DetailItemC title="专属域名" keyname="exclusiveDomain" unit="" />
      </DetainWrap>
    </CardBox>
  )
}
const LevelsC = ({ userInfo = {} }) => {
  const [currentLevel, setCurrentLevel] = useState(userInfo.level)
  return (
    <LevelsCtx.Provider value={{ userInfo, currentLevel, setCurrentLevel }}>
      <LevelTabsC />
      <DetailC />
    </LevelsCtx.Provider>
  )
}
export default LevelsC
