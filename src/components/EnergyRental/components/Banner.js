import React, { useMemo, useState } from 'react'
import styled from 'styled-components'
import Slider from 'react-slick'
import { TENANT_ID } from '../../../constants'
import { hasMobile } from 'utils'
const isMobile = hasMobile()
console.log('isMobile', isMobile)
const IMAGES = {
  v6: {
    trx1: isMobile
      ? require('assets/energy/banner/h5/trx1.jpg')
      : require('assets/energy/banner/pc/trx1.jpg'),
    yx: isMobile
      ? require('assets/energy/banner/h5/yx.jpg')
      : require('assets/energy/banner/pc/yx.jpg')
  },
  m8: {
    trx1: isMobile
      ? require('assets/energy/banner/h5/trx1.jpg')
      : require('assets/energy/banner/pc/trx1.jpg'),
    yx: isMobile
      ? require('assets/energy/banner/h5/yx.jpg')
      : require('assets/energy/banner/pc/yx.jpg')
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
    bottom: ${isMobile ? '5px' : '25px'};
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

  return useMemo(() => {
    return (
      <Slider {...settings}>
        {
          <Img
            style={{
              borderRadius: '10px'
            }}
            src={IMAGES?.[TENANT_ID]?.trx1}
          />
        }
        {
          <Img
            style={{
              borderRadius: '10px'
            }}
            src={IMAGES?.[TENANT_ID]?.yx}
          />
        }
      </Slider>
    )
  }, [settings])
}

export default Banner
