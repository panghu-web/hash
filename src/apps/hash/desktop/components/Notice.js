import React, { useState } from 'react'
import styled from 'styled-components'
import Marquee from 'react-fast-marquee'
import { useTranslation } from 'react-i18next'
import Text from 'components/Text'
import Flex from 'components/Flex'
import MessageModel from './model/MessageModel'
import { useDispatch, useSelector } from 'react-redux'
import { setVisible, setShowModal } from 'slices/ui'
import CenterFlex from './Flex'
import { CommonSpan } from './Text'

const IMAGES = {
  notice: require('assets/notice.png')
}
const Layout = styled.div`
  display: flex;
  align-items: center;
  box-sizing: border-box;
  position: relative;
  height: 30px;
  line-height: 32px;
  padding: 0 5px;
  background: linear-gradient(rgb(86, 145, 200) 0%, rgb(71, 113, 219) 100%);
`
const NoticeIcon = styled(Flex)`
  justify-content: center;
  align-items: center;
  margin-right: 5px;
  img {
    width: 14px;
    height: auto;
  }
`
const MarqueeItem = styled(Text)`
  * {
    padding: 0 !important;
    margin: 0 !important;
  }
`
const LookBtn = styled.div`
  width: 50px;
  height: 24px;
  line-height: 24px;
  border-radius: 6px;
  text-align: center;
  font-size: 12px;
  background: #fff;
  color: rgb(97, 137, 198);
  margin-left: 5px;
`
const NoticeIconC = () => {
  return (
    <NoticeIcon>
      <img src={IMAGES.notice} alt="" />
    </NoticeIcon>
  )
}

const NoticeModel = ({ hideClick, item }) => {
  return (
    <CenterFlex flexDirection="column">
      <CenterFlex padding="10px 20px 20px">
        <CommonSpan fontSize="14px" color="#000" lineHeight="20px">
          一分彩尾数玩法开奖规则更改,
          <CommonSpan fontSize="14px" color="active" lineHeight="20px">
            2024年3月6日0点
          </CommonSpan>
          起，由原来每分钟
          <CommonSpan fontSize="14px" color="active" lineHeight="20px">
            0秒
          </CommonSpan>
          开奖改为每隔
          <CommonSpan fontSize="14px" color="active" lineHeight="20px">
            20个
          </CommonSpan>
          区块从Tron波场公网采集一次结果，预定开奖区块的区块哈希值（Block
          hash）作为开奖结果。
        </CommonSpan>
      </CenterFlex>
    </CenterFlex>
  )
}

const Notice = () => {
  const { t } = useTranslation()
  const data = [
    {
      content: t(
        `一分彩尾数玩法开奖规则更改,2024年3月6日0点起，由原来每分钟0秒开奖改为每隔20个区块从Tron波场公网采集一次结果，预定开奖区块的区块哈希值（Block hash）作为开奖结果。`
      )
    }
  ]

  const { visible, type } = useSelector(state => state.ui)
  const [item, setItem] = useState({})
  const dispatch = useDispatch()
  return data.length > 0 ? (
    <>
      <Layout>
        <NoticeIconC />
        <Marquee loop={0} speed={60} gradient={false} delay={2}>
          {data.map((item, index) => (
            <MarqueeItem
              color="#fff"
              fontSize="12px"
              key={index}
              mr="15px"
              onClick={() => {
                setItem(item)
                dispatch(
                  setShowModal({
                    type: 'NoticeModel'
                  })
                )
              }}
            >
              <Text color="#fff" fontSize="12px">
                {item.title}:{item.nodeName}
                {item.content}
              </Text>
            </MarqueeItem>
          ))}
        </Marquee>
        <LookBtn
          onClick={() => {
            setItem(data[0] || {})
            dispatch(
              setShowModal({
                type: 'NoticeModel'
              })
            )
          }}
        >
          {t('查看')}
        </LookBtn>
      </Layout>
      <MessageModel
        mask={visible && type === 'NoticeModel'}
        model={visible && type === 'NoticeModel'}
        title={t('重要通知')}
        buttonShow={false}
        item={item}
        Contents={NoticeModel}
        hideMaskClick={() => {
          dispatch(setVisible(false))
        }}
        hideClick={() => {
          dispatch(setVisible(false))
        }}
        style={{
          height: 'auto',
          background: '#fff'
        }}
      />
    </>
  ) : null
}

export default Notice
