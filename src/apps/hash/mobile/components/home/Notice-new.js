/*
 * 通告栏组件
 *
 */

import styled from 'styled-components'
import React, { useEffect, useState } from 'react'
// import { Link } from '@reach/router'
import { LinkNavigate } from 'utils'
import Text from '../Text'
import { fetchNotices } from 'slices/notice'
import NoticeModel from '../model/NoticeModel'
import withData from 'hoc/withData'

const IMAGES = {
  notice: require('../../assets/img/home/notice.png')
}
const Layout = styled.div`
  width: 100%;
  height: 26px;
  background-color: rgba(0, 0, 0, 0.4);
  color: white;
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  align-items: center;
  position: relative;
  margin-top: -26px;
  .slider {
    width: 78% !important;
  }
  .slider-frame {
    height: 26px !important;
  }
`
const NoticeTextWrap = styled.div`
  width: 100%;
  overflow: hidden;
  position: relative;
  margin-right: 5px;
`
const NoticeText = styled.div`
  font-size: 12px;
  height: 26px;
  line-height: 26px;
  white-space: nowrap;
  position: relative;
  display: none;
  &.active {
    animation: marquee 8s linear;
    display: inline-block;
  }
  @keyframes marquee {
    0% {
      left: 100%;
      transform: translateX(0);
    }

    100% {
      left: 0;
      transform: translateX(-100%);
    }
  }
`
const MoreText = styled(Text)`
  font-size: 12px;
  display: inline-block;
  margin: 0 4px 0 0;
  line-height: 26px;
  white-space: nowrap;
`

const NoticeIcon = styled.div`
  flex-grow: 0;
  flex-shrink: 0;
  width: 50px;
  padding-left: 10px;
  padding-right: 10px;
  margin-right: auto;
  box-sizing: border-box;
  img {
    display: block;
    max-width: 100%;
    max-height: 100%;
  }
`
const NoticeIconC = () => {
  return (
    <NoticeIcon>
      <img src={IMAGES.notice} alt="" />
    </NoticeIcon>
  )
}

const NoticeLink = () => (
  <LinkNavigate to="/user/message">
    <MoreText active>更多&gt;</MoreText>
  </LinkNavigate>
)

const Notice = ({ data = [], onDownloadClick }) => {
  const [content, setContent] = useState({}) //model框中内容
  const [model, setmodel] = useState(false) //控制model框显示隐藏

  const [currentNot, setCurrentNot] = useState(0)
  useEffect(() => {
    let timer = setTimeout(() => {
      setCurrentNot(currentNot < data.length - 1 ? currentNot + 1 : 0)
    }, 8000)

    return () => timer
  })
  return (
    <Layout>
      {model && (
        <NoticeModel
          noticeContent={content}
          model={model}
          changeModel={v => setmodel(v)}
        />
      )}
      <NoticeIconC />
      {data.length > 0 && (
        <NoticeTextWrap>
          {data.map((i, index) => (
            <NoticeText
              key={i.id}
              className={currentNot === index ? 'active' : ''}
              onClick={() => {
                setmodel(true)
                setContent(i)
              }}
            >
              {i.title}
            </NoticeText>
          ))}
        </NoticeTextWrap>
      )}
      <NoticeLink />
    </Layout>
  )
}

export default withData({ action: fetchNotices, Loading: null })(Notice)
