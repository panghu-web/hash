import React from 'react'
import styled from 'styled-components'
import CenterFlex, { BetweenFlex, StartFlex } from '../Flex'
import { CommonSpan } from '../Text'
import Button from '../Button'
import { AutoImg } from '../Img'

const VipImg = {
  bg: require('../../assets/img/user/vipBg.jpg'),
  line: require('../../assets/img/user/vipLineBg.png'),
  tip: require('../../assets/img/user/domain.png'),
  open: require('../../assets/img/user/openBox.png'),
  sad: require('../../assets/img/user/sad.png'),
  Happy: require('../../assets/img/user/right.png'),
  boxBg: require('../../assets/img/user/boxBg.png'),
  upgradeBtn: require('../../assets/img/user/upgradeBtn.svg'),
  getBtn: require('../../assets/img/user/getBtn.svg'),
  check: require('../../assets/img/user/check1.png')
}
const DeAll = styled.div`
  width: 100%;
  position: relative;
`
const DeContent = styled(StartFlex)`
  flex-direction: column;
  padding: 10px;
  align-items: flex-start;
`
const DeLevel = styled(CenterFlex)`
  position: absolute;
  top: 37%;
  height: 28px;
  margin-top: 30px;
`
const DeUse = styled(CenterFlex)`
  height: 20px;
  position: absolute;
`
const BtnWrap = styled(BetweenFlex)`
  max-width: 70%;
  position: absolute;
  height: auto;
  top: 80%;
  left: 50%;
  transform: translateX(-50%);
`
const ButtBox = styled(CenterFlex)`
  position: relative;
  width: 106px;
`

const Detail = ({ level, data, handClickLevel, handClickWage }) => {
  return (
    <DeAll>
      <AutoImg src={VipImg.boxBg} />
      <DeLevel>
        <CommonSpan fontSize="20px" color="#FFE6AB">
          尊敬的 VIP{level} 会员
        </CommonSpan>
      </DeLevel>
      <DeUse style={{ top: '60%' }}>
        <CommonSpan color="#DF4608" fontWeight="700">
          您本周可领取的周俸禄为
        </CommonSpan>
      </DeUse>
      <DeUse style={{ top: '65%' }}>
        <CommonSpan color="#DF4608" fontSize="18px" fontWeight="700">
          {data[level].lulu}
        </CommonSpan>
      </DeUse>
      <DeUse color="#555555" style={{ top: '72%' }}>
        <CommonSpan fontSize="12px">
          (<CommonSpan color="#DF4608">点击“领取”</CommonSpan>
          ，奖金自动发放至您的账户)
        </CommonSpan>
      </DeUse>
      <BtnWrap>
        <ButtBox onClick={() => handClickLevel()}>
          <AutoImg src={VipImg.upgradeBtn} />
          <CommonSpan
            style={{ position: 'absolute' }}
            color="rgb(255, 229, 168)"
          >
            去升级
          </CommonSpan>
        </ButtBox>
        <ButtBox>
          <ButtBox onClick={() => handClickWage()}>
            <AutoImg src={VipImg.getBtn} />
            <CommonSpan style={{ position: 'absolute' }} color="#E21714">
              领取周俸禄
            </CommonSpan>
          </ButtBox>
        </ButtBox>
      </BtnWrap>
      <DeUse style={{ bottom: '10px' }}>
        <CommonSpan color="#fff" fontSize="12px">
          现在升级到 LV{level >= 30 ? 30 : level + 1}，每周可领取周俸禄{' '}
          {level >= 30 ? data[30].lulu : data[level + 1].lulu}
        </CommonSpan>
      </DeUse>
    </DeAll>
  )
}

export const Sad = ({ handClickLevel, other }) => (
  <DeAll>
    <DeContent>
      <CommonSpan color="#AAAAAA">{other.msg}如有疑问，请联系</CommonSpan>
      <CommonSpan active>客服</CommonSpan>
      <Button
        variant="primary"
        style={{
          border: 'none',
          height: '30px',
          width: '60px',
          marginLeft: 'auto'
        }}
        onClick={() => handClickLevel()}
      >
        去升级
      </Button>
    </DeContent>
  </DeAll>
)
const CheckImg = styled.div`
  img {
    width: 36px;
  }
`
export const Happy = ({ level, handClickConfirm, handClickLevel }) => {
  return (
    <DeAll>
      <AutoImg src={VipImg.boxBg} />
      <DeLevel>
        <CommonSpan fontSize="20px" color="#FFE6AB">
          尊敬的 VIP{level} 会员
        </CommonSpan>
      </DeLevel>
      <DeUse style={{ top: '60%' }}>
        <CheckImg>
          <AutoImg src={VipImg.check} />
        </CheckImg>
      </DeUse>
      <DeUse style={{ top: '69%' }}>
        <CommonSpan color="#DF4608" fontWeight="700">
          领取成功！
        </CommonSpan>
      </DeUse>
      <BtnWrap>
        <ButtBox onClick={() => handClickLevel()}>
          <AutoImg s src={VipImg.upgradeBtn} />
          <CommonSpan
            style={{ position: 'absolute' }}
            color="rgb(255, 229, 168)"
          >
            去升级
          </CommonSpan>
        </ButtBox>
        <ButtBox>
          <ButtBox onClick={() => handClickConfirm()}>
            <AutoImg src={VipImg.getBtn} />
            <CommonSpan style={{ position: 'absolute' }} color="#E21714">
              确定17
            </CommonSpan>
          </ButtBox>
        </ButtBox>
      </BtnWrap>
    </DeAll>
  )
}
export default Detail
