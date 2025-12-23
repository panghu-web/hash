import React, { useCallback, useState, useRef } from 'react'
import styled from 'styled-components'
import { CenterFlex, BetweenFlex, StartFlex, Text, Img } from 'components/El'
import { useTranslation } from 'react-i18next'
import MessageModel from 'components/MessageModel'
import { QRCodeSVG } from 'qrcode.react'
import { useDispatch, useSelector } from 'react-redux'
import { toPng } from 'html-to-image'
import { copyTextToClipboard, downloadImage } from 'utils'
import { Toast } from 'antd-mobile'
import { navigate } from '@reach/router'
import CONFIG from 'config'
import { setVisible, setShowModal } from 'slices/ui'

const BG_IMG = CONFIG?.code_bg
const LOGO = CONFIG?.m_logo

const Mask = styled.div`
  width: 100%;
  height: 100%;
  max-width: 500px;
  position: fixed;
  top: 0;
  z-index: 4;
  display: ${props => (props.visible ? 'flex' : 'none')};
  justify-content: center;
  align-items: center;
  box-sizing: border-box;
  background: rgba(0, 0, 0, 0.6);
  animation: show 0.3s ease-in-out;
  @keyframes show {
    from {
      background: rgba(0, 0, 0, 0);
    }
    to {
      background: rgba(0, 0, 0, 0.6);
    }
  }
`

const QRCode = ({ promoteUrl }) => {
  const { t } = useTranslation()
  const ref = useRef()
  const [visible, setVisible] = useState(false)
  return (
    <>
      <StartFlex
        width="85%"
        mb="100px"
        height="auto"
        flexDirection="column"
        borderRadius="10px"
        bg="white"
        padding="0 0 20px"
        onClick={event => event.stopPropagation()}
      >
        <div
          ref={ref}
          style={{
            position: 'relative',
            background: '#fff',
            width: '100%',
            overflow: 'hidden',
            borderRadius: '10px',
            boxSizing: 'border-box',
            paddingBottom: '10px'
          }}
        >
          <Img
            src={BG_IMG}
            crossOrigin="anonymous"
            style={{
              position: 'absolute',
              top: '0',
              zIndex: 0,
              width: '100%',
              height: 'auto'
            }}
          />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <CenterFlex
              height="auto"
              width="200px"
              bg="white"
              margin="48% auto 0"
              borderRadius="8px"
              padding="10px"
            >
              <QRCodeSVG
                imageSettings={{
                  src: LOGO,
                  x: undefined,
                  y: undefined,
                  height: 30,
                  width: 30,
                  excavate: true
                }}
                value={promoteUrl}
                size={180}
              />
            </CenterFlex>

            <CenterFlex
              height="28px"
              borderRadius="14px"
              bg="#e1f1ff"
              color="active"
              fontSize="12px"
              width="auto"
              margin="20px 10px 10px"
            >
              {promoteUrl}
            </CenterFlex>
          </div>
        </div>
        <CenterFlex height="auto" color="#575e71" fontSize="12px">
          {t('用户通过推广链接完成下注，即可获得返佣奖励')}
        </CenterFlex>
        <BetweenFlex height="40px" mt="10px" padding="0 10px">
          <CenterFlex
            width="48%"
            bg="#e1f1ff"
            color="active"
            borderRadius="8px"
            onClick={() => {
              toPng(ref.current, { quality: 1, pixelRatio: 1 })
                .then(dataUrl => {
                  downloadImage(dataUrl, '哈希推广代理邀请链接二维码.png')
                  Toast.success('图片保存成功', 1.5)
                })
                .catch(console.warn)
            }}
          >
            {t('保存图片')}
          </CenterFlex>
          <CenterFlex
            width="48%"
            bg="active"
            color="white"
            borderRadius="8px"
            onClick={() => {
              copyTextToClipboard(promoteUrl)
              setVisible(true)
            }}
          >
            {t('复制链接')}
          </CenterFlex>
        </BetweenFlex>
      </StartFlex>
      <MessageModel
        mask={visible}
        title="温馨提示"
        Contents={CopyContent}
        promoteUrl={promoteUrl}
        hideMaskClick={() => setVisible(false)}
        hideClick={() => setVisible(false)}
        buttonShow={false}
        style={{ width: '85%', height: 'auto' }}
      />
    </>
  )
}

const CopyContent = ({ hideClick, promoteUrl }) => {
  const { t } = useTranslation()
  return (
    <CenterFlex flexDirection="column" height="140px">
      <CenterFlex color="#575e71" height="30px">
        {t('已生成您的推广连接并复制')}
      </CenterFlex>
      <CenterFlex color="active" fontSize="12px" height="20px">
        {promoteUrl}
      </CenterFlex>
      <CenterFlex
        mt="10px"
        bg="active"
        color="white"
        height="40px"
        width="90%"
        borderRadius="8px"
        onClick={hideClick}
      >
        {t('我知道了')}
      </CenterFlex>
    </CenterFlex>
  )
}

const Content = ({ visible, handleClose, ...props }) => {
  const { agent_code } = useSelector(state => state.user)
  const promoteUrl = `${window.location.origin}/register?pid=${agent_code}`
  return (
    <Mask visible={visible} onClick={handleClose}>
      <QRCode promoteUrl={promoteUrl} />
      <StartFlex
        flexDirection="column"
        height="110px"
        onClick={event => event.stopPropagation()}
        bg="white"
        borderRadius="10px 10px 0 0"
        style={{
          position: 'absolute',
          bottom: 0
        }}
      >
        <BetweenFlex
          height="40px"
          borderRadius="10px 10px 0 0"
          padding="0 15px"
          bg="#f6f9fe"
        >
          <CenterFlex width="12px"></CenterFlex>
          <Text fontSize="14px" fontWeight="600" color="#575e71">
            分享到
          </Text>
          <Img
            src={require('assets/agent/close.png')}
            width="12px"
            height="12px"
            onClick={handleClose}
          />
        </BetweenFlex>
        <BetweenFlex height="70px">
          {[
            {
              label: 'Line',
              img: require('assets/agent/Line.png'),
              url: 'line://'
            },
            {
              label: 'Telegram',
              img: require('assets/agent/Telegram.png'),
              url: `https://telegram.me/share/url?url=${encodeURIComponent(
                promoteUrl
              )}`
            },
            {
              label: 'instagram',
              img: require('assets/agent/instagram.png'),
              url: 'instagram://'
            },
            {
              label: '微信',
              img: require('assets/agent/wx.png'),
              url: 'weixin://'
            },
            {
              label: 'Whatsapp',
              img: require('assets/agent/Whatsapp.png'),
              url: `whatsapp://send?text=${encodeURIComponent(promoteUrl)}`
            }
          ].map((s, i) => {
            return (
              <CenterFlex
                width={`20%`}
                flexDirection="column"
                key={i}
                onClick={() => {
                  window.location.href = s.url
                }}
              >
                <Img src={s.img} width="30px" height="30px" />
                <Text color="#575e71" fontSize="12px" mt="6px">
                  {s.label}
                </Text>
              </CenterFlex>
            )
          })}
        </BetweenFlex>
      </StartFlex>
    </Mask>
  )
}

export default () => {
  const { visible, type } = useSelector(state => state.ui)
  const { t } = useTranslation()
  const { isAuthenticated } = useSelector(state => state.user)
  const dispatch = useDispatch()
  const handleClose = useCallback(() => {
    dispatch(setVisible(false))
  }, [dispatch])
  const handleOpen = useCallback(() => {
    isAuthenticated
      ? dispatch(
          setShowModal({
            type: 'SHARE'
          })
        )
      : startLogin()
  }, [isAuthenticated, dispatch])
  return (
    <>
      <CenterFlex
        width="94px"
        height="36px"
        borderRadius="8px"
        bg="#24b3a2"
        style={{
          position: 'fixed',
          zIndex: 1,
          bottom: '60px',
          right: '10px'
        }}
        onClick={handleOpen}
      >
        <Img
          src={require('assets/agent/share.png')}
          width="16px"
          height="auto"
        />
        <Text color="white" ml="5px" fontSize="14px">
          {t('分享好友')}
        </Text>
      </CenterFlex>
      <Content
        visible={visible && type === 'SHARE'}
        handleClose={handleClose}
      />
    </>
  )
}
