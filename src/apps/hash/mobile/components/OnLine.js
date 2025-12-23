import React, { useState, /*useRef,*/ useEffect } from 'react'
import styled from 'styled-components'
import { useDispatch, useSelector } from 'react-redux'
import { serviceParams } from 'utils'
import { fetchService, setServiceOnline } from 'slices/site'
import withServer from 'hoc/withServer'
import Icon from './IconFont'

const IMAGES = {
  cs: require('../assets/img/cs.png'),
  xuanfuqiu: require('../assets/img/xuanfuqiu.gif'),
  dian: require('../assets/img/msg_num.svg')
}

const NormalNavBar = styled.div`
  text-decoration: none;
  width: 100%;
  height: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 4px 0;
  color: #aaa;
  position: relative;
`
const CenterButton = styled.div`
  width: 100%;
  height: 45px;
  /* top: -23px; */
  text-align: center;
  position: absolute;
  /* background: url(${p => p.src}) center no-repeat;
  background-size: 100%; */
`
const Point = styled.div`
  position: absolute;
  top: 0;
  right: -10px;
  width: 20px;
  height: 20px;
  line-height: 20px;
  text-align: center;
  color: #fff;
  background: url(${IMAGES.dian}) center no-repeat;
  background-size: 100%;
`
const Font = styled.div`
  font-size: 12px;
  margin-top: 26px;
`
const ChatWindowView = styled.div`
  height: 100%;
`
const ChatWindow = styled.iframe`
  border: 0;
  height: 100%;
  width: 100%;
`

const L = styled.div`
  position: fixed;
  transition: bottom 0.2s ease;
  overflow: hidden;
  box-sizing: border-box;
  bottom: ${p => (p.visible ? '0' : '-100%')};
  z-index: 1000;
  height: 100%;
  background: #fff;
  width: 100%;
  left: 0;
`
const NormalNav = ({ newmsg }) => {
  return (
    <NormalNavBar>
      <CenterButton src={newmsg ? IMAGES.xuanfuqiu : IMAGES.cs}>
        {newmsg && newmsg.num && <Point>{newmsg.num}</Point>}
        <Icon
          className="icon-kefu"
          style={{
            fontSize: '24px'
          }}
        />
      </CenterButton>
      <Font>客服</Font>
    </NormalNavBar>
  )
}
const Nav = withServer(NormalNav)
const OnLine = () => {
  const dispatch = useDispatch()
  const user = useSelector(state => state.user)
  const site = useSelector(state => state.site)
  const { serviceOnline } = site
  const [newmsg, setNewmsg] = useState('')
  const listener = e => {
    switch (e.data.type) {
      case 'back':
        dispatch(setServiceOnline({ visible: false }))
        setNewmsg('')
        break
      case 'unread':
        setNewmsg(e.data)
        break
      default:
        // setNewmsg(e.data)
        break
    }
  }

  useEffect(() => {
    dispatch(fetchService()).catch(console.warn)
  }, [dispatch])
  useEffect(() => {
    window.addEventListener('message', listener)
    return () => {
      window.removeEventListener('message', listener)
    }
  })
  return (
    <div style={{ width: '100%', maxWidth: '20%' }}>
      <Nav newmsg={newmsg} />
      <L visible={serviceOnline.visible}>
        <ChatWindowView>
          {serviceOnline.load && (
            <ChatWindow
              src={serviceParams(site[serviceOnline.link], user)}
              frameBorder="0"
              scrolling="no"
            />
          )}
        </ChatWindowView>
      </L>
    </div>
  )
}

export default OnLine
