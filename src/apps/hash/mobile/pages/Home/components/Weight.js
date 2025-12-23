import React, { useCallback, useMemo, useState } from 'react'
import styled from 'styled-components'
import Slider from 'react-slick'
import { useSelector } from 'react-redux'
import { navigate } from '@reach/router'
import useWindowScrollStatus from 'hooks/useWindowScrollStatus'
import useStartBehavior from 'hooks/useStartBehavior'
import { CenterFlex, Img } from 'components/El'
import IconFont from 'components/IconFont2'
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
  const width = 54
  const initialLeft = window.innerWidth - width
  const [direction, setDirection] = useState('right')
  const draggable = useDraggableStickToEdge(
    { left: initialLeft, top: 120 },
    width,
    side => {
      setDirection(side)
    }
  )
  return (
    <CenterFlex
      {...draggable}
      width="54px"
      height="54px"
      border="1px solid #FFFFFF"
      boxShadow="0px 0px 12px 0px #CFDFF0"
      {...(direction === 'right'
        ? {
            borderRadius: '33px 0 0 33px',
            borderRight: 'none'
          }
        : {
            borderRadius: ' 0 33px 33px 0',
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
      }}
      onClick={() => {
        navigate('/longDragon')
      }}
    >
      <CenterFlex
        borderRadius="50%"
        style={{
          background: `url(${IMAGES.clgif}) no-repeat center`,
          backgroundSize: '100%'
        }}
        width="44px"
        height="44px"
        border="1px solid #fff"
      >
        <Img src={IMAGES.cltext} width="36px" height="auto" />
      </CenterFlex>
    </CenterFlex>
  )
}

const ActivityItem = ({ item, handleClose }) => {
  return (
    <CenterFlex
      width="100px"
      height="100px"
      style={{ position: 'relative' }}
      onClick={() => {
        item.handleClick()
      }}
    >
      <Img src={item.bgImg} width={'auto'} height={'88%'} />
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
  width: 100px;
  height: 100px;
  z-index: 22;
  box-sizing: border-box;
`
// eslint-disable-next-line no-unused-vars
const Activity = ({ scrolling }) => {
  const { isAuthenticated } = useSelector(state => state.user)
  const { data: discountData } = useSelector(state => state.discount)
  const { startLogin } = useStartBehavior()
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
            isAuthenticated ? navigate('/discount?tab=幸运排列5') : startLogin()
          }
        },
        {
          name: '每周冲榜',
          bgImg: IMAGES.mzcb,
          handleClick: () => {
            isAuthenticated
              ? navigate('/discount?tab=盈利排行榜')
              : startLogin()
          }
        }
      ]
        .filter(
          s => !activityClosedList.includes(s.name) //&& detectionActivity(s.name)
        )
        .filter(s => discountData.find(i => s.name === i.name)),
    [discountData, isAuthenticated, startLogin, activityClosedList]
  )
  const settings = {
    dots: false,
    infinite: true,
    arrows: false,
    speed: 300,
    autoplay: true,
    slidesToShow: 1,
    autoplaySpeed: 8000,
    initialSlide: 0
  }
  const handleClose = useCallback(item => {
    setActivityClosedList(o => {
      const arr = [item.name, ...o]
      window.sessionStorage.setItem('activityClosedList', JSON.stringify(arr))
      return arr
    })
  }, [])

  const width = 100
  const initialLeft = window.innerWidth - width
  const [direction, setDirection] = useState('right')
  const draggable = useDraggableStickToEdge(
    { left: initialLeft, top: 400 },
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
              <ActivityItem item={item} handleClose={handleClose} />
            </div>
          )
        })}
      </Slider>
    </ActivityLayout>
  ) : null
}

export default () => {
  const scrolling = useWindowScrollStatus()
  return (
    <>
      {true && (
        <>
          <ChangLong scrolling={scrolling} />
          <Activity scrolling={scrolling} />
        </>
      )}
    </>
  )
}
