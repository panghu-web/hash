import React from 'react'
import styled from 'styled-components'
import { CommonSpan } from '../components/Text'
import FillImg from '../components/Img'
import { Header } from '../components/Header'
import CenterFlex, { BetweenFlex } from '../components/Flex'
import { useTranslation } from 'react-i18next'
import Reserve from '../components/home/new/Reserve'
import Icon from '../components/IconFont'
import { useSelector } from 'react-redux'
import CONFIG from 'config'
import Countup from 'components/Countup'

const PrizeNumber = ({ id }) => {
  return (
    <CenterFlex
      id={id}
      height="20px"
      color="#4D4C99"
      fontWeight="450"
      fontSize="16px"
    ></CenterFlex>
  )
}

const IMAGES = {
  prize_pool: require('../assets/img/home/new/prize_pool.png')
}
const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 100px 10px 60px 10px;
  overflow: hidden;
  background: #f6f9ff;
`
const Gap = styled.div`
  margin-top: 2px;
  height: 33px;
  width: 1px;
  background-color: #d7d7d7;
  align-self: flex-start;
`

const Template = ({ num, title = '', tips = '', address = '', data }) => {
  return (
    <BetweenFlex
      mt="20px"
      flexDirection="column"
      maxHeight="130px"
      borderRadius="12px"
      bg="#fff"
      pb="10px"
      style={{
        boxShadow: '0px 5px 5px rgba(170, 170, 170, 0.35)',
        position: 'relative'
      }}
      onClick={() => {
        window._open(`https://tronscan.io/#/address/${address}`, '_blank')
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '-10px',
          left: '50%',
          transform: 'translateX(-50%)'
        }}
      >
        <FillImg src={IMAGES.prize_pool} width="150px" height="40px" />
        <CenterFlex
          width="100%"
          height="100%"
          style={{ position: 'absolute', top: '0', left: '0' }}
        >
          <CommonSpan color="white" fontSize="14px" mr="1" mb="2">
            {title}
          </CommonSpan>
          <Icon
            className={'icon-fanhui'}
            color="white"
            style={{
              fontSize: '12px',
              transform: 'rotate(180deg)',
              marginBottom: '8px'
            }}
          />
        </CenterFlex>
      </div>
      <CenterFlex color="AAA" fontSize="12px" mt="35px" height="20px" mb="8px">
        {address}
      </CenterFlex>
      {tips && (
        <CenterFlex color="#EC808D" fontSize="10px" height="20px" mb="8px">
          {tips}
        </CenterFlex>
      )}
      <BetweenFlex>
        <CenterFlex flexDirection="column">
          <Countup
            name={`prizePoolList-${num}-usdt`}
            end={data.balance}
            Component={PrizeNumber}
          ></Countup>
          <CenterFlex height="20px" color="#91A8D5" fontSize="12px">
            USDT
          </CenterFlex>
        </CenterFlex>
        <Gap></Gap>
        <CenterFlex flexDirection="column">
          <Countup
            name={`prizePoolList-${num}-trx`}
            end={data.trx_balance}
            Component={PrizeNumber}
          ></Countup>
          <CenterFlex height="20px" color="#91A8D5" fontSize="12px">
            TRX
          </CenterFlex>
        </CenterFlex>
      </BetweenFlex>
    </BetweenFlex>
  )
}

const PrizePool = props => {
  const { t } = useTranslation()
  const { gamesMap } = useSelector(state => state.hash)
  const { list } = useSelector(state => state.tron)
  const data = [
    {
      sort: 3,
      title: '奖金池',
      address: CONFIG.prize_pool_address,
      tips: ''
    },
    {
      sort: 2,
      title: '备付金',
      address: CONFIG.reserve_address,
      tips: '派彩地址低于50,000时，备付金将自动转入派彩地址'
    },
    {
      sort: 1,
      title: '派彩地址',
      address: CONFIG.payout_address,
      tips: ''
    },
    {
      title: gamesMap['2'].game.name,
      address: gamesMap['2'].address,
      tips: ''
    },
    {
      title: gamesMap['3'].game.name,
      address: gamesMap['3'].address,
      tips: ''
    },
    {
      title: gamesMap['4'].game.name,
      address: gamesMap['4'].address,
      tips: ''
    },
    {
      title: gamesMap['5'].game.name,
      address: gamesMap['5'].address,
      tips: ''
    },
    {
      title: gamesMap['8'].game.name,
      address: gamesMap['8'].address,
      tips: ''
    },
    {
      title: gamesMap['9'].game.name,
      address: gamesMap['9'].address,
      tips: ''
    }
  ].map((d, i) => {
    return {
      ...d,
      data: list[i]
    }
  })
  const sortedData = data.sort((prev, next) => {
    if (prev.sort && next.sort) return prev.sort > next.sort ? -1 : 1
    if (prev.sort && !next.sort) return -1
    if (!prev.sort && next.sort) return 1
    return prev.data.balance >= next.data.balance ? -1 : 1
  })
  return (
    <Layout>
      <Header title={t('奖池')} />
      <Reserve width="100%" mt={'10px'} />
      {sortedData.map((s, i) => (
        <Template key={i} num={i} {...s} />
      ))}
    </Layout>
  )
}

export default () => {
  const { loaded } = useSelector(state => state.hash)
  return loaded ? <PrizePool /> : null
}
