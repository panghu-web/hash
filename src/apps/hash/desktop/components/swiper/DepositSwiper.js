/**
 *
 * 存款页面轮播图
 */

import React from 'react'
import styled from 'styled-components'
import { Link } from '@reach/router'
import { ShuSwiper } from '../Swiper'
import FillImg from '../Img'
const depositImg = {
  deposit1: require('../../assets/img/user/deposit_1.jpg'),
  deposit2: require('../../assets/img/user/deposit_2.jpg')
}

const SwiperContentLayout = styled.div`
  width: 100%;
  height: 50px;
  margin: 44px auto 0 auto;
`

const SwiperItem = ({ value, jupmJisu, ...props }) => {
  return (
    <>
      {value.link ? (
        <Link to={value.link}>
          <FillImg src={value.img} />
        </Link>
      ) : (
        <FillImg src={value.img} onClick={() => jupmJisu()} />
      )}
    </>
  )
}

const DepositSwiper = ({ step, jupmJisu }) => {
  const swiperdata = [
    { img: depositImg.deposit1, link: '/user/jobs' },
    { img: depositImg.deposit2 }
  ]
  return (
    <div>
      {step === 'Deposit' && (
        <SwiperContentLayout>
          <ShuSwiper data={swiperdata} Item={SwiperItem} jupmJisu={jupmJisu} />
        </SwiperContentLayout>
      )}
    </div>
  )
}

export default DepositSwiper
