import React, { useCallback, useMemo, useState } from 'react'
import { navigate } from '@reach/router'
import { ColumnCenterFlex, CenterFlex, Img, Text } from 'components/El'
import IconFont from 'components/IconFont2'
import useService from 'hooks/useService'
import styled from 'styled-components'
import Slider from 'react-slick'
import { useSelector } from 'react-redux'
import useStartBehavior from 'hooks/useStartBehavior'
import useWindowScrollStatus from 'hooks/useWindowScrollStatus'
import useDraggableStickToEdge from 'hooks/useDraggableStickToEdge'
// import { detectionActivity } from 'utils'

const IMAGES = {
  mzcb: require('assets/home/mzcb.png'),
  xypl5: require('assets/home/xypl5.png'),
  clbg: require('assets/home/clbg.png'),
  cltext: require('assets/home/cltext.png'),
  clgif: require('assets/home/clgif.webp')
}

const ChangLong = ({ scrolling }) => {
  const width = 88
  const initialLeft = window.innerWidth - width - 16
  const [direction, setDirection] = useState('right')
  const draggable = useDraggableStickToEdge(
    { left: initialLeft, top: 760 },
    width,
    side => {
      setDirection(side)
    },
    () => {
      navigate('/longDragon')
    }
  )
  return (
    <CenterFlex
      {...draggable}
      width="88px"
      height="88px"
      border="1px solid #FFFFFF"
      boxShadow="0px 0px 12px 0px #CFDFF0"
      {...(direction === 'right'
        ? {
            borderRadius: '44px 0 0 44px',
            borderRight: 'none'
          }
        : {
            borderRadius: ' 0 44px 44px 0',
            borderLeft: 'none'
          })}
      style={{
        ...draggable.style,
        // background: `url(${IMAGES.clbg}) no-repeat center`,
        // backgroundSize: '100%',
        background: 'linear-gradient(239.08deg, #5180F6 8.07%, #7FC0FB 81.27%)',
        zIndex: 22,
        ...(scrolling
          ? {
              transition: 'left 0.2s',
              left: direction === 'right' ? initialLeft + width / 2 : -width / 2
            }
          : {})
        // top: '758px'
      }}
    >
      <CenterFlex
        borderRadius="50%"
        style={{
          background: `url(${IMAGES.clgif}) no-repeat center`,
          backgroundSize: '100%'
        }}
        width="74px"
        height="74px"
        border="1px solid #fff"
      >
        <Img
          src={IMAGES.cltext}
          width="50px"
          height="auto"
          draggable="false"
          style={{ userSelect: 'none', pointerEvents: 'none' }}
        />
      </CenterFlex>
    </CenterFlex>
  )
}

const ActivityItem = ({ item, handleClose, isDraggingRef }) => {
  return (
    <CenterFlex
      width="120px"
      height="120px"
      style={{ position: 'relative' }}
      onClick={e => {
        if (isDraggingRef.current) {
          e.preventDefault()
          e.stopPropagation()
          return
        }
        item.handleClick()
      }}
    >
      <Img
        src={item.bgImg}
        width={'auto'}
        height={'88%'}
        draggable="false"
        style={{ userSelect: 'none', pointerEvents: 'none' }}
      />
      <CenterFlex
        style={{
          position: 'absolute',
          top: 0,
          right: 0
        }}
        bg="#666"
        borderRadius="50%"
        width="20px"
        height="20px"
        onClick={event => {
          event.stopPropagation()
          handleClose(item)
        }}
      >
        <IconFont
          className={'icon-close'}
          color="#fff"
          style={{
            fontSize: '10px'
          }}
        />
      </CenterFlex>
    </CenterFlex>
  )
}

const ActivityLayout = styled.div`
  width: 120px;
  height: 120px;
  z-index: 22;
  box-sizing: border-box;
`
// eslint-disable-next-line no-unused-vars
const Activity = ({ scrolling }) => {
  const { isAuthenticated } = useSelector(state => state.user)
  const { startLogin } = useStartBehavior()
  const { data: discountData } = useSelector(state => state.discount)
  const [activityClosedList, setActivityClosedList] = useState(
    JSON.parse(window.sessionStorage.getItem('activityClosedList')) || []
  )
  const data = useMemo(
    () =>
      [
        {
          name: '幸运排列5',
          bgImg: IMAGES.xypl5,
          handleClick: () => {
            isAuthenticated ? navigate('/welfare?tab=幸运排列5') : startLogin()
          }
        }
        // {
        //   name: '每周冲榜',
        //   bgImg: IMAGES.mzcb,
        //   handleClick: () => {
        //     isAuthenticated
        //       ? navigate('/discount?tab=盈利排行榜')
        //       : startLogin()
        //   }
        // }
      ]
        .filter(
          s => !activityClosedList.includes(s.name) //&& detectionActivity(s.name)
        )
        .filter(s => discountData.find(i => s.name === i.name)),
    [isAuthenticated, startLogin, activityClosedList, discountData]
  )
  const settings = {
    dots: false,
    infinite: true,
    arrows: false,
    speed: 300,
    autoplay: true,
    slidesToShow: 1,
    autoplaySpeed: 8000,
    initialSlide: 0,
    draggable: false
  }
  const handleClose = useCallback(item => {
    setActivityClosedList(o => {
      const arr = [item.name, ...o]
      window.sessionStorage.setItem('activityClosedList', JSON.stringify(arr))
      return arr
    })
  }, [])

  const width = 120
  const initialLeft = window.innerWidth - width - 16
  const [direction, setDirection] = useState('left')
  const { isDraggingRef, ...draggable } = useDraggableStickToEdge(
    { left: 0, top: 580 },
    width,
    side => {
      setDirection(side)
    }
  )

  return data?.length > 0 ? (
    <ActivityLayout
      {...draggable}
      style={{
        ...draggable.style,
        ...(scrolling
          ? {
              transition: 'left 0.2s',
              left: direction === 'right' ? initialLeft + width / 2 : -width / 2
            }
          : {})
      }}
    >
      <Slider {...settings}>
        {data.map((item, index) => {
          return (
            <div key={index}>
              <ActivityItem
                item={item}
                handleClose={handleClose}
                isDraggingRef={isDraggingRef}
              />
            </div>
          )
        })}
      </Slider>
    </ActivityLayout>
  ) : null
}

export default ({ handleOpenOpenScreen }) => {
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const { handleOpenServiceModel } = useService()
  const { startEnergyRental } = useStartBehavior()
  const data = [
    {
      title: '客服',
      img: require('assets/home/weiget/service.png'),
      img_active: require('assets/home/weiget/service_active.png'),
      handleClick: () => {
        handleOpenServiceModel()
      }
    },
    {
      title: '公告',
      img: require('assets/home/weiget/gg.png'),
      img_active: require('assets/home/weiget/gg_active.png'),
      handleClick: () => {
        handleOpenOpenScreen()
      }
    },
    {
      title: '帮助',
      img: require('assets/home/weiget/help.png'),
      img_active: require('assets/home/weiget/help_active.png'),
      handleClick: () => {
        navigate('/help/home')
      }
    },
    {
      title: '下载',
      img: require('assets/home/weiget/install.png'),
      img_active: require('assets/home/weiget/install_active.png'),
      handleClick: () => {
        navigate('/help/related_software_download')
      }
    },
    {
      title: '兑换',
      img: require('assets/home/weiget/exchange.png'),
      img_active: require('assets/home/weiget/exchange_active.png'),
      handleClick: () => {
        navigate('/user/exchange_center')
      }
    },
    {
      title: '能量',
      img: require('assets/home/weiget/energy.png'),
      img_active: require('assets/home/weiget/energy_active.png'),
      handleClick: () => {
        startEnergyRental('/user/energy_rental?tabIndex=Energy')
      }
    },
    {
      title: '带宽',
      img: require('assets/home/weiget/bandwidth.png'),
      img_active: require('assets/home/weiget/bandwidth_active.png'),
      handleClick: () => {
        startEnergyRental('/user/energy_rental?tabIndex=Bandwidth')
      }
    }
  ]
  const scrolling = useWindowScrollStatus()
  return (
    <>
      <ColumnCenterFlex
        height="auto"
        width="auto"
        zIndex="15"
        style={{
          position: 'fixed',
          right: '20px',
          top: '200px'
        }}
      >
        {data.map((item, index) => {
          const isHovered = hoveredIndex === index
          return (
            <ColumnCenterFlex
              key={index}
              width="auto"
              height="auto"
              bg="#fff"
              padding="6px 12px"
              borderRadius="8px"
              margin="5px 0"
              style={{
                cursor: 'pointer',
                transition: 'background 0.3s ease'
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => item.handleClick && item.handleClick()}
            >
              {item.icon && (
                <IconFont
                  className={item.icon}
                  color={isHovered ? 'active' : '#666'}
                  style={{ fontSize: '20px' }}
                />
              )}

              {item.img && (
                <Img
                  src={isHovered ? item.img_active : item.img}
                  height="30px"
                  width="auto"
                />
              )}
              <Text marginTop="5px" color={isHovered ? 'active' : '#333'}>
                {item.title}
              </Text>
            </ColumnCenterFlex>
          )
        })}
      </ColumnCenterFlex>
      {true && (
        <>
          <ChangLong scrolling={scrolling} />
          <Activity scrolling={scrolling} />
        </>
      )}
    </>
  )
}
