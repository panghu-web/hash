import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { Header } from '../../components/Header'
import Android from './Android'
import Ios from './IOS'
import { Img as BaseImg } from 'components/El'
import { isIosEquipment } from 'utils'
const IMAGES = {
  banner: require('../../assets/img/anti_hijacking_tutorial/banner.jpg'),
  text1: require('../../assets/img/anti_hijacking_tutorial/text1.png'),
  backTop: require('../../assets/img/anti_hijacking_tutorial/backTop.png'),
  1: require('../../assets/img/anti_hijacking_tutorial/1.png'),
  2: require('../../assets/img/anti_hijacking_tutorial/2.png'),
  3: require('../../assets/img/anti_hijacking_tutorial/3.png'),
  4: require('../../assets/img/anti_hijacking_tutorial/4.png'),
  5: require('../../assets/img/anti_hijacking_tutorial/5.png'),
  6: require('../../assets/img/anti_hijacking_tutorial/6.png')
}
const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  background: #fff;
  background-size: 100% 100%;
  padding-top: 48px;
  max-width: 500px;
  overflow-x: hidden;
`

const Img = styled(BaseImg)`
  margin: 10px 0;
`

const BackTop = ({ visibilityHeight = 200 }) => {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop
      setVisible(scrollTop > visibilityHeight) // 控制可见性
    }

    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [visibilityHeight])

  if (!visible) return null // 未到达指定高度时不渲染组件

  return (
    <Img
      width="auto"
      height="50px"
      style={{
        cursor: 'pointer',
        position: 'fixed',
        right: 0,
        bottom: '200px',
        zIndex: 10
      }}
      src={IMAGES.backTop}
      onClick={() => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }}
    />
  )
}

export default () => {
  const isIos = isIosEquipment()

  return (
    <Layout>
      <Header title='防劫持教程'/>
      <Img src={IMAGES.banner} height="auto" />
      <BackTop visibilityHeight={300} />
      {isIos ? <Ios /> : <Android />}
    </Layout>
  )
}
