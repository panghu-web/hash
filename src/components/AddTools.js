import React, { useState } from 'react'
import {
  AroundFlex,
  CenterFlex,
  ColumnFlex,
  Img,
  StartFlex,
  Text
} from 'components/El'
import IconFont from 'components/IconFont2'
import MessageModel from 'components/MessageModel'
import { isIosEquipment, isWebClip } from 'utils'

const DesktopModelContent = () => (
  <StartFlex
    style={{
      color: 'active',
      position: 'relative',
      backgroundColor: '#fff',
      padding: '12px',
      borderRadius: '8px'
    }}
    flexDirection="column"
    height="auto"
  >
    <Text style={{ fontSize: '16px', fontWeight: '600', lineHeight: '24px' }}>
      点击“添加到主屏幕”按钮
    </Text>
    <Text style={{ fontSize: '12px', lineHeight: '24px' }}>
      保存轻量版到桌面
    </Text>
    <Img
      style={{ marginBottom: '6px' }}
      src={require('assets/home/desktop1.webp')}
      width={'100%'}
      height="auto"
    />
    <Img src={require('assets/home/desktop2.webp')} />
  </StartFlex>
)

const DesktopModel = ({ visible, handleToggle }) => {
  return visible ? (
    <MessageModel
      mask={visible}
      Contents={DesktopModelContent}
      hideMaskClick={() => handleToggle(false)}
      hideClick={() => handleToggle(false)}
      style={{ width: '90%', borderRadius: '8px' }}
      extra={{ showTitle: false }}
      buttonShow={false}
    />
  ) : null
}

//添加桌面工具栏
const AddTools = () => {
  // 只有ios 需要添加桌面工具栏显示
  console.log(
    isWebClip(),
    window.AndroidWebView,
    window.webkit?.messageHandlers?.TzSar?.postMessage
  )
  const isIos = isIosEquipment()
  const [visible, setVis] = useState(
    !(
      isWebClip() ||
      window.AndroidWebView ||
      window.webkit?.messageHandlers?.TzSar?.postMessage ||
      !isIos
    )
  )
  const [visible1, setVis1] = useState(false)
  return (
    <ColumnFlex style={{ height: 0, width: 0, position: 'absolute' }}>
      {visible && (
        <AroundFlex
          bg="#fff"
          boxShadow="0 0 8px 0 #cfdff0"
          style={{
            padding: '0 6px',
            borderRadius: '20px',
            height: '40px',
            width: '180px',
            left: 0,
            right: 0,
            margin: 'auto',
            position: 'fixed',
            bottom: '70px'
          }}
        >
          <CenterFlex width="auto" onClick={() => setVis1(true)}>
            <CenterFlex
              color="active"
              style={{
                width: 'auto',
                marginRight: '4px'
              }}
            >
              <IconFont className="icon-jia" fontSize="14px" />
            </CenterFlex>
            <Text color="active" fontWeight="600" fontSize="12px">
              添加到桌面
            </Text>
          </CenterFlex>
          <div
            style={{
              border: '1px solid #aaa',
              borderLeftWidth: 0,
              width: 0,
              height: '16px'
            }}
          ></div>
          <Text color="#aaa" fontSize="12px" onClick={() => setVis(false)}>
            关闭
          </Text>
        </AroundFlex>
      )}
      <DesktopModel visible={visible1} handleToggle={() => setVis1(false)} />
    </ColumnFlex>
  )
}
// 使用 React.memo 缓存 AddTools 组件
export const AddToolsMemoized = React.memo(() => {
  return <AddTools />
})
