import React, { useState } from 'react'
import styled from 'styled-components'
import Slider from 'react-slick'
import { useSelector } from 'react-redux'
import { detectionActivity } from 'utils'
import Reserve from '../Reserve'
import { TENANT_ID } from 'constants.js'

const IMAGES = {
  v6: {
    confirm_deliver_USDT: require('../../../assets/img/home/banner/confirm_deliver_USDT.v6.jpg'),
    app: require('../../../assets/img/home/banner/app.v6.jpg'),
    join_day: require('../../../assets/img/home/banner/join_day.v6.jpg')
  },
  m8: {
    confirm_deliver_USDT: require('../../../assets/img/home/banner/confirm_deliver_USDT.m8.jpg'),
    app: require('../../../assets/img/home/banner/app.m8.jpg'),
    join_day: require('../../../assets/img/home/banner/join_day.m8.jpg')
  }
}

const BannerWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 400px;
  .slick-dots {
    bottom: 20px;
  }
`

const SliderWrapper = styled.div`
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  margin: 0 auto;
  position: relative;
`

const Slide = styled.div`
  width: 100%;
  height: 400px;
  background-image: url(${props => props.bg});
  background-size: cover;
  background-position: center;
  cursor: pointer;
`

const SlickDots = styled.ul`
  &.slick-dots {
    bottom: 20px;
    z-index: 1;
    width: 1300px;
    left: 50%;
    transform: translateX(-50%);
    text-align: left;
    li {
      height: 8px;
      width: 15px;
      border-radius: 4px;
      background: #eefafe;
      button {
        &::before {
          content: '';
          display: none;
        }
      }
      &.slick-active {
        width: 30px;
        background: #fff; /* 活跃状态颜色 */
      }
    }
  }
`

const Banner = () => {
  const [isSliding, setIsSliding] = useState(false)
  const {
    // is_agent,
    loading,
    spectatorGroup /*, officialChannel*/
  } = useSelector(state => state.hash)
  const { listLoading } = useSelector(state => state.discount)

  // 图片数据
  const slides = [
    {
      isShow: detectionActivity('投注手续费全免'),
      link: '/welfare?tab=投注手续费全免',
      src: require('../../../assets/img/home/banner/all_handling_fees_are_waived.jpg')
    },
    {
      isShow: detectionActivity('实时返水'),
      link: '/welfare?tab=实时返水',
      src: require('../../../assets/img/home/banner/ssfs.jpg')
    },
    {
      isShow: detectionActivity('绑定机器人送10U'),
      link: '/welfare?tab=绑定机器人送10U',
      src: require('../../../assets/img/home/banner/bind_TG.jpg')
    },
    {
      isShow: detectionActivity('千万奖池,验资送U'),
      link: '/welfare?tab=千万奖池,验资送U',
      src: IMAGES[TENANT_ID]?.confirm_deliver_USDT
    },
    {
      isShow: detectionActivity('新玩家3次包赢'),
      link: '/welfare?tab=新玩家3次包赢',
      src: require('../../../assets/img/home/banner/new_player.jpg')
    },
    {
      isShow: detectionActivity('实时反水'),
      link: '/welfare?tab=实时反水',
      src: require('../../../assets/img/home/banner/ssfs.jpg')
    },
    {
      isShow: true,
      src: IMAGES[TENANT_ID]?.join_day
    },
    // {
    //   isShow: true,
    //   src: IMAGES[TENANT_ID]?.app
    // },
    ...(['v6'].includes(TENANT_ID)
      ? [
          {
            isShow: true,
            link: spectatorGroup,
            target: '_blank',
            src: require('../../../assets/img/home/banner/join_watch_the_game.jpg')
          }
        ]
      : [])
  ]

  const settings = {
    dots: true,
    infinite: true,
    arrows: true,
    speed: 500,
    autoplay: true,
    swipeToSlide: true,
    slidesToShow: 1,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    appendDots: dots => <SlickDots>{dots}</SlickDots>,
    beforeChange: () => {
      setIsSliding(true) // 开始滑动
    },
    afterChange: () => {
      setIsSliding(false) // 滑动结束
    }
  }

  const handleClick = (e, link, target) => {
    console.log('handleClick', link)
    if (isSliding) {
      e.preventDefault() // 阻止跳转
    } else {
      if (!link) return
      if (target) {
        window.open(link, '_blank')
      } else {
        window.location.href = link // 跳转链接
      }
    }
  }

  return (
    <BannerWrapper>
      {!loading && !listLoading ? (
        <SliderWrapper>
          <Slider {...settings}>
            {slides.map((slide, index) => {
              return slide.isShow ? (
                <Slide
                  key={index}
                  bg={slide.src}
                  onClick={e => {
                    slide.handleClick
                      ? slide.handleClick(e)
                      : handleClick(e, slide.link, slide.target)
                  }}
                />
              ) : null
            })}
          </Slider>
        </SliderWrapper>
      ) : (
        <SliderWrapper>
          <Slider {...settings}>
            <Slide bg={IMAGES[TENANT_ID]?.join_day} onClick={e => {}} />
          </Slider>
        </SliderWrapper>
      )}
      <Reserve />
    </BannerWrapper>
  )
}

export default Banner
