import React, { useRef } from 'react'
import { Toast } from 'antd-mobile'
import styled from 'styled-components'
import NativeShare from 'nativeshare'
import { CenterFlex, StartFlex, Text, Img } from 'components/El'
import { useTranslation } from 'react-i18next'
import { QRCodeSVG } from 'qrcode.react'
import { useSelector } from 'react-redux'
import { copyTextToClipboard, getDomainFromUrl } from 'utils'
import CONFIG from 'config'

const VW = window.screen.width / 375 > 1.5 ? 1.5 : window.screen.width / 375

const BG_IMG = CONFIG?.poster_bg
const LOGO = CONFIG?.m_logo

const Mask = styled.div`
  width: 100%;
  height: 100%;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 10;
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
const Ellipsis = styled(Text)`
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
`
const FlexImage = styled(CenterFlex)`
    width: 200px;
    height: 57px;
    background-image: url("${require('assets/envelope/poster_button.png')}");
    background-position: center;
    background-repeat: no-repeat;
    background-size: 100%;
`

const QRCode = ({ promoteUrl, shareType, data, confData, onClose }) => {
  const { t } = useTranslation()
  const ref = useRef()
  const nativeShare = new NativeShare()

  const toShare = async () => {
    if (shareType === 1) {
      // window.location.href = promoteUrl
      copyTextToClipboard(
        `@${confData.red_packet_bot_name} ${data.red_packet_no}`
      )
      window._open(promoteUrl, '_blank')
    } else {
      try {
        const shareData = {
          title: '哈希游戏',
          desc: '哈希游戏平台',
          // 如果是微信该link的域名必须要在微信后台配置的安全域名之内的。
          link: promoteUrl,
          icon: null,
          // 不要过于依赖以下两个回调，很多浏览器是不支持的
          success: () => {
            Toast.success(t('分享成功'), 5, () => {
              onClose && onClose()
            })
          },
          fail: () => {
            copyTextToClipboard(promoteUrl)
            Toast.success(t('链接复制成功请手动去分享'), 5)
          }
        }
        await nativeShare.setShareData(shareData)

        await nativeShare.call()
      } catch (err) {
        // 如果不支持，你可以在这里做降级处理
        copyTextToClipboard(promoteUrl)
        Toast.success(t('链接复制成功请手动去分享'), 5)
      }
    }
  }
  return (
    <>
      <StartFlex
        width="100%"
        height="auto"
        flexDirection="column"
        borderRadius="10px"
        padding="0 0 20px"
        onClick={event => event.stopPropagation()}
      >
        <div
          ref={ref}
          style={{
            position: 'relative',
            width: '100%',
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
              height: 505 * VW
            }}
          />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <CenterFlex
              flexDirection="column"
              width="70%"
              height="54px"
              borderRadius="8px"
              bg="#fff"
              padding="0 10px"
              margin={`${78 * VW}px auto 0 auto`}
            >
              {shareType === 1 ? (
                <CenterFlex height="18px">
                  <Text color="#575e71" fontSize="14px">
                    您可以分享到
                  </Text>
                  <Img
                    src={require('assets/agent/Telegram.png')}
                    width="14px"
                    height="14px"
                    style={{
                      borderRadius: 7
                    }}
                  />
                  <Text color="#575e71" fontSize="14px">
                    Telegram
                  </Text>
                </CenterFlex>
              ) : (
                <Text color="#575e71" fontSize="14px">
                  网页版分享给您的好友
                </Text>
              )}

              <CenterFlex
                width="100%"
                height="auto"
                mt="6px"
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  copyTextToClipboard(promoteUrl)
                  Toast.success(t('复制成功'), 5)
                }}
              >
                <Ellipsis color="active" fontSize="12px" mr="4px">
                  {promoteUrl}
                </Ellipsis>
                <Img
                  src={require('assets/icons/copy.png')}
                  width="12px"
                  height="auto"
                />
              </CenterFlex>
            </CenterFlex>
            <CenterFlex
              height="auto"
              width={`${200 * VW}px`}
              bg="white"
              margin={`12px auto 0`}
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
                size={180 * VW}
              />
            </CenterFlex>
            <CenterFlex
              mt={`150px`}
              onClick={() => toShare()}
              style={{ cursor: 'pointer' }}
            >
              <FlexImage>
                {shareType === 1 && (
                  <Img
                    src={require('assets/agent/Telegram.png')}
                    width="20px"
                    height="20px"
                    mt="-10px"
                    style={{
                      borderRadius: 10
                    }}
                  />
                )}

                <Text color="white" fontSize="20px" mt="-10px">
                  {t('去分享')}
                </Text>
              </FlexImage>
            </CenterFlex>
          </div>
        </div>
      </StartFlex>
    </>
  )
}

/**
 * 设置分享URL
 * @param {string} type 1 TG 2 H5
 * @param {object} data 红包信息
 */
const setUrl = (type, data) => {
  let url = ''
  if (type === 1) {
    // Telegram分享链接
    if (data.group) {
      url = data.group
    } else {
      url = `https://telegram.me/share/url?url=${encodeURIComponent(
        '快来领取Telegram红包！'
      )}`
    }
  } else {
    const expired_time = new Date(data.expired_time).getTime()
    if (!data.link) {
      url = `${window.location.origin}/receive?no=${data.red_packet_no}&expired_time=${expired_time}`
    } else {
      const domain = getDomainFromUrl(data.link)
      if (domain) {
        url = `${domain}/receive?no=${data.red_packet_no}&expired_time=${expired_time}`
      } else {
        url = `${window.location.origin}/receive?no=${data.red_packet_no}&expired_time=${expired_time}`
      }
    }
  }
  return url
}

const Content = ({ visible, shareType, onClose }) => {
  // shareType: 1 TG 2 H5
  const { data, confData } = useSelector(state => state.envelope)
  const promoteUrl = setUrl(shareType, data)
  return (
    <Mask visible={visible} onClick={() => onClose()}>
      <CenterFlex maxWidth="460px">
        <QRCode
          promoteUrl={promoteUrl}
          shareType={shareType}
          data={data}
          confData={confData}
          onClose={onClose}
        />
      </CenterFlex>
    </Mask>
  )
}

export default ({ visible, shareType, onClose }) => {
  return <Content visible={visible} shareType={shareType} onClose={onClose} />
}
