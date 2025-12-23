/**
 * 下载显示
 */

import React, { useState } from 'react'
import styled from 'styled-components'
import { MessageModelBottom } from './MessageModel'
import CenterFlex, { StartFlex, BetweenFlex } from '../Flex'
import FillImg from '../Img'
import Text, { CommonSpan } from '../Text'
import { Carousel } from 'antd-mobile'
import { funDownload } from 'utils'
import Button from '../Button'

const Img = {
  left: require(`../../assets/img/down/left.svg`),
  right: require(`../../assets/img/down/right.svg`)
}
const Layout = styled.div`
  width: 90%;
  position: fixed;
  z-index: 4;
`
const Show = styled.div`
  width: 100%;
`
const PicBox = styled(StartFlex)`
  width: 100%;
  height: 210px;
  margin-top: 10px;
`
const TextBox = styled.div`
  width: 100%;
  height: auto;
  margin-top: 10px;
`
const Center = styled.div`
  width: 80%;
  margin: 0 auto;
`
const Left = styled(CenterFlex)`
  width: 10%;
  height: 100%;
  background: url(${Img.left}) center center no-repeat;
`
const Item = styled(CenterFlex)``
const Right = styled(CenterFlex)`
  width: 10%;
  height: 100%;
  background: url(${Img.right}) center center no-repeat;
`
const ButtonBox = styled(BetweenFlex)`
  width: 80%;
  height: 30px;
  margin: 0 auto;
  margin-top: 10px;
`
const Install = styled(Button).attrs({ variant: 'primary' })`
  width: 120px;
  height: 30px;
`
const Backup = styled(Button).attrs({ variant: 'primary' })`
  width: 120px;
  height: 30px;
`
const Exchange = styled(CenterFlex)`
  width: 100%;
  height: 20px;
  margin: 20px 0;
`
const Contents = ({ List, model, appDownloadUrl }) => {
  const [page, setPage] = useState(0)
  const data = [
    '1、点击下方立即安装按钮，根据提示安装app',
    '2、桌面图标下载完成后，请打开手机设置-通用-设备管理，选择对应 企业签名，点击信任，回到桌面即可运行app开始游戏',
    '3、若默认下载链接无法下载，或下载完成无法运行时，请尝试备用下载，并根据页面右下角教程进行操作即可'
  ]
  const [show, setShow] = useState(true)
  const [text, setText] = useState('切换文字教程')
  return (
    <Show>
      {show ? (
        <PicBox>
          <Left
            onClick={() => {
              if (page === 0) {
                setPage(List.length - 1)
              } else {
                setPage(page - 1)
              }
            }}
          />
          <Center>
            {model && (
              <Carousel
                selectedIndex={page}
                autoplay={false}
                infinite
                dots={false}
              >
                {List.map((item, index) => (
                  <Item key={index}>
                    <FillImg
                      src={item}
                      style={{ height: '210px', width: '200px' }}
                    />
                  </Item>
                ))}
              </Carousel>
            )}
          </Center>
          <Right
            onClick={() => {
              if (page === List.length - 1) {
                setPage(0)
              } else {
                setPage(page + 1)
              }
            }}
          />
        </PicBox>
      ) : (
        <TextBox>
          {data.map((item, index) => (
            <Text key={index} style={{ paddingLeft: '10px' }}>
              <CommonSpan color="#d7d7d7" fontSize="12px">
                {item}
              </CommonSpan>
            </Text>
          ))}
        </TextBox>
      )}
      <ButtonBox>
        <Install
          onClick={() => {
            funDownload(appDownloadUrl)
          }}
        >
          立即安装
        </Install>
        <Backup
          onClick={() => {
            funDownload(appDownloadUrl)
          }}
        >
          备用下载
        </Backup>
      </ButtonBox>
      <Exchange
        onClick={() => {
          setShow(!show)
          show ? setText('切换图文教程') : setText('切换文字教程')
        }}
      >
        <CommonSpan color="#BE9E58">{text}</CommonSpan>
      </Exchange>
    </Show>
  )
}

const DownLoadModel = ({
  model,
  List,
  changeModel,
  current,
  appDownloadUrl
}) => {
  return (
    <Layout>
      <MessageModelBottom
        mask={model}
        model={model}
        appDownloadUrl={appDownloadUrl}
        title="安装指南"
        buttonShow={false}
        Contents={Contents}
        hideMaskClick={() => changeModel(false)}
        hideClick={() => changeModel(false)}
        style={{
          width: '100%',
          height: 'auto',
          background: '#fff'
        }}
        List={List}
        current={current}
      />
    </Layout>
  )
}

export default DownLoadModel
