import React, { useRef } from 'react'
import styled from 'styled-components'
import {
  BetweenFlex,
  StartFlex,
  Text,
  CenterFlex,
  ColumnFlex
} from 'components/El'
import { useTranslation } from 'react-i18next'
import Icon from 'components/IconFont'
import { copyTextToClipboard, downloadImage } from 'utils'
import { message } from 'antd'
import { QRCodeSVG } from 'qrcode.react'
import { toPng } from 'html-to-image'

const Card = styled(ColumnFlex)`
  border-radius: 16px;
  overflow: hidden;
  background: ${props => props.bgGradient};
  padding: 8px;
  gap: 5px;
`

const BetAddressCard = ({
  pageState,
  address,
  label,
  labelColor,
  bgGradient
}) => {
  const { t } = useTranslation()
  const { name } = pageState
  const hiddenRef = useRef() // 隐藏节点，用于生成图片

  const handleCopy = () => {
    copyTextToClipboard(address)
    message.success(t('复制成功'))
  }

  const handleSaveQR = () => {
    toPng(hiddenRef.current, {
      quality: 1,
      pixelRatio: 2,
      backgroundColor: '#fff'
    })
      .then(dataUrl => {
        const fileName = `【${t(name)}】${label}投注地址二维码.png`
        downloadImage(dataUrl, fileName)
        message.success('图片保存成功')
      })
      .catch(err => {
        console.error('保存二维码失败:', err)
        message.error('保存失败')
      })
  }

  // 🔹 把原本 Card 的内容提取成一个函数，方便复用
  const CardContent = () => (
    <>
      {/* 标题和复制地址 */}
      <BetweenFlex width="100%" height="auto" alignItems="center">
        <StartFlex
          width="auto"
          alignItems="center"
          height="auto"
          style={{ gap: '8px' }}
        >
          <BetweenFlex height="auto" width="auto" style={{ gap: '5px' }}>
            {label &&
              label.split('').map((char, index) => (
                <CenterFlex
                  width="24px"
                  height="24px"
                  style={{ borderRadius: '50%' }}
                  fontSize="14px"
                  bg="#fff"
                  color={labelColor}
                  fontWeight="500"
                  key={index}
                >
                  {char}
                </CenterFlex>
              ))}
          </BetweenFlex>
          <Text fontSize="18px" color="#fff" fontWeight="500">
            {t('投注地址')}
          </Text>
        </StartFlex>
        <StartFlex
          width="auto"
          style={{
            gap: '4px',
            cursor: 'pointer',
            flexShrink: 0
          }}
          onClick={handleCopy}
        >
          <Icon
            className="icon-copy"
            color="#fff"
            style={{ fontSize: '16px' }}
          />
          <Text color="#fff" fontSize="15px" fontWeight="500">
            {t('复制地址')}
          </Text>
        </StartFlex>
      </BetweenFlex>

      {/* 地址 */}
      <BetweenFlex
        height="auto"
        bg="rgba(255, 255, 255, 0.95)"
        borderRadius="12px"
        padding="6px 10px"
        alignItems="center"
      >
        <Text
          color="#333"
          fontSize="15px"
          style={{
            wordBreak: 'break-all',
            textAlign: 'center',
            width: '100%'
          }}
        >
          {address}
        </Text>
      </BetweenFlex>

      {/* 提示文字 */}
      <Text color="#fff" fontSize="15px" textAlign="center">
        {t('请使用')}{' '}
        <Text as="span" color="#ffeb3b" fontWeight="700">
          {t('去中心化钱包')}
        </Text>{' '}
        {t('扫码转账')}
      </Text>

      {/* 二维码 */}
      <CenterFlex
        width="auto"
        height="auto"
        bg="white"
        borderRadius="12px"
        padding="10px"
      >
        <QRCodeSVG value={address} size={220} />
      </CenterFlex>
    </>
  )

  return (
    <>
      {/* 页面显示的 Card */}
      <Card width="auto" height="auto" bgGradient={bgGradient}>
        <CardContent />
        <Text
          color="#fff"
          fontSize="15px"
          textAlign="center"
          style={{ cursor: 'pointer' }}
          onClick={handleSaveQR}
        >
          {t('保存二维码')}
        </Text>
      </Card>

      {/* 隐藏节点，用于生成图片 */}
      <CenterFlex
        ref={hiddenRef}
        height="auto"
        width="auto"
        style={
          {
            position: 'fixed',
            left: 0,
            top: 0,
            padding: '12px',
            background: '#fff',
            borderRadius: '16px',
            zIndex: -1,
          }
        }
      >
        <Card bgGradient={bgGradient}>
          <CardContent />
        </Card>
      </CenterFlex>
    </>
  )
}

export default BetAddressCard
