import React, { useState, useEffect, useMemo } from 'react'
import { CenterFlex, StartFlex, Text, Img, BetweenFlex } from 'components/El'
import { useTranslation } from 'react-i18next'
import { navigate } from '@reach/router'
import LotteryDraw from './LotteryDraw'
import Slider from 'react-slick'
import { useSelector } from 'react-redux'
import { CURRENCY_UNIT } from 'enum'

const GameCoverItem = ({ ...item }) => {
  const { t } = useTranslation()
  console.log('item.type111', item)
  const {
    modelType = 'transfer',
    scopeCNY,
    scopeTRX,
    scopeUSDT,
    transferScopeTRX,
    transferScopeUSDT
  } = item
  // 获取当前最低限额
  const limitText = useMemo(() => {
    return modelType === 'web'
      ? `${scopeUSDT} / ${scopeTRX} / ${scopeCNY}`
      : `${transferScopeUSDT} / ${transferScopeTRX}`
  }, [
    modelType,
    scopeCNY,
    scopeTRX,
    scopeUSDT,
    transferScopeTRX,
    transferScopeUSDT
  ])
  if (item?.isFusionModel) {
    return (
      <BetweenFlex
        padding={modelType === 'web' ? '10px' : '5px 10px 0'}
        style={{
          gap: '5px'
        }}
      >
        <CenterFlex
          width="auto"
          style={{
            gap: '2px'
          }}
        >
          <Text color="#575e71" fontWeight="600" fontSize="18px">
            {t(item.name)}
          </Text>
          <CenterFlex
            width="55px"
            height="18px"
            bg="#e1f1ff"
            borderRadius="4px"
          >
            <Text color="active" fontSize="12px" fontWeight="500">
              {item.odds}
            </Text>
          </CenterFlex>
        </CenterFlex>
        {modelType === 'web' ? (
          <CenterFlex width="auto" flexDirection="column">
            <Text color="#6476a0" fontSize="11px" fontWeight="500">
              {t('最低下注')}
            </Text>
            <Text color="#6476a0" fontSize="11px" fontWeight="500">
              {limitText}
            </Text>
          </CenterFlex>
        ) : (
          <CenterFlex width="auto" flexDirection="column">
            <Text color="#6476a0" fontSize="11px" fontWeight="500">
              {t('转账最低下注')}
            </Text>
            <Text color="#6476a0" fontSize="11px" fontWeight="500">
              {limitText}
            </Text>
          </CenterFlex>
        )}

        <CenterFlex
          width="auto"
          onClick={() => {
            navigate(`/help/howtoplay?tab=${item.tab}`)
          }}
        >
          <Img
            src={require('assets/icons/tip.png')}
            width="12px"
            height="auto"
          />
          <Text color="active" fontSize="12px" lineHeight="12px" ml="3px">
            {t('玩法介绍')}
          </Text>
        </CenterFlex>
      </BetweenFlex>
    )
  }
  return (
    <div>
      <StartFlex
        flexDirection="column"
        padding="10px 20px"
        alignItems="flex-start"
        style={{
          position: 'relative'
        }}
      >
        {/* {item.type && (
          <Img
            src={require(`assets/games/${item.type}.png`)}
            height="100%"
            width="auto"
            style={{
              position: 'absolute',
              top: '0',
              right: '10px',
              zIndex: 0
            }}
          />
        )} */}
        <StartFlex height="auto" style={{ position: 'relative', zIndex: 1 }}>
          <Text color="#575e71" fontWeight="600" fontSize="18px">
            {t(item.name)}
          </Text>
          <CenterFlex
            width="55px"
            height="18px"
            color="active"
            fontSize="12px"
            fontWeight="500"
            bg="#e1f1ff"
            borderRadius="4px"
            ml="10px"
          >
            {item.odds}
          </CenterFlex>
          <CenterFlex
            width="auto"
            ml="10px"
            onClick={() => {
              navigate(`/help/howtoplay?tab=${item.tab}`)
            }}
          >
            <Img
              src={require('assets/icons/tip.png')}
              width="12px"
              height="auto"
            />
            <Text color="active" fontSize="12px" lineHeight="12px" ml="3px">
              {t('玩法介绍')}
            </Text>
          </CenterFlex>
        </StartFlex>
        <StartFlex>
          <Text color="#6476a0" fontSize="12px" fontWeight="500">
            {modelType === 'web' ? t('最低下注') : t('转账最低下注')} :
          </Text>
          {modelType === 'web' ? (
            <Text color="#6476a0" fontSize="12px" fontWeight="500">
              {limitText}
            </Text>
          ) : (
            <Text color="#6476a0" fontSize="12px" fontWeight="500">
              {limitText}
            </Text>
          )}
        </StartFlex>
      </StartFlex>
    </div>
  )
}

export const GameCoverSlider = props => {
  const { tab, setTab, modelType } = props
  const { t } = useTranslation()
  const { hashGameMap } = useSelector(state => state.hash)
  const { currency } = useSelector(state => state.wallet)
  const data = Object.values(hashGameMap)
  const [slider, setSlider] = useState(null)
  const idx = data.findIndex(s => s.tab === tab)
  const settings = {
    dots: false,
    infinite: true,
    adaptiveHeight: true,
    speed: 200,
    slidesToShow: 1,
    slidesToScroll: 1,
    initialSlide: idx,
    arrows: false,
    autoplay: false,
    beforeChange: (current, next) => {
      const nextTab = data[next]?.tab
      setTab(nextTab)
      navigate(`/hashGame?tab=${nextTab}`)
    }
  }
  useEffect(() => {
    if (slider) {
      slider.slickGoTo(idx)
    }
  }, [slider, idx])
  return (
    <Slider {...settings} ref={slider => setSlider(slider)}>
      {data.map((s, i) => {
        return (
          <div key={i}>
            <StartFlex
              flexDirection="column"
              padding="10px 20px"
              height="86px"
              alignItems="flex-start"
              style={{
                position: 'relative'
              }}
            >
              {s.type && (
                <Img
                  src={require(`assets/games/${s.type}.png`)}
                  height="100%"
                  width="auto"
                  style={{
                    position: 'absolute',
                    top: '0',
                    right: '10px',
                    zIndex: 0
                  }}
                />
              )}
              <StartFlex
                height="auto"
                style={{ position: 'relative', zIndex: 1 }}
              >
                <Text color="#575e71" fontWeight="600" fontSize="18px">
                  {t(s.name)}
                </Text>
                <CenterFlex
                  width="55px"
                  height="18px"
                  color="active"
                  fontSize="12px"
                  fontWeight="500"
                  bg="#e1f1ff"
                  borderRadius="4px"
                  ml="10px"
                >
                  {s.odds}
                </CenterFlex>
                <CenterFlex
                  width="auto"
                  ml="10px"
                  onClick={() => {
                    navigate(`/help/howtoplay?tab=${s.tab}`)
                  }}
                >
                  <Img
                    src={require('assets/icons/tip.png')}
                    width="12px"
                    height="auto"
                  />
                  <Text
                    color="active"
                    fontSize="12px"
                    lineHeight="12px"
                    ml="3px"
                  >
                    {t('玩法介绍')}
                  </Text>
                </CenterFlex>
              </StartFlex>
              <Text color="#6476a0" fontSize="12px" mt="10px" fontWeight="500">
                {modelType === 'web' ? t('单期限额') : t('转账限额')}
              </Text>
              {modelType === 'web' ? (
                <Text color="#6476a0" fontSize="12px" mt="4px" fontWeight="500">
                  {s[`scope${CURRENCY_UNIT[currency]}`]}
                </Text>
              ) : (
                <Text color="#6476a0" fontSize="12px" mt="4px" fontWeight="500">
                  {s.transferScopeUSDT}&nbsp;/&nbsp;{s.transferScopeTRX}
                </Text>
              )}
            </StartFlex>
          </div>
        )
      })}
    </Slider>
  )
}

export default ({ ...props }) => {
  return (
    <div
      style={{
        position: 'relative'
      }}
    >
      <GameCoverItem {...props} />
      <LotteryDraw {...props} />
    </div>
  )
}
