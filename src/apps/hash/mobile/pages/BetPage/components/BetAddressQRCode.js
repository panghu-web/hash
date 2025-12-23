import React, { useRef } from 'react'
import { Grid, CenterFlex, Text, Img, ColumnFlex } from 'components/El'
import { QRCodeSVG } from 'qrcode.react'
import { useTranslation } from 'react-i18next'
import { downloadImage } from 'utils'
import { navigate } from '@reach/router'
import { toPng } from 'html-to-image'
import { Toast } from 'antd-mobile'

export default function BetAddressQRCode({
  address,
  label,
  name,
  scopeUSDT,
  scopeTRX
}) {
  const { t } = useTranslation()
  const ref = useRef()
  const hiddenRef = useRef() // 用于生成带地址的图片

  return (
    <Grid
      style={{
        background: '#fff',
        width: '100%',
        padding: '0 12px',
        gap: '8px',
        justifyItems: 'center'
      }}
      ref={ref}
    >
      {/* 二维码 + 按钮两列 */}
      <Grid
        style={{
          width: '100%',
          gridTemplateColumns: '1fr 1fr',
          gap: '8px',
          justifyItems: 'center'
        }}
      >
        {/* 二维码 */}
        <CenterFlex bg="white" borderRadius="6px" style={{ padding: '8px' }}>
          <QRCodeSVG value={address} size={120} />
        </CenterFlex>

        {/* 按钮区域 */}
        <ColumnFlex
          style={{
            gap: '6px',
            width: '100%',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <CenterFlex
            height="auto"
            borderRadius="6px"
            bg="#e1f1ff"
            style={{ padding: '8px 0', cursor: 'pointer' }}
            onClick={() => navigate('/exchange')}
          >
            <Img
              src={require('assets/icons/ex.png')}
              width="12px"
              height="auto"
            />
            <Text color="active" fontSize="13px" ml="6px">
              {t('货币兑换')}
            </Text>
          </CenterFlex>

          <CenterFlex
            height="auto"
            borderRadius="6px"
            bg="active"
            style={{ padding: '8px 0', cursor: 'pointer' }}
            onClick={() => {
              toPng(hiddenRef.current, { quality: 1, pixelRatio: 1 })
                .then(dataUrl => {
                  const fileName = label
                    ? `【${t(name)}】${label}投注地址二维码.png`
                    : `【${t(name)}】投注地址二维码.png`
                  downloadImage(dataUrl, fileName)
                  Toast.success('图片保存成功', 1.5)
                })
                .catch(console.warn)
            }}
          >
            <Img
              src={require('assets/icons/save_white.png')}
              width="12px"
              height="auto"
            />
            <Text color="#fff" fontSize="13px" ml="6px">
              {t('保存二维码')}
            </Text>
          </CenterFlex>
        </ColumnFlex>
      </Grid>

      {/* 🔹 隐藏节点，用于生成带地址的图片 */}
      <ColumnFlex
        ref={hiddenRef}
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          width: '300px', // 固定宽度
          height: '240px',
          padding: '12px',
          background: '#fff', // 一定要有背景色
          borderRadius: '6px',
          zIndex: -1 // 不遮挡页面内容
        }}
      >
        {/* 顶部标题 */}
        <CenterFlex height="auto" style={{ padding: '6px 8px', width: '100%' }}>
          <Text color="#575e71" fontSize="13px" fontWeight="600">
            {label && `【${label}】`}【{t(name)}】{t('投注地址二维码')}
          </Text>
        </CenterFlex>
        <CenterFlex
          height="auto"
          color="#ff3636"
          fontSize="11px"
          style={{ paddingTop: '4px' }}
        >
          {t('请使用【去中心化钱包】投注')}
        </CenterFlex>
        <CenterFlex
          bg="white"
          height="auto"
          borderRadius="6px"
          style={{ padding: '8px', width: '100%' }}
        >
          <QRCodeSVG value={address} size={120} />
        </CenterFlex>
        <Text
          color="#333"
          fontSize="12px"
          style={{ marginTop: '8px', wordBreak: 'break-all' }}
        >
          {address}
        </Text>
      </ColumnFlex>
    </Grid>
  )
}
