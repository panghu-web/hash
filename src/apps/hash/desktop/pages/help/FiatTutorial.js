import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { navigate } from '@reach/router'
import * as queryString from 'query-string'
import { useTranslation } from 'react-i18next'
import { TitleTop } from 'components/Header'
import TabPage from 'components/Help/TabPage'
import { Flex, StartFlex, CenterFlex, Text, Img } from 'components/El'
import { FAIT_INFO } from 'enum'
import CurrencyIcon from 'components/CurrencyIcon'
import useService from 'hooks/useService'
import Icon from 'components/IconFont'
import { IMAGES } from 'components/Help/imagesData'

const rechargeImg = {
  bopay: [
    require('../../assets/img/help/recharge/bopay01.jpg'),
    require('../../assets/img/help/recharge/bopay02.jpg')
  ],
  gopay: [
    require('../../assets/img/help/recharge/gopay01.jpg'),
    require('../../assets/img/help/recharge/gopay02.jpg')
  ],
  okpay: [
    require('../../assets/img/help/recharge/okpay01.jpg'),
    require('../../assets/img/help/recharge/okpay02.jpg')
  ],
  topay: [
    require('../../assets/img/help/recharge/topay01.jpg'),
    require('../../assets/img/help/recharge/topay02.jpg')
  ],
  kkpay: [
    require('../../assets/img/help/recharge/kkpay01.jpg'),
    require('../../assets/img/help/recharge/kkpay02.jpg')
  ],
  unionpay: [require('../../assets/img/help/recharge/unionpay01.jpg')]
}
const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 44px 20px 65px;
  overflow: hidden;
  .am-tabs-tab-bar-wrap {
    position: static;
    margin: 0 auto;
  }
  .am-tabs {
    padding-top: 0;
  }
  .am-tabs-horizontal .am-tabs-pane-wrap-active {
    height: 700px;
    overflow-y: auto;
  }
`

const Title = styled(Flex)`
  margin: 12px 15px;
  align-items: center;
  color: #575e71;
  font-size: 14px;
  font-weight: 600;
  &::before {
    content: '';
    display: block;
    width: 3px;
    height: 14px;
    margin-right: 8px;
    background-color: #4080ff;
  }
`

const VideoComponent = ({ channel, type }) => {
  return (
    <>
      <Title height="auto">视频教程</Title>
      <CenterFlex height="auto" px="15px">
        <video
          poster={require(`assets/fiat/${channel?.name}/${
            type === 'sell' ? 'poster_sell.jpg' : 'poster.jpg'
          }`)}
          src={require(`assets/help/video/${
            type === 'sell' ? `${channel?.name}_sell` : channel?.name
          }.mp4`)}
          width="100%"
          height="192"
          controls="controls"
          style={{ borderRadius: 8, overflow: 'hidden' }}
        >
          您的浏览器不支持视频播放
        </video>
      </CenterFlex>
      <Title height="auto">图文教程</Title>
    </>
  )
}

const ImagesComponent = ({ item, channel, images = [] }) => {
  return (
    <>
      {images.map((image, index) => (
        <Img src={image} width={'100%'} height="auto" key={index.toString()} />
      ))}
    </>
  )
}

const Component = ({ item, channel }) => {
  console.log(item.type, 'item.type')
  console.log(channel, 'channel')
  return (
    <StartFlex
      height="auto"
      flexDirection="column"
      alignItems="flex-start"
      bg="#fff"
    >
      {['buy', 'sell'].includes(item.type) &&
        ['bopay', 'kkpay'].includes(channel?.name) && (
          <VideoComponent channel={channel} type={item.type} />
        )}
      {item.type === 'recharge' ? (
        <>
          {rechargeImg[channel?.name]?.map((s, i) => {
            return <Img src={s} key={i} height="auto" />
          })}
        </>
      ) : (
        <ImagesComponent
          item={item}
          channel={channel}
          images={IMAGES[channel?.name][item.type]}
        />
      )}
    </StartFlex>
  )
}

const Bottom = ({ channel }) => {
  const { t } = useTranslation()
  const { handleOpenServiceModel } = useService()
  return (
    <CenterFlex height="60px" padding="0 10px">
      {!['bopay', 'kkpay'].includes(channel?.name) && channel.download && (
        <CenterFlex
          width="48%"
          height="40px"
          borderRadius="8px"
          bg="#e1f1ff"
          mr="10px"
          onClick={() => {
            window._open(channel.download, '_blank')
          }}
        >
          <CurrencyIcon type={channel?.name} />
          <Text ml="4px" color="active" fontSize="14px">
            {t('下载')}
            {channel.alias}
          </Text>
        </CenterFlex>
      )}
      {!['topay', 'gopay', 'okpay', 'okpay'].includes(channel?.name) && (
        <CenterFlex
          height="40px"
          width="48%"
          borderRadius="8px"
          mr="10px"
          bg="#e1f1ff"
          onClick={() => handleOpenServiceModel()}
        >
          <Icon className={'icon-kefu'} color="active" />
          <Text color="active" fontSize="14px" ml="4px">
            {t('联系客服')}
          </Text>
        </CenterFlex>
      )}

      <CenterFlex
        width="48%"
        height="40px"
        borderRadius="8px"
        bg="active"
        color="white"
        fontSize="14px"
        onClick={() => {
          navigate('/user/recharge')
        }}
      >
        {t('立即充值')}
      </CenterFlex>
    </CenterFlex>
  )
}

const FiatTutorial = props => {
  const { t } = useTranslation()
  const { type = 'download', channelName = 'bopay' } = queryString.parse(
    window.location.search
  )
  const channel = FAIT_INFO[channelName] || {}
  let list = []
  // const list = [
  //   { alias: '下载教程', type: 'download' },
  //   { alias: '买币教程', type: 'buy' },
  //   { alias: '充值教程', type: 'recharge' }
  // ]
  if (['bopay', 'kkpay'].includes(channelName)) {
    list = [
      { alias: '买币教程', type: 'buy' },
      { alias: '充值教程', type: 'recharge' },
      { alias: '卖币教程', type: 'sell' }
    ]
  } else if (['gopay', 'okpay', 'topay'].includes(channelName)) {
    list = [
      { alias: '下载教程', type: 'download' },
      { alias: '买币教程', type: 'buy' },
      { alias: '充值教程', type: 'recharge' }
    ]
  } else if (['alipay'].includes(channelName)) {
    list = [
      { alias: '内部充值', type: 'inside' },
      { alias: '外部充值', type: 'outside' },
      { alias: '人工充值', type: 'manual' },
      { alias: '相机充值', type: 'scan' }
    ]
  } else if (['wxpay', 'qqpay', 'dceppay'].includes(channelName)) {
    list = [
      { alias: '内部充值', type: 'inside' },
      { alias: '外部充值', type: 'outside' }
    ]
  } else if (['aliqrpay'].includes(channelName)) {
    list = [{ alias: '外部充值', type: 'outside' }]
  } else if (['unionpay'].includes(channelName)) {
    list = [{ alias: '充值教程', type: 'recharge' }]
  }
  const initTabIndex = list.findIndex(s => s.type === type)
  const [tabIndex, setTabIndex] = useState(
    initTabIndex !== -1 ? initTabIndex : 0
  )
  // eslint-disable-next-line no-unused-vars
  const [title, setTitle] = useState(`${channel.alias}${t('使用教程')}`)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [tabIndex])
  return (
    <Layout>
      <TitleTop
        titleTop={'帮助中心'}
        link={'/help/home'}
        title={title}
        style={{ marginBottom: '0px' }}
      />
      <div style={{ width: '700px', margin: '0 auto' }}>
        <TabPage
          data={list}
          page={list.length}
          initialPage={tabIndex}
          tabBarFiled="alias"
          onChange={(tab, index) => {
            setTitle(`${channel.alias}${t(tab.alias)}`)
            setTabIndex(index)
          }}
          renderContent={item => <Component item={item} channel={channel} />}
        />
        <Bottom channel={channel} />
      </div>
    </Layout>
  )
}

export default FiatTutorial
