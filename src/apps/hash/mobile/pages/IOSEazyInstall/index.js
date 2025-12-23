import styled from 'styled-components'
import React from 'react'
import {
  BetweenFlex,
  Img,
  Text,
  Button,
  CenterFlex,
  ColumnFlex
} from 'components/El'
import Icon from 'components/IconFont2'
import { useSelector } from 'react-redux'
import { navigate } from '@reach/router'
import CONFIG from 'config'
import { TENANT_ID } from 'constants.js'

const IMAGES = {
  v6: {
    icon: require('../../assets/img/install/icon.v6.png')
  },
  m8: {
    icon: require('../../assets/img/install/icon.v6.png')
  },
  person2: require('../../assets/img/install/person2.png'),
  right: require('../../assets/img/install/right.jpg')
}

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  overflow: hidden;
  background-size: cover;
  background-repeat: no-repeat;
  padding: 22px 16px;
  display: flex;
  flex-direction: column;
  background-color: #f6f9fe;
`
export default () => {
  const { vest_bag_download_url, vest_bag_name, vest_bag_icon } = useSelector(
    state => state.hash
  )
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
          <Text color="#fff">苹果官方版安装教程</Text>
        </CenterFlex>
        <Text fontSize="14px" color="#575e71">
          1、前往APP STORE下载
          <Text color="#5180f6" fontSize="14px">
            {vest_bag_name}
          </Text>
        </Text>
        <BetweenFlex>
          <ColumnFlex
            style={{
              gap: '5px'
            }}
          >
            <Img src={IMAGES[TENANT_ID]?.icon} height="auto" width="48px" />
            <Text>{CONFIG.site_name}娱乐</Text>
          </ColumnFlex>
          <Img src={IMAGES.right} height="auto" width="24px" />
          <ColumnFlex
            style={{
              gap: '5px'
            }}
          >
            <Img src={vest_bag_icon} height="auto" width="48px" />
            <Text>{vest_bag_name}</Text>
          </ColumnFlex>
        </BetweenFlex>
        <Text mt="10px" fontSize="14px" color="#575e71">
          2、开启后如果非本平台，清依照下方步骤操作
        </Text>
        <ColumnFlex
          alignItems="flex-start"
          bg="#f6f9fe"
          padding="10px 23px"
          height="auto"
          borderRadius="8px"
          style={{ gap: '10px' }}
        >
          <Text color="#575e71" fontSize="12px">
            检查手机通用&gt;设置
          </Text>
          <Text color="#5180f6" fontSize="12px">
            将地区调整为国内后重启APP
          </Text>
          <Text color="#575e71" fontSize="12px">
            若设置没有问题，打开仍不是
            <Text color="#5180f6" fontSize="12px">
              {vest_bag_name}
            </Text>
          </Text>
          <Text color="#5180f6" fontSize="12px">
            清尝试多次重启APP即可
          </Text>
        </ColumnFlex>
      </ColumnFlex>
      <ColumnFlex height="auto" padding="0 0 80px 0" margin="auto 0 0">
        {/* 按钮组 */}
        <BetweenFlex
          height="auto"
          margin="10px 0 0"
          style={{
            gap: '10px'
          }}
        >
          <Button
            bg="#5180f6"
            width="100%"
            onClick={() => {
              window._open(vest_bag_download_url, '_blank')
            }}
          >
            <Icon className="icon-ios" fontSize="14px" color="#fff" />

            <Text ml="5px" color="#fff" fontSize="14px">
              立即下载
            </Text>
          </Button>
        </BetweenFlex>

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
