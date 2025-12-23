import React, { useState } from 'react'
import styled from 'styled-components'
import { Link } from '@reach/router'
import { useSelector } from 'react-redux'
import Slider from 'react-slick'
import { detectionActivity } from 'utils'
import { TENANT_ID } from '../../../../../../constants'

const INCLUDES = ['v6'].includes(TENANT_ID)

const IMAGES = {
  v6: {
    agent: require('assets/banner/agent.v6.jpg'),
    prizePool: require('assets/banner/prizePool.v6.jpg'),
    app: require('assets/banner/app.v6.jpg')
  },
  m8: {
    agent: require('assets/banner/agent.m8.jpg'),
    prizePool: require('assets/banner/prizePool.m8.jpg'),
    app: require('assets/banner/app.m8.jpg')
  }
}

const Img = styled.img`
  width: 100%;
  max-height: 100%;
  display: block;
  overflow: hidden;
`
const SlickDots = styled.ul`
  &.slick-dots {
    bottom: 25px;
    z-index: 0;
    li {
      width: 10px;
      height: 4px;
      background: #fff;
      border-radius: 2px;
      margin: 0px 3px;
      opacity: 0.4;
      button {
        width: 4px;
        height: 4px;
        padding: 0;
        &::before {
          display: none;
        }
      }
      &.slick-active {
        width: 20px;
        background: #fff;
        opacity: 1;
      }
    }
  }
`
const Banner = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const settings = {
    dots: true,
    infinite: true,
    arrows: false,
    speed: 500,
    autoplay: true,
    fade: true,
    slidesToShow: 1,
    autoplaySpeed: 5000,
    pauseOnHover: false,
    initialSlide: currentIndex,
    appendDots: dots => <SlickDots>{dots}</SlickDots>,
    beforeChange: (oldIndex, newIndex) => {
      setCurrentIndex(newIndex)
    }
  }

  const {
    // is_agent,
    loading,
    spectatorGroup /*, officialChannel*/
  } = useSelector(state => state.hash)
  const { listLoading } = useSelector(state => state.discount)
  return !loading && !listLoading ? (
    <Slider {...settings}>
      {INCLUDES && (
        <Link
          to="/"
          onClick={() => {
            window.open(spectatorGroup, '_blank')
          }}
        >
          <Img src={require('assets/banner/guanzhanqu.jpg')} />
        </Link>
      )}
      {detectionActivity('实时返水') && (
        <Link to="/discount?tab=实时返水">
          <Img src={require('assets/banner/ssfs.jpg')} />
        </Link>
      )}
      {detectionActivity('绑定机器人送10U') && (
        <Link to="/discount?tab=绑定机器人送10U">
          <Img src={require('assets/banner/telegram.jpg')} />
        </Link>
      )}
      {detectionActivity('新玩家3次包赢') && (
        <Link to="/discount?tab=新玩家3次包赢">
          <Img src={require('assets/banner/newUser.jpg')} />
        </Link>
      )}
      {detectionActivity('投注手续费全免') && (
        <Link to="/discount?tab=投注手续费全免">
          <Img src={require('assets/banner/sxfqm.jpg')} />
        </Link>
      )}
      {detectionActivity('千万奖池,验资送U') && (
        <Link to="/discount?tab=千万奖池,验资送U">
          <Img src={IMAGES?.[TENANT_ID]?.prizePool} />
        </Link>
      )}
      {detectionActivity('全民代理') && (
        <Link to="/discount?tab=全民代理">
          <Img src={require('assets/banner/wxjdl.jpg')} />
        </Link>
      )}
      {detectionActivity('尽享全网最高返水') && (
        <Link to="/discount?tab=尽享全网最高返水">
          <Img src={require('assets/banner/zgfs.jpg')} />
        </Link>
      )}{' '}
      {/* <Link to="/">
        <Img src={IMAGES?.[TENANT_ID]?.app} />
      </Link> */}
    </Slider>
  ) : (
    <Slider {...settings}>
      <Link to={'/promote?tabIndex=Links'}>
        <Img src={IMAGES?.[TENANT_ID]?.agent} />
      </Link>
    </Slider>
  )
}

export default Banner
