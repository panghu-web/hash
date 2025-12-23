import React, { useState, useRef } from 'react'
import styled from 'styled-components'
import { CenterFlex, BetweenFlex, StartFlex, Img, Text } from 'components/El'
import { useTranslation } from 'react-i18next'
import MessageModel from 'components/MessageModel'
import { QRCodeSVG } from 'qrcode.react'
import { useSelector } from 'react-redux'
import { toPng } from 'html-to-image'
import { copyTextToClipboard, downloadImage } from 'utils'
import { Toast } from 'antd-mobile'
import CONFIG from 'config'
import Icon from 'components/IconFont'

const BG_IMG = CONFIG?.code_bg
const LOGO = CONFIG?.m_logo

const Mask = styled.div`
  width: 100%;
  height: 100%;
  max-width: 500px;
  position: fixed;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  z-index: 4;
  display: ${props => (props.visible ? 'flex' : 'none')};
  justify-content: center;
  align-items: center;
  box-sizing: border-box;
  background: rgba(0, 0, 0, 0.6);
  animation: show 0.3s ease-in-out;
  flex-direction: column;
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
        mb="10px"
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
              textAlign="center"
              margin="20px 10px 10px"
            >
              {promoteUrl}
            </CenterFlex>
          </div>
        </div>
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
    <CenterFlex flexDirection="column" height="auto">
      <CenterFlex color="#575e71" height="30px">
        {t('已生成您的推广连接并复制')}
      </CenterFlex>
      <CenterFlex
        width="auto"
        color="active"
        fontSize="12px"
        height="auto"
        textAlign="center"
      >
        <Text
          padding="0 10px"
          style={{
            wordWrap: 'break-word',
            wordBreak: 'break-all'
          }}
        >
          {promoteUrl}
        </Text>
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

const Content = ({ visible, handleClose, extra, ...props }) => {
  const { link } = extra
  return (
    <Mask visible={visible} onClick={handleClose}>
      <QRCode promoteUrl={link} />
      <Icon
        className="icon-guanbi"
        color="white"
        style={{ fontSize: '24px' }}
      />
    </Mask>
  )
}

export default ({ handleClose }) => {
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  return visible && type === 'SHARE' ? (
    <Content
      visible={visible && type === 'SHARE'}
      handleClose={handleClose}
      extra={extra}
    />
  ) : null
}
