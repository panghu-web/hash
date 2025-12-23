import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { useSelector, useDispatch } from 'react-redux'
import * as queryString from 'query-string'
import { useTranslation } from 'react-i18next'
import { copyTextToClipboard } from 'utils'
import { setShowModal } from 'slices/ui'
import FillImg from '../../components/Img'
import { Header } from '../../components/Header'
import CenterFlex, { StartFlex, BetweenFlex } from '../../components/Flex'
import IntroduceContents from '../../components/GameRules'
import Icon from '../../components/IconFont'
import { PopupKit } from '../../components/home'

const IMAGES = {
  wznn: require('../../assets/img/help/howtoplay/wznn.jpg'),
  saoma: require('../../assets/img/home/saoma.png'),
  niuniu: require('../../assets/img/help/howtoplay/niuniu.jpg'),
  xyds: require('../../assets/img/help/howtoplay/xyds.jpg'),
  wsds: require('../../assets/img/help/howtoplay/wsds.jpg'),
  xyhx: require('../../assets/img/help/howtoplay/xyhx.jpg'),
  yfcwsds: require('../../assets/img/help/howtoplay/yfcwsds.jpg'),
  sfcwsds: require('../../assets/img/help/howtoplay/yfcwsds.jpg'),
  wfcwsds: require('../../assets/img/help/howtoplay/yfcwsds.jpg'),
  xyzx: require('../../assets/img/help/howtoplay/xyzx.jpg'),
  lmhx: require('../../assets/img/help/howtoplay/lmhx.jpg'),
  jmhx: require('../../assets/img/help/howtoplay/jmhx.jpg'),
  swmhx: require('../../assets/img/help/howtoplay/swmhx.jpg'),
  ssmhx: require('../../assets/img/help/howtoplay/ssmhx.jpg'),
  default: require('../../assets/img/help/howtoplay/wznn.jpg')
}

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 122px 0 60px;
  overflow: hidden;
  background: #fff;
`

export const BetAddress = ({ data, ...props }) => {
  const { address, name } = data
  const { t } = useTranslation()
  const [show, setShow] = useState(false)
  const dispatch = useDispatch()
  return (
    <>
      <CenterFlex
        flexDirection="column"
        height="72px"
        width="100%"
        bg="active"
        borderRadius="10px 10px 0 0"
        padding="0 10px"
        style={{
          position: 'fixed',
          bottom: '0',
          left: '0',
          zIndex: 4
        }}
        onClick={() => {}}
      >
        <CenterFlex color="#fff" fontSize="12px" height="25px">
          {t(name)}—{t('投注地址')}
        </CenterFlex>
        <BetweenFlex height="30px">
          <BetweenFlex
            bg="#fff"
            padding="0 5px"
            borderRadius="10px"
            style={{ flex: '1' }}
          >
            <StartFlex color="active" fontSize="12px">
              {address}
            </StartFlex>
            <FillImg
              src={IMAGES.saoma}
              style={{ width: '22px', height: '22px' }}
              ml="1"
              onClick={() => {
                dispatch(
                  setShowModal({
                    type: 'BetQrcode'
                  })
                )
              }}
            />
          </BetweenFlex>
          <CenterFlex
            ml="1"
            bg="#fff"
            borderRadius="10px"
            width="30px"
            onClick={() => {
              setTimeout(() => {
                copyTextToClipboard(address)
                setShow(true)
              }, 50)
            }}
          >
            <Icon
              className={'icon-copy'}
              color="active"
              style={{ fontSize: '18px' }}
            />
          </CenterFlex>
        </BetweenFlex>
      </CenterFlex>
      <PopupKit show={show} setShow={setShow} data={data} />
    </>
  )
}

export const Tab = ({ tab, setTab }) => {
  const { t } = useTranslation()
  const { hashGameMap } = useSelector(state => state.hash)
  return (
    <StartFlex
      flexWrap="wrap"
      bg="#fff"
      style={{
        alignItems: 'flex-start',
        position: 'fixed',
        top: '44px',
        left: '0',
        padding: '0 10px',
        height: 'auto',
        width: '100%',
        zIndex: 1
      }}
    >
      {Object.values(hashGameMap).map((s, i) => {
        const active = s.tab === tab
        return (
          <CenterFlex
            key={i}
            height="34px"
            width="20%"
            fontSize="12px"
            color={active ? 'white' : '#333'}
            bg={active ? 'active' : 'transparent'}
            borderRadius="8px"
            style={{
              boxShadow: active ? '3px 5px 4px rgb(64 128 255 / 35%)' : 'none'
            }}
            onClick={() => {
              setTab(s.tab)
            }}
          >
            {t(s.name)}
          </CenterFlex>
        )
      })}
    </StartFlex>
  )
}

const HowToPlay = props => {
  const { t } = useTranslation()
  const [tab, setTab] = useState(queryString.parse(window.location.search).tab)
  const { hashGameMap } = useSelector(state => state.hash)
  const data = hashGameMap[tab]

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [tab])

  return (
    <Layout>
      <Header title={t('游戏玩法介绍')} />
      <Tab tab={tab} setTab={setTab} />
      <FillImg src={IMAGES[data?.type] || IMAGES['default']} />
      <IntroduceContents modelStore={data} />
      <BetAddress data={data} />
    </Layout>
  )
}

export default HowToPlay
