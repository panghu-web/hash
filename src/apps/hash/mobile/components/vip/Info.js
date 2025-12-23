import React from 'react'
import styled from 'styled-components'
import { CommonSpan } from '../Text'
import { Link } from '@reach/router'
import Button from '../Button'
import Flex from 'components/Flex'
import FillImg from '../Img'
import IconFont from '../IconFont'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const IMAGES = [
  { img: require('assets/vip/vip0.png'), key: 'vip0' },
  { img: require('assets/vip/vip1.png'), key: 'vip1' },
  { img: require('assets/vip/vip2.png'), key: 'vip2' },
  { img: require('assets/vip/vip3.png'), key: 'vip3' },
  { img: require('assets/vip/vip4.png'), key: 'vip4' },
  { img: require('assets/vip/vip5.png'), key: 'vip5' },
  { img: require('assets/vip/vip6.png'), key: 'vip6' },
  { img: require('assets/vip/vip7.png'), key: 'vip7' },
  { img: require('assets/vip/vip8.png'), key: 'vip8' },
  { img: require('assets/vip/vip9.png'), key: 'vip9' },
  { img: require('assets/vip/vip10.png'), key: 'vip10' },
  { img: require('assets/vip/vip11.png'), key: 'vip11' },
  { img: require('assets/vip/vip12.png'), key: 'vip12' },
  { img: require('assets/vip/vip13.png'), key: 'vip13' },
  { img: require('assets/vip/vip14.png'), key: 'vip14' },
  { img: require('assets/vip/vip15.png'), key: 'vip15' },
  { img: require('assets/vip/vip16.png'), key: 'vip16' },
  { img: require('assets/vip/vip17.png'), key: 'vip17' },
  { img: require('assets/vip/vip18.png'), key: 'vip18' },
  { img: require('assets/vip/vip19.png'), key: 'vip19' },
  { img: require('assets/vip/vip20.png'), key: 'vip20' },
  { img: require('assets/vip/vip21.png'), key: 'vip21' },
  { img: require('assets/vip/vip22.png'), key: 'vip22' },
  { img: require('assets/vip/vip23.png'), key: 'vip23' },
  { img: require('assets/vip/vip24.png'), key: 'vip24' },
  { img: require('assets/vip/vip25.png'), key: 'vip25' },
  { img: require('assets/vip/vip26.png'), key: 'vip26' },
  { img: require('assets/vip/vip27.png'), key: 'vip27' },
  { img: require('assets/vip/vip28.png'), key: 'vip28' },
  { img: require('assets/vip/vip29.png'), key: 'vip29' },
  { img: require('assets/vip/vip30.png'), key: 'vip30' }
]
const InfoBox = styled(Flex)`
  margin: 20px 0 10px;
  align-items: center;
`
const InfoBoxContent = styled(Flex)`
  position: relative;
  width: 100%;
  flex-direction: column;
`
const LevelImg = styled.div`
  max-width: 52px;
  margin-right: 15px;
  img {
    object-fit: cover;
  }
`
const UpgradeBtn = styled(Button)`
  width: auto;
  padding: 7px 10px 7px 20px;
  border-radius: 0;
  border-top-left-radius: 30px;
  border-bottom-left-radius: 30px;
  position: absolute;
  font-size: 14px;
  right: -10px;
  top: 50%;
  transform: translateY(-50%);
  border: 0;
`
const InfoBoxC = ({ userInfo }) => (
  <InfoBox>
    <LevelImg>
      <FillImg src={IMAGES[userInfo.level]?.img} />
    </LevelImg>
    <InfoBoxContent>
      <CommonSpan color="#333" fontSize="16px" fontWeight="800">
        {userInfo.username}
      </CommonSpan>
      <CommonSpan color="#aaa" fontSize="0" mt="6px">
        当前等级
        <CommonSpan fontSize="0" active>
          VIP{userInfo.level}
        </CommonSpan>
      </CommonSpan>
      <Link to="/user/deposit" style={{ width: '100%' }}>
        <UpgradeBtn variant="primary">
          去升级{' '}
          <IconFont className="icon-return" style={{ fontSize: '12px' }} />
        </UpgradeBtn>
      </Link>
    </InfoBoxContent>
  </InfoBox>
)

export default InfoBoxC
