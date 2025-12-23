import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import {
  CenterFlex,
  BetweenFlex,
  StartFlex,
  Img,
  Text,
  Button
} from 'components/El'
import IconFont from 'components/IconFont2'
import { funDownload, isInAppWebView, isIosEquipment } from 'utils'
import { navigate } from '@reach/router'
import { TENANT_ID } from 'constants.js'
import useScroll from 'hooks/useScroll'

const isIos = isIosEquipment()


const DownloadBar = () => {
  const [visible, setVisible] = useState(
    !['yes'].includes(window.sessionStorage.getItem('DownloadBarVisible'))
  )
  const { scrollY } = useScroll()
  useEffect(() => {
    if (scrollY >= 100 && visible) {
      setVisible(false)
    }
    if (
      scrollY < 80 &&
      !visible &&
      !['yes'].includes(window.sessionStorage.getItem('DownloadBarVisible'))
    ) {
      setVisible(true)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scrollY])
  const { android_download_url } = useSelector(state => state.hash)
  if (isInAppWebView()) {
    return null // 屏蔽 App 内嵌和 Web Clip
  }
  return visible ? (
    <BetweenFlex bg="#fff" height="auto" style={{ position: 'relative' }}>
      <Img
        src={require('assets/home/mobile/syxzbj.jpg')}
        height="40px"
        width="100%"
      />
      <BetweenFlex
        style={{ position: 'absolute', top: '0', left: '0' }}
        padding="0 10px"
      >
        <StartFlex width="auto">
          <IconFont
            className={'icon-close'}
            color="#666"
            style={{ fontSize: '14px' }}
            onClick={() => {
              window.sessionStorage.setItem('DownloadBarVisible', 'yes')
              setVisible(false)
            }}
          />
          <Img
            src={require('assets/home/mobile/app_icon.png')}
            height="30px"
            width="30px"
            margin="0 8px"
          />
          <CenterFlex
            width="auto"
            flexDirection="column"
            alignItems="flex-start"
          >
            <Text fontSize="14px" fontWeight="600" color="active">
              下载APP
            </Text>
            <Text fontSize="10px" color="#575e71">
              享更便捷的投注享受
            </Text>
          </CenterFlex>
        </StartFlex>
        <Button
          width="88px"
          height="30px"
          color="#fff"
          fontSize="14px"
          fontWeight="600"
          style={{
            background: 'linear-gradient(to bottom, #7dbdfa, #458cf5)',
            lineHeight: '30px'
          }}
          onClick={() => {
            isIos
              ? navigate('/install')
              : funDownload(android_download_url, TENANT_ID)
          }}
        >
          立即下载
        </Button>
      </BetweenFlex>
    </BetweenFlex>
  ) : null
}

export default DownloadBar
