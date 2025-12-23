/*
 * 通告栏组件
 *
 */

import styled from 'styled-components'
import React, { useEffect, useState } from 'react'
import { fetchNotices } from 'slices/notice'
import NoticeModel from '../model/NoticeModel'
import withData from 'hoc/withData'
import Icon from '../IconFont'

const Layout = styled.div`
  width: 100%;
  height: 26px;
  margin-top: -26px;
  color: #555;
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  align-items: center;
  position: relative;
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

const Notice = ({ data = [] }) => {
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
      <Icon
        className="icon-gonggao"
        style={{
          fontSize: '16px',
          color: '#4080ff'
        }}
      />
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
    </Layout>
  )
}

export default withData({ action: fetchNotices, Loading: null })(Notice)
