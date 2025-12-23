import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
// import { navigate } from '@reach/router'
import CenterFlex, { BetweenFlex, StartFlex } from './Flex'
import { fetchNoticesLive } from 'slices/notice'
import { useDispatch, useSelector } from 'react-redux'
import { MEDIA_URL } from '../../../../constants'
import { CommonSpan } from './Text'
import FillImg from './Img'
import { Checkbox } from 'antd-mobile'
//import FontIcon from './FontIcon'

const Img = {
  cancel: require('../assets/img/home/cancel.png')
}
const LayoutBox = styled.div`
  width: 100%;
  height: 100%;
  position: fixed;
  top: 0;
  z-index: 999;
  left: 0;
  display: ${props => (props.visible ? 'block' : 'none')};
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(2px);
`
const Box = styled.div`
  width: 95%;
  margin: 50px auto 0;
  border-radius: 6px;
  backdrop-filter: saturate(180%) blur(20px);
`
const HeaderView = styled(BetweenFlex)`
  width: 100%;
  height: 40px;
  border-top-left-radius: 6px;
  border-top-right-radius: 6px;
  background: rgba(21, 22, 26, 0.6);
  position: relative;
  padding: 0 20px;
`

const Header = ({ setVisible }) => {
  return (
    <HeaderView>
      <CommonSpan active fontSize="14px" fontWeight="bold">
        公告
      </CommonSpan>
      <FillImg
        src={Img.cancel}
        style={{
          position: 'absolute',
          right: '10px',
          top: '10px',
          height: '14px',
          width: '14px'
        }}
        onClick={() => {
          setVisible(false)
          window.sessionStorage.setItem('cloudFlashPayVisible', 'close') //记录已读关闭状态
        }}
      />
    </HeaderView>
  )
}

const ContentView = styled.div`
  width: 100%;
  background: rgba(21, 22, 26, 0.6);
  max-height: 500px;
  overflow: auto;
`
const AnnouncementNav = styled(StartFlex)`
  height: 45px;
  color: ${p => p.theme.colors[p.active ? 'active' : 'light-silver']};
  border-bottom: 1px solid #585d65;
`
const Crile = styled.div`
  width: 10px;
  height: 10px;
  border-radius: 10px;
  margin: 0 20px;
  background: ${p => p.theme.colors.active};
`
const Neirong = styled.div`
  width: 100%;
  max-height: 400px;
  overflow: auto;
`
const ContentText = styled.div`
  font-family: '微软雅黑';
  font-weight: 400;
  font-style: normal;
  font-size: 16px;
  color: ${p => p.theme.colors['light-silver']};
  line-height: 20px;
  padding: 0 20px;
`
const Time = styled(CenterFlex)`
  height: 40px;
  color: ${p => p.theme.colors.silver};
  .ant-checkbox + span {
    padding-left: 0;
  }
  .am-checkbox {
    width: 17px !important;
    height: 17px !important;
  }
  .am-checkbox-inner {
    border-radius: 0 !important;
    top: -3px !important;
    border: 1px solid ${p => p.theme.colors.silver} !important;
  }
`
const Hour = ({ setVisible }) => {
  const [status, setStatus] = useState(false)
  return (
    <Time>
      <Checkbox
        onChange={() => {
          setStatus(!status)
        }}
      >
        {' '}
        <span style={{ color: '#8E8E99' }}>24x小时内不再弹出</span>
      </Checkbox>
    </Time>
  )
}

const Content = ({ liveData }) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const item = liveData[activeIndex] || {}
  const { title, cover, content } = item
  return (
    <ContentView>
      <Neirong>
        <CenterFlex height="40px">
          <CommonSpan active fontSize="18px" fontWeight="bold">
            {title}
          </CommonSpan>
        </CenterFlex>
        <div style={{ width: '100%', height: '100%', overflowY: 'auto' }}>
          {cover && <FillImg src={MEDIA_URL + cover} />}
          <ContentText dangerouslySetInnerHTML={{ __html: content || title }} />
        </div>
      </Neirong>
      {liveData.map((s, i) => (
        <AnnouncementNav
          key={i}
          acive={activeIndex === i}
          onClick={() => {
            setActiveIndex(i)
          }}
        >
          <Crile />
          {s.title}
        </AnnouncementNav>
      ))}
    </ContentView>
  )
}
const Announcement = () => {
  const dispatch = useDispatch()
  let flag = window.sessionStorage.getItem('cloudFlashPayVisible') === null
  const { liveData = [] } = useSelector(state => state.notice)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    dispatch(fetchNoticesLive('PC')).catch(console.wran)
  }, [dispatch])
  useEffect(() => {
    if (flag && liveData.length > 0) {
      setVisible(true)
    }
    // if (liveData.length > 0) {
    //   setVisible(true)
    // }
  }, [liveData.length, flag])
  return (
    <LayoutBox visible={visible}>
      <Box>
        <Header setVisible={setVisible} />
        <Content liveData={liveData} />
        <Hour setVisible={setVisible} />
      </Box>
    </LayoutBox>
  )
}
export default Announcement
