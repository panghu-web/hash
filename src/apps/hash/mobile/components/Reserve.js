import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import CONFIG from 'config'
import CenterFlex, { BetweenFlex, StartFlex } from './Flex'
import { CommonSpan } from './Text'
import Icon from './IconFont'
import FillImg from './Img'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import Slider from 'react-slick'
import { fetchReserve, fetchPrizePool } from 'slices/tron'
import useInterval from 'hooks/useInterval'

const IMAGES = {
  jb: require('../assets/img/home/jb.png')
}

const ReserveTitle = styled(CommonSpan)`
  position: absolute;
  ${p => p.flag && ` animation: animation1 0.4s linear;`}
  ${p =>
    p.flag2 && ` animation: animation2 0.4s linear;`}
  @keyframes animation1 {
    from {
      transform: translateX(40px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  @keyframes animation2 {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(40px);
      opacity: 0;
    }
  }
`
const ReserveValueContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  box-sizing: border-box;
  width: ${p => p.w}px;
  ${p => p.flag && ` animation: animation3 0.4s linear;`}
  ${p =>
    p.flag2 && ` animation: animation4 0.4s linear;`}
  @keyframes animation3 {
    from {
      transform: translateX(50px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes animation4 {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(50px);
      opacity: 0;
    }
  }
`
const ReserveValue = styled(CommonSpan)``
const ReserveSlickDots = styled.ul`
  &.slick-dots {
    bottom: 2px;
    z-index: 0;
    li {
      width: 8px;
      height: 4px;
      background: #fff;
      border-radius: 2px;
      margin: 0px 2px;
      opacity: 0.4;
      button {
        width: 5px;
        height: 5px;
        padding: 0;
        &::before {
          display: none;
        }
      }
      &.slick-active {
        background: #4080ff;
        opacity: 1;
      }
    }
  }
`
const Item = ({ value, title, url, flag, flag2 }) => {
  const arrs = String(parseInt(value)).split('')
  const { t } = useTranslation()
  return (
    <CenterFlex width="240px" style={{ position: 'relative' }} height="70px">
      <FillImg
        src={require('../assets/img/reserve/bg.gif')}
        width="240px"
        height="70px"
        style={{ borderRadius: '8px' }}
      />
      <BetweenFlex
        flexDirection="column"
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
          alignItems: 'flex-start',
          padding: '5px 10px'
        }}
      >
        <BetweenFlex mb="1">
          <FillImg src={IMAGES.jb} width="18px" height="18px" mr="2" />
          <StartFlex
            style={{ flex: '1', position: 'relative', ovflow: 'hidden' }}
          >
            <ReserveTitle
              color="white"
              fontSize="14px"
              fontWeight="bold"
              flag={flag}
              flag2={flag2}
            >
              {title}
            </ReserveTitle>
          </StartFlex>
          <BetweenFlex
            width="65px"
            onClick={() => {
              window._open(url, '_blank')
            }}
          >
            <CommonSpan color="white" fontSize="12px">
              {t('波场查询')}
            </CommonSpan>
            <Icon
              className={'icon-fanhui'}
              color="white"
              style={{ fontSize: '12px', transform: 'rotate(180deg)' }}
            />
          </BetweenFlex>
        </BetweenFlex>

        <BetweenFlex style={{ alignItems: 'flex-end' }}>
          <CenterFlex
            style={{
              flex: '1',
              position: 'relative',
              ovflow: 'hidden',
              justifyContent: 'flex-end',
              alignItems: 'flex-end'
            }}
          >
            <ReserveValueContent
              w={18.52 * arrs.length}
              flag={flag}
              flag2={flag2}
            >
              {arrs.map((s, i) => (
                <ReserveValue
                  key={i}
                  color="white"
                  fontSize="30px"
                  fontWeight="bold"
                >
                  {s}
                </ReserveValue>
              ))}
            </ReserveValueContent>
          </CenterFlex>
          <CommonSpan color="#F9C100" fontSize="18px" fontWeight="bold" ml="2">
            USDT
          </CommonSpan>
        </BetweenFlex>
      </BetweenFlex>
    </CenterFlex>
  )
}

const Reserve = () => {
  const dispatch = useDispatch()
  const tick = () => {
    fetchReserve()
    fetchPrizePool()
  }
  useEffect(tick, [dispatch])
  useInterval(tick, 100 * 1000)
  const { t } = useTranslation()

  const [currentIndex, setCurrentIndex] = useState(0)
  const settings = {
    dots: true,
    infinite: true,
    arrows: false,
    speed: 500,
    autoplay: true,
    fade: true,
    slidesToShow: 1,
    autoplaySpeed: 5000,
    pauseOnHover: false,
    initialSlide: 0,
    appendDots: dots => <ReserveSlickDots>{dots}</ReserveSlickDots>,
    beforeChange: (oldIndex, newIndex) => {
      setCurrentIndex(newIndex)
    }
  }
  const { reserve, prizePool } = useSelector(state => state.tron)

  return reserve > 0 && prizePool > 0 ? (
    <BetweenFlex
      bg="#f3f7ff"
      border="1px solid rgba(227, 237, 255, 1)"
      borderRadius="8px"
      padding="10px"
      mt="10px"
      flexDirection="column"
    >
      <BetweenFlex height="36px">
        <CenterFlex
          flexDirection="column"
          borderRight="1px solid rgba(242,242,242,1)"
        >
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            {t('千万USDT')}
          </CommonSpan>
          <CommonSpan color="#333" fontSize="12px" mt="1">
            {t('等你来赢')}
          </CommonSpan>
        </CenterFlex>
        <CenterFlex
          flexDirection="column"
          borderRight="1px solid rgba(242,242,242,1)"
        >
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            {t('3秒')}
          </CommonSpan>
          <CommonSpan color="#333" fontSize="12px" mt="1">
            {t('自动派奖')}
          </CommonSpan>
        </CenterFlex>
        <CenterFlex
          flexDirection="column"
          borderRight="1px solid rgba(242,242,242,1)"
        >
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            {t('信誉实力')}
          </CommonSpan>
          <CommonSpan color="#333" fontSize="12px" mt="1">
            {t('品牌保证')}
          </CommonSpan>
        </CenterFlex>
        <CenterFlex flexDirection="column">
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            {t('7X24小时')}
          </CommonSpan>
          <CommonSpan color="#333" fontSize="12px" mt="1">
            {t('客服在线服务')}
          </CommonSpan>
        </CenterFlex>
      </BetweenFlex>
      <BetweenFlex mt="2" height="70px" style={{ width: '100%' }}>
        <div style={{ width: '240px', height: '70px' }}>
          <Slider {...settings}>
            <Item
              flag={currentIndex === 0}
              flag2={currentIndex === 1}
              value={prizePool}
              title={t('奖池实时余额')}
              url={`https://tronscan.io/#/address/${CONFIG.prize_pool_address}`}
            />
            <Item
              flag={currentIndex === 1}
              flag2={currentIndex === 0}
              value={reserve}
              title={t('备付金实时余额')}
              url={`https://tronscan.io/#/address/${CONFIG.reserve_address}`}
            />
          </Slider>
        </div>
        <BetweenFlex flexDirection="column" ml="2" height="70px">
          <BetweenFlex
            bg="#e4edfe"
            borderRadius="6px"
            height="32px"
            padding="0 5px"
            onClick={() => {
              window._open(
                `https://tronscan.io/#/address/${CONFIG.payout_address}`,
                '_blank'
              )
            }}
          >
            <CommonSpan color="#333" fontSize="12px">
              {t('派彩地址')}
            </CommonSpan>
            <Icon
              className={'icon-fanhui'}
              color="active"
              style={{ fontSize: '12px', transform: 'rotate(180deg)' }}
            />
          </BetweenFlex>
          <BetweenFlex
            bg="#e4edfe"
            borderRadius="6px"
            height="32px"
            padding="0 5px"
            onClick={() => {
              window._open(
                `https://tronscan.io/#/address/${CONFIG.contract_address}`,
                '_blank'
              )
            }}
          >
            <CommonSpan color="#333" fontSize="12px">
              {t('合约地址')}
            </CommonSpan>
            <Icon
              className={'icon-fanhui'}
              color="active"
              style={{ fontSize: '12px', transform: 'rotate(180deg)' }}
            />
          </BetweenFlex>
        </BetweenFlex>
      </BetweenFlex>
    </BetweenFlex>
  ) : null
}

export default Reserve
