import React, { useEffect, useState, useRef } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import Draggable from 'react-draggable'
import { Img, StartFlex, CenterFlex, Text, BetweenFlex } from 'components/El'
import MessageModel from 'components/MessageModel'
import { closeIframeLaunchGame } from 'slices/global'
import { fetchTransferIn } from 'slices/games'
import { ListLoading } from './Loading'

const Mask = styled.div`
  min-height: 100%;
  height: 100%;
  width: 100%;
  position: fixed;
  box-sizing: border-box;
  top: 0;
  z-index: 999999;
  background-color: rgba(0, 0, 0, 0.7);
`

const Layout = styled.div`
  min-height: 100%;
  height: 100%;
  width: 100%;
  /* max-width: 500px; */
  position: relative;
  box-sizing: border-box;
  margin: 0 auto;
`
const IframeWindow = styled.iframe`
  border: 0;
  min-width: 100%;
  min-height: 100%;
  height: auto;
`

const BackLayout = styled.div`
  position: absolute;
  top: 40px;
  left: 20px;
  width: auto;
  height: auto;
  z-index: 2;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: move;
`
const DefaultBack = styled(Img)`
  z-index: 20;
  width: 40px;
  height: 40px;
    user-select: none;
  -webkit-user-drag: none; /* 禁止拖拽图片（Safari/Chrome 特有） */
`

const IsExit = ({ hideClick }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  return (
    <StartFlex flexDirection="column" bg="#fff" padding="20px">
      <CenterFlex>
        <Text color="#575e71" fontSize="14px">
          {t('是否退出游戏')}？
        </Text>
      </CenterFlex>
      <BetweenFlex height="40px" mt="20px">
        <CenterFlex
          color="active"
          fontSize="14px"
          bg="#e1f1ff"
          borderRadius="8px"
          width="48%"
          onClick={hideClick}
        >
          {t('取消')}
        </CenterFlex>
        <CenterFlex
          color="white"
          fontSize="14px"
          bg="active"
          borderRadius="8px"
          width="48%"
          onClick={() => {
            dispatch(closeIframeLaunchGame())
            dispatch(fetchTransferIn()).catch(console.warn)
          }}
        >
          {t('确定')}
        </CenterFlex>
      </BetweenFlex>
    </StartFlex>
  )
}

const IframeLaunchGame = ({ iframeLaunchGame }) => {
  const { url, visible } = iframeLaunchGame
  const { t } = useTranslation()
  const [loading, setLoading] = useState(true)
  const [tipVisible, setTipVisible] = useState(false)
  const dragStartTimeRef = useRef(0)
  const dragStartPosRef = useRef({ x: 0, y: 0 })

  // 记录拖拽开始时间和位置
  const handleStart = (e, data) => {
    dragStartTimeRef.current = Date.now()
    dragStartPosRef.current = { x: data.x, y: data.y }
  }

  // 拖拽结束时判断是否为点击
  const handleStop = (e, data) => {
    const duration = Date.now() - dragStartTimeRef.current
    const moveDistance = Math.sqrt(
      Math.pow(data.x - dragStartPosRef.current.x, 2) +
      Math.pow(data.y - dragStartPosRef.current.y, 2)
    )
    if (duration < 200 && moveDistance < 8) {
      setTipVisible(true)
    }
  }

  return (
    <Mask visible={visible}>
      <Layout>
        <Draggable
          onStart={handleStart}
          onStop={handleStop}
          bounds="parent"
        >
          <BackLayout style={{ padding: '14px', cursor: 'pointer' }}>
            <DefaultBack
              src={require('assets/icons/home.png')}
              draggable={false}
            />
          </BackLayout>
        </Draggable>
        <MessageModel
          mask={tipVisible}
          model={tipVisible}
          title={t('温馨提示')}
          buttonShow={false}
          Contents={IsExit}
          hideMaskClick={() => {
            setTipVisible(false)
          }}
          hideClick={() => {
            setTipVisible(false)
          }}
          style={{
            height: 'auto',
            width: '70%',
            background: 'none'
          }}
        />
        <IframeWindow
          src={url}
          frameBorder="0"
          allowFullScreen={true}
          onLoad={() => {
            setLoading(false)
          }}
        />
        {loading && <ListLoading text="加载中" color="#fff" />}
      </Layout>
    </Mask>
  )
}

export default () => {
  const { iframeLaunchGame = {} } = useSelector(state => state.global)
  const { visible, url } = iframeLaunchGame
  useEffect(() => {
    if (visible && url) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
    }
  }, [visible, url])
  return visible && url ? (
    <IframeLaunchGame iframeLaunchGame={iframeLaunchGame} />
  ) : null
}
