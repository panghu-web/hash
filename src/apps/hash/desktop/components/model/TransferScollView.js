/**
 * 财务互转弹窗
 */

import React from 'react'
import styled from 'styled-components'

import { BetweenFlex, StartFlex } from '../Flex'
import { CommonSpan } from '../Text'
import Icon from '../IconFont'
const ImgLink = {
  AGIN: require('assets/platforms/AGIN.png'),
  all: require('assets/platforms/all.png'),
  BBN: require('assets/platforms/BBIN.png'),
  BG: require('assets/platforms/BG.png'),
  CG: require('assets/platforms/CG.png'),
  CQ: require('assets/platforms/CQ.png'),
  CR: require('assets/platforms/CR.png'),
  HG: require('assets/platforms/CR.png'),
  DS: require('assets/platforms/DS.png'),
  DT: require('assets/platforms/DT.png'),
  FY: require('assets/platforms/FY.png'),
  GFC: require('assets/platforms/GFC.png'),
  // HG: require('assets/platforms/HG.png'),
  HGP: require('assets/platforms/HGP.png'),
  IM: require('assets/platforms/IM.png'),
  JDB: require('assets/platforms/JDB.png'),
  KY: require('assets/platforms/KY.png'),
  LC: require('assets/platforms/LC.png'),
  LH: require('assets/platforms/LH.png'),
  LMG: require('assets/platforms/LMG.png'),
  LY: require('assets/platforms/LY.png'),
  MG: require('assets/platforms/MG.png'),
  my_purse: require('assets/platforms/my_purse.png'),
  OG: require('assets/platforms/OG.png'),
  OGP: require('assets/platforms/OGP.png'),
  PG: require('assets/platforms/PG.png'),
  PT: require('assets/platforms/PT.png'),
  SABAH: require('assets/platforms/SABAH.png'),
  SB: require('assets/platforms/SB.png'),
  TTG: require('assets/platforms/TTG.png'),
  VR: require('assets/platforms/VR.png'),
  IBO: require('assets/platforms/IBO.png'),
  OBSport: require('assets/platforms/OBSport.png'),
  OBG: require('assets/platforms/OBG.png')
}
const getBankLogo = platform => ImgLink[platform + ''] //获取图片地址
const Layout = styled.div`
  width: 100%;
  height: 100%;
  position: fixed;
  top: 0;
  z-index: 5;
  left: 0;
  display: ${props => (props.mask ? 'block' : 'none')};
`
const ContentLayout = styled.div`
  width: 100%;
  height: 413px;
  z-index: 2;
  position: absolute;
  bottom: 0;
  border-top-left-radius: 12px;
  border-top-right-radius: 12px;
  overflow: hidden;
  padding: 0 10px;
  box-sizing: border-box;
  background-color: ${p => p.theme.colors.default};
`
const MaskLayout = styled.div`
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  z-index: 1;
`
const Header = styled(BetweenFlex)`
  margin: auto;
  height: 40px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
`
const MainLayout = styled.div`
  width: 100%;
  height: 373px;
  overflow-y: scroll;
`
const ItemContent = styled(BetweenFlex)`
  height: 40px;
`
const PlatformImg = styled.img`
  width: 26px;
  height: 26px;
  margin-right: 8px;
`
const Item = ({
  handleChange,
  setMask,
  name,
  platform,
  balance,
  values,
  flag = ''
}) => {
  return (
    <ItemContent
      onClick={() => {
        handleChange(platform)
        setMask(false)
      }}
    >
      <StartFlex active={platform === values[flag]}>
        <PlatformImg src={getBankLogo(platform ? platform : 'all')} />
        <CommonSpan active={platform === values[flag]}>
          {name ? name : '中心钱包'}
        </CommonSpan>
        <CommonSpan ml="auto" mr="2" active={platform === values[flag]}>
          ￥{balance}
        </CommonSpan>
        <Icon
          className={
            platform === values[flag] ? 'icon-yuanxingxuanzhong' : 'icon-yuan'
          }
          active={platform === values[flag]}
        />
      </StartFlex>
    </ItemContent>
  )
}

const Main = ({ data, ...props }) => {
  return (
    <MainLayout>
      <div>
        {data.map((s, i) => (
          <Item key={i} {...s} {...props} />
        ))}
      </div>
    </MainLayout>
  )
}

const Content = ({ onClose, ...props }) => (
  <ContentLayout>
    <Header>
      <CommonSpan color="#333">财务互转</CommonSpan>
      <CommonSpan color="#aaa" onClick={onClose} fontSize="0">
        取消
      </CommonSpan>
    </Header>
    <Main {...props} />
  </ContentLayout>
)

const Mask = ({ handClick }) => <MaskLayout onClick={() => handClick()} />

const TransferScollView = ({ mask, setMask, ...props }) => {
  return (
    <Layout mask={mask ? 1 : 0}>
      <Mask handClick={() => setMask(false)} />
      <Content setMask={setMask} {...props} onClose={() => setMask(false)} />
    </Layout>
  )
}

export default TransferScollView
