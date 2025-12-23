import styled from 'styled-components'
import React from 'react'
import { Img, Text, Button, CenterFlex, ColumnFlex } from 'components/El'
import Icon from 'components/IconFont2'
import { useSelector } from 'react-redux'
import { navigate } from '@reach/router'
const IMAGES = {
  person2: require('../../assets/img/install/person2.png'),
  right: require('../../assets/img/install/right.jpg'),
  tutorial1: require('../../assets/img/install/tutorial1.png'),
  tutorial2: require('../../assets/img/install/tutorial2.png'),
  tutorial3: require('../../assets/img/install/tutorial3.png')
}
const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  overflow: visible;
  background-size: cover;
  background-repeat: no-repeat;
  padding: 22px 16px;
  display: flex;
  flex-direction: column;
  background-color: #f6f9fe;
`
export default () => {
  const { ios_download_url } = useSelector(state => state.hash)
  return (
    <Layout>
      <ColumnFlex
        alignItems="flex-start"
        bg="#ffffff"
        padding="30px 16px 16px"
        boxShadow="0 0 12px 0 #cfdff0"
        height="auto"
        width="auto"
        borderRadius="8px"
        style={{ gap: '10px', position: 'relative' }}
      >
        <CenterFlex
          height="auto"
          style={{
            position: 'absolute',
            top: '-15px',
            left: '50%',
            transform: 'translateX(-50%)'
          }}
          bg="#5180f6"
          borderRadius="8px"
          padding="10px"
          width="auto"
        >
          <Text color="#fff">苹果精简版安装教程</Text>
        </CenterFlex>
        <Text fontSize="14px" color="#575e71">
          1、推荐使用safari下载，并
          <Text color="#5180f6" fontSize="14px">
            【允许】
          </Text>
          安装描述文件
        </Text>
        <CenterFlex>
          <Img src={IMAGES.tutorial1} height="auto" />
        </CenterFlex>
        <Text mt="10px" fontSize="14px" color="#575e71">
          2、打开系统设置，进入
          <Text color="#5180f6" fontSize="14px">
            【通用】
          </Text>
          界面，点击{' '}
          <Text color="#5180f6" fontSize="14px">
            描述文件与设备管理】
          </Text>
          【选项
        </Text>
        <CenterFlex>
          <Img src={IMAGES.tutorial2} height="auto" />
        </CenterFlex>
        <Text mt="10px" fontSize="14px" color="#575e71">
          3、选文件按步骤安装，完成后查看桌面
        </Text>
        <CenterFlex>
          <Img src={IMAGES.tutorial3} height="auto" />
        </CenterFlex>
      </ColumnFlex>
      {/* Sticky 按钮 */}
      <Button
        mt="10px"
        bg="#5180f6"
        onClick={() => {
          window._open(ios_download_url, '_blank')
        }}
        style={{
          position: 'sticky',
          bottom: '80px',
          zIndex: 100
        }}
      >
        <Icon className="icon-ios" fontSize="14px" color="#fff" />
        <Text ml="5px" color="#fff" fontSize="14px">
          立即下载
        </Text>
      </Button>

      <ColumnFlex height="auto" padding="0 0 80px 0" margin="auto 0 0">
        {/* 返回按钮 */}
        <CenterFlex margin="10px 0 0" height="auto">
          <Button
            bg="transparent"
            border="1px solid #4080FF"
            width="100%"
            onClick={() => {
              navigate('/')
            }}
          >
            <Icon className="icon-back" fontSize="14px" color="#fff" />
            <Text ml="5px" color="#4080FF" fontSize="14px">
              返回
            </Text>
          </Button>
        </CenterFlex>
      </ColumnFlex>
    </Layout>
  )
}
