/**
 * 轮播图
 */

import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import styled from 'styled-components'
import Swiper from '../Swiper'
import FillImg from '../Img'
import { Link } from '@reach/router'
import { browser, funDownload } from 'utils'
import { fetchAppUrl } from 'slices/jobs'
import { TENANT_ID } from '../../../../../constants'
import DownLoadModel from '../model/DownLoadModel'

const guideSwiperImg = {
  swiper2: require('../../assets/img/home/swiper_2.jpg'),
  swiper1: require('../../assets/img/home/swiper_1.jpg'),
  swiper5: require('../../assets/img/home/swiper_5.jpg'),
  swiper6: require('../../assets/img/home/6vn_swiper.jpg'),
  swiper13: require('../../assets/img/home/swiper_13.jpg'),
  swiper15: require('../../assets/img/home/red.jpg'),
  swiper16: require('../../assets/img/home/swiper_16.jpg'),
  swiper17: require('../../assets/img/home/usdt1.jpg'),
  //swiper10: require('../../assets/img/home/zhongqiu1.jpg'),
  swiper11: require('../../assets/img/home/zhongqiu2.jpg')
}

const Img = {
  ios1: require('../../assets/img/down/1.png'),
  ios2: require('../../assets/img/down/2.png'),
  ios3: require('../../assets/img/down/3.png'),
  ios4: require('../../assets/img/down/4.png'),
  ios5: require('../../assets/img/down/5.png'),
  ios6: require('../../assets/img/down/6.png'),
  ios7: require('../../assets/img/down/7.png'),
  ios8: require('../../assets/img/down/8.png'),
  ios9: require('../../assets/img/down/9.png')
}
const Layout = styled.div`
  width: 100%;
  padding-top: 44px;
`

/**
 * app下载图
 */
const downloadImg = {
  vns8: 'swiper1',
  vns6: 'swiper1',
  v999: 'swiper8'
}

const GuideSwiper = () => {
  const { appDownloadUrl } = useSelector(state => state.jobs)
  const androidAppUrl = useSelector(state => state.jobs.androidAppUrl)
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(fetchAppUrl()).catch(console.warn)
  }, [dispatch])
  const dataList = [
    Img.ios1,
    Img.ios2,
    Img.ios3,
    Img.ios4,
    Img.ios5,
    Img.ios6,
    Img.ios7,
    Img.ios8,
    Img.ios9
  ]
  const [show, setShow] = useState(false)
  const state = {
    data: [
      // <Link to="/discount?need=Zhongqiu1" state={{ need: 'Zhongqiu1' }}>
      //   <FillImg src={guideSwiperImg.swiper10} />
      // </Link>,
      <Link to="/discount?need=Zhongqiu2" state={{ need: 'Zhongqiu2' }}>
        <FillImg src={guideSwiperImg.swiper11} />
      </Link>,
      <div
        onClick={() => {
          if (browser.versions.ios) {
            setShow(true)
          } else {
            funDownload(androidAppUrl)
          }
        }}
        style={{ width: '100%', height: '100%' }}
      >
        <FillImg src={guideSwiperImg[downloadImg[TENANT_ID]]} />
      </div>,
      <Link to="/discount?need=Red" state={{ need: 'Red' }}>
        <FillImg src={guideSwiperImg.swiper15} />
      </Link>,
      <Link to="/discount?need=NewPlayer" state={{ need: 'NewPlayer' }}>
        <FillImg src={guideSwiperImg.swiper2} />
      </Link>,
      <Link to={`/classify?activeIndex=1`}>
        <FillImg src={guideSwiperImg.swiper5} />
      </Link>,
      <Link to="/discount?need=Usdt1" state={{ need: 'Usdt1' }}>
        <FillImg src={guideSwiperImg.swiper17} />
      </Link>,
      <Link to="/discount?need=Usdt2" state={{ need: 'Usdt2' }}>
        <FillImg src={guideSwiperImg.swiper13} />
      </Link>,
      <Link to="/">
        <FillImg src={guideSwiperImg.swiper16} />
      </Link>
    ]
  }
  return (
    <Layout>
      <Swiper state={state} autoplay={true} />
      <DownLoadModel
        appDownloadUrl={appDownloadUrl}
        model={show}
        List={dataList}
        changeModel={() => {
          setShow(false)
        }}
      />
    </Layout>
  )
}

export default GuideSwiper
