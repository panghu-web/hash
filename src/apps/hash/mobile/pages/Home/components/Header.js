import React, { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import Language from 'components/Language'
import Logo from 'components/Logo'
import Wallet from 'components/Wallet'
import { useClickAway } from 'ahooks'
import { CenterFlex, BetweenFlex, StartFlex, Img } from 'components/El'
import IconFont from 'components/IconFont2'
import useStartBehavior from 'hooks/useStartBehavior'
import useService from 'hooks/useService'
import OpenScreen from '../../../components/OpenScreen'
import DownloadBar from './DownloadBar'
import Menu from './Menu'
import { getAppEnvironment } from 'utils'

const HeaderContent = ({ handleOpenOpenScreen, visible, setVisible }) => {
  const { isAuthenticated } = useSelector(state => state.user)
  const { t } = useTranslation()
  const { startLogin, startRegister } = useStartBehavior()
  const { handleOpenServiceModel } = useService()
  const refMenu = useRef(null)
  const refOpen = useRef(null)
  const refClose = useRef(null)
  useClickAway(() => {
    // setVisible(false)
  }, [refMenu, refOpen, refClose])

  return (
    <BetweenFlex
      height="48px"
      padding="0 8px"
      style={{
        position: 'relative'
      }}
    >
      {visible && (
        <Menu visible={visible} refMenu={refMenu} setVisible={setVisible} />
      )}
      <StartFlex width="auto">
        <IconFont
          className={'icon-cbl'}
          color="active"
          style={{
            fontSize: '14px',
            display: !visible ? 'inline-block' : 'none'
          }}
          mr="6px"
          ref={refOpen}
          onClick={() => {
            setVisible(!visible)
          }}
        />
        <Logo
          width="20px"
          height="auto"
          fontSize="12px"
          subFontSize="10px"
          domainFontSize="12px"
        />
      </StartFlex>
      <StartFlex
        width="auto"
        style={{
          gap: '5px'
        }}
      >
        {isAuthenticated ? (
          <Wallet />
        ) : (
          <>
            <CenterFlex
              width="48px"
              height="24px"
              borderRadius="12px"
              bg="active"
              color="white"
              fontSize="12px"
              onClick={() => {
                startLogin()
              }}
            >
              {t('登录')}
            </CenterFlex>
            <CenterFlex
              width="48px"
              height="24px"
              borderRadius="12px"
              border="1px solid #4080FF"
              color="active"
              fontSize="12px"
              onClick={() => {
                startRegister()
              }}
            >
              {t('注册')}
            </CenterFlex>
          </>
        )}
        <Language />
        {!visible && (
          <Img
            src={require('assets/home/mobile/kf.png')}
            width={'24px'}
            height={'24px'}
            onClick={handleOpenServiceModel}
          />
        )}
        {visible && (
          <CenterFlex
            width={'24px'}
            height={'24px'}
            bg="#e7ebf9"
            borderRadius="50%"
          >
            <IconFont
              className={'icon-kaipingrukou'}
              color="#909fbb"
              style={{ fontSize: '14px' }}
              onClick={handleOpenOpenScreen}
            />
          </CenterFlex>
        )}
        <CenterFlex
          width={'24px'}
          height={'24px'}
          bg="#e7ebf9"
          borderRadius="50%"
          style={{ display: visible ? 'flex' : 'none' }}
          ref={refClose}
          onClick={() => {
            setVisible(!visible)
          }}
        >
          <IconFont
            className={'icon-close'}
            color="#909fbb"
            style={{ fontSize: '10px' }}
          />
        </CenterFlex>
      </StartFlex>
    </BetweenFlex>
  )
}

export default () => {
  const refOpenScreen = useRef()
  const appEnvironment = getAppEnvironment()
  const handleOpenOpenScreen = () => {
    if (refOpenScreen.current) {
      refOpenScreen.current.setVisible(true)
    }
  }
  const [visible, setVisible] = useState(false)

  return (
    <>
      <StartFlex
        flexDirection="column"
        bg="#fff"
        boxShadow="0 2px 4px 0 #cfdff0"
        maxWidth="500px"
        height="auto"
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 4
        }}
      >
        {/* 浏览器环境下才显示 顶部下载功能 */}
        {!visible && appEnvironment === 'browser' && <DownloadBar />}
        <HeaderContent
          handleOpenOpenScreen={handleOpenOpenScreen}
          visible={visible}
          setVisible={setVisible}
        />
      </StartFlex>
      <OpenScreen refOpenScreen={refOpenScreen} />
    </>
  )
}
