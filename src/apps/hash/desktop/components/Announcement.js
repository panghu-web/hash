import React, { useEffect, useRef, useState } from 'react'
import styled from 'styled-components'
import { useDispatch } from 'react-redux'
import { fetchNoticesLive } from '../../../../slices/message'
import { MEDIA_URL } from '../../../../constants'
import Slider from 'react-slick'
import { useTranslation } from 'react-i18next'
import { Checkbox } from 'antd-mobile'
import CenterFlex from './Flex'
import Text from './Text'
import { formatDateTime } from '../../../../utils'
import Icon from './IconFont'

// const CenterText = styled.div`
//   display: flex;
//   justify-content: center;
//   align-items: center;
//   width: 100%;
// `

/**
 * 弹窗背景遮罩层
 */
const DialogBox = styled.div`
  position: fixed;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  background: rgba(0, 0, 0, 0.7);
  display: ${p => (p.visible ? 'flex' : 'none')};
  justify-content: center;
  align-items: center;
  z-index: 9999;
`

/**
 * 弹窗中间显示内容的区域
 */
const ContentBox = styled.div`
  width: 572px;
  height: 496px;
  background: #fff;
  border-radius: 8px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 12px;
`

/**
 * 左侧内容一项
 */
const LeftItem = styled.div`
  width: 230px;
  height: 64px;
  font-weight: bold;
  text-align: center;
  border-bottom: 1px dashed #e7ebf9;
  display: flex;
  flex-direction: column;
  gap: 5px;
  justify-content: center;
  align-items: center;
`

/**
 * 左侧标题列表
 */
const LeftPanel = ({ liveData, currentIndex, setIndex }) => {
  return (
    <div style={{ background: '#f6f9fe', height: '404px', overflow: 'hidden' }}>
      {liveData &&
        liveData.map((item, index) => (
          <LeftItem
            key={index}
            active={index === currentIndex}
            onClick={() => setIndex(index)}
          >
            <Text
              style={{ marginBottom: '0' }}
              fontSize={'14px'}
              color={index === currentIndex ? `#5180f6` : `#575e71`}
            >
              {' '}
              {item.title}
            </Text>
            <Text
              style={{ marginBottom: '0' }}
              fontSize={'12px'}
              color={index === currentIndex ? `#5180f6` : `#aab7cf`}
            >
              {' '}
              {formatDateTime(item.begin)}
            </Text>
          </LeftItem>
        ))}
    </div>
  )
}

/**
 * 右侧显示的图片
 */
const RightImage = ({ content }) => {
  return (
    <img
      style={{ width: '710px', height: '415px' }}
      src={`${MEDIA_URL}${content.cover}`}
      alt={''}
      onClick={() => {
        content.link && window.open(content.link)
      }}
    />
  )
}

/**
 * 右侧轮播图片面板
 */
const RightPanel = ({ liveData, currentIndex, setIndex }) => {
  const settings = {
    dots: false,
    arrows: false,
    vertical: true,
    speed: 500,
    autoplay: false,
    autoplaySpeed: 3000,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1
  }
  const sliderRef = useRef(null)

  useEffect(() => {
    if (sliderRef.current) {
      sliderRef.current.slickGoTo(currentIndex)
    }
  }, [currentIndex, sliderRef])

  return (
    <div style={{ width: '710px', height: '415px' }}>
      <Slider
        afterChange={current => setIndex(current)}
        ref={sliderRef}
        {...settings}
      >
        {liveData &&
          liveData.map((item, index) => (
            <RightImage content={item} key={index} />
          ))}
      </Slider>
    </div>
  )
}
const Time = styled(CenterFlex)`
  height: 36px;
  color: white;
  .ant-checkbox + span {
    padding-left: 0;
  }
  .am-checkbox {
    width: 17px !important;
    height: 17px !important;
  }
  .am-checkbox-inner {
    top: -4px !important;
    border: 1px solid #fff !important;
  }
`
const Flex = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
`
const Hour = () => {
  const [status, setStatus] = useState(false)
  const { t } = useTranslation()
  return (
    <Time>
      <Checkbox
        onChange={() => {
          setStatus(!status)
          if (!status) {
            window.localStorage.setItem('OpenScreenTime', Date.now())
          } else {
            window.localStorage.setItem('OpenScreenTime', null)
          }
        }}
      >
        <span style={{ color: 'white', marginLeft: '5px' }}>
          {t('24小时内不在弹出')}
        </span>
      </Checkbox>
    </Time>
  )
}

const Announcement = () => {
  const dispatch = useDispatch()
  // 弹窗是否可见，弹窗中的数据
  const [visible, setVisible] = useState(true)
  // 是否二十四小时不显示
  const [isShow, setIsShow] = useState(() => {
    const saved = JSON.parse(
      localStorage.getItem('AnnouncementPlatform') || '{}'
    )
    const savedTime = saved.time ? new Date(saved.time).getTime() : 0
    const now = Date.now()
    return savedTime && now - savedTime < 24 * 60 * 60 * 1000 // 24小时以内
  })
  const liveData = [
    {
      begin: '2024-11-13T16:00:00Z',
      channel: '',
      content: '',
      cover: '',
      end: '2025-10-31T16:00:00Z',
      id: 21,
      level: '',
      link: '',
      live: true,
      mtdata: {},
      object: 'notice',
      platform: '',
      scope: '',
      sort: 0,
      title: 'ceshi',
      type: 'open',
      visual_domains: ''
    },
    {
      begin: '2024-08-31T16:00:00Z',
      channel: '',
      content: '',
      cover: 'uploads/20d2e1a24e3f47e3b0abcc93b61a746c.jpg',
      end: '2025-09-29T16:00:00Z',
      id: 17,
      level: '',
      link: '',
      live: true,
      mtdata: {},
      object: 'notice',
      platform: '',
      scope: 'PC',
      sort: 0,
      title: '★★Jpai笔笔加赠2.0%★★',
      type: 'open',
      visual_domains: ''
    },
    {
      begin: '2024-11-13T16:00:00Z',
      channel: '',
      content: '',
      cover: '',
      end: '2025-10-31T16:00:00Z',
      id: 21,
      level: '',
      link: '',
      live: true,
      mtdata: {},
      object: 'notice',
      platform: '',
      scope: '',
      sort: 0,
      title: 'ceshi',
      type: 'open',
      visual_domains: ''
    },
    {
      begin: '2024-08-31T16:00:00Z',
      channel: '',
      content: '',
      cover: 'uploads/20d2e1a24e3f47e3b0abcc93b61a746c.jpg',
      end: '2025-09-29T16:00:00Z',
      id: 17,
      level: '',
      link: '',
      live: true,
      mtdata: {},
      object: 'notice',
      platform: '',
      scope: 'PC',
      sort: 0,
      title: '★★Jpai笔笔加赠2.0%★★',
      type: 'open',
      visual_domains: ''
    },
    {
      begin: '2024-11-13T16:00:00Z',
      channel: '',
      content: '',
      cover: '',
      end: '2025-10-31T16:00:00Z',
      id: 21,
      level: '',
      link: '',
      live: true,
      mtdata: {},
      object: 'notice',
      platform: '',
      scope: '',
      sort: 0,
      title: 'ceshi',
      type: 'open',
      visual_domains: ''
    },
    {
      begin: '2024-08-31T16:00:00Z',
      channel: '',
      content: '',
      cover: 'uploads/20d2e1a24e3f47e3b0abcc93b61a746c.jpg',
      end: '2025-09-29T16:00:00Z',
      id: 17,
      level: '',
      link: '',
      live: true,
      mtdata: {},
      object: 'notice',
      platform: '',
      scope: 'PC',
      sort: 0,
      title: '★★Jpai笔笔加赠2.0%★★',
      type: 'open',
      visual_domains: ''
    },
    {
      begin: '2024-11-13T16:00:00Z',
      channel: '',
      content: '',
      cover: '',
      end: '2025-10-31T16:00:00Z',
      id: 21,
      level: '',
      link: '',
      live: true,
      mtdata: {},
      object: 'notice',
      platform: '',
      scope: '',
      sort: 0,
      title: 'ceshi',
      type: 'open',
      visual_domains: ''
    }
  ]
  // const { liveData = [] } = useSelector(state => state.message)
  // 当前显示的是第几条，当前这一条
  const [index, setIndex] = useState(0)

  // 后台接口加载数据
  useEffect(() => {
    dispatch(fetchNoticesLive('PC')).catch(console.warn)
  }, [dispatch])

  // 数据加载完毕后触发弹窗显示，显示第一条
  useEffect(() => {
    if (liveData.length > 0 && !isShow) {
      setVisible(true)
      setIndex(0)
    }
  }, [isShow, liveData.length])

  // 更新 24 小时不显示状态到 localStorage
  // const handleCheckboxChange = () => {
  //     setIsShow(prev => {
  //         const updated = !prev
  //         if (updated) {
  //             localStorage.setItem(
  //                 'AnnouncementPlatform',
  //                 JSON.stringify({ time: new Date().toISOString() }) // 保存时间戳
  //             )
  //         } else {
  //             localStorage.removeItem('AnnouncementPlatform') // 清除数据
  //         }
  //         return updated
  //     })
  //     setVisible(false)
  // }

  return (
    <DialogBox visible={visible} setIsShow={setIsShow}>
      <ContentBox>
        {/* 头部标题和关闭按钮 */}
        <Flex
          style={{
            position: 'relative',
            textAlign: 'center',
            lineHeight: '52px'
          }}
        >
          <Text
            color={'#5180f6'}
            style={{ marginBottom: '0' }}
            fontSize={'32px'}
          >
            平台公告
          </Text>
          <Icon
            color={'#6476a0'}
            onClick={() => setVisible(false)}
            style={{
              fontSize: '24px',
              fontWeight: 'bold',
              position: 'absolute',
              right: '5px',
              top: '-5px'
            }}
            className={'icon-guanbi'}
          />
        </Flex>
        {/* 左侧标题列表和右侧显示区域 */}
        <div style={{ display: 'flex' }}>
          <LeftPanel
            liveData={liveData}
            currentIndex={index}
            setIndex={setIndex}
          />
          <RightPanel
            liveData={liveData}
            currentIndex={index}
            setIndex={setIndex}
          />
        </div>
        <Hour />
      </ContentBox>
    </DialogBox>
  )
}

export default Announcement
