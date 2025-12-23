import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import { navigate } from '@reach/router'
import Countup from 'components/Countup'
import { CenterFlex, Text, Img, StartFlex } from 'components/El'
import useReserve from 'hooks/useReserve'

const PrizeNumber = ({ id }) => {
  return <Text id={id} color="#4080ff" fontSize="26px"></Text>
}

const OutTotalNumber = ({ id }) => {
  return <Text id={id} color="#4080ff" fontSize="14px" lineHeight="20px"></Text>
}
const IMAGES = {
  USDT: require('assets/currency/USDT.png'),
  TRX: require('assets/currency/TRX.png')
}

const Trapezoid = styled(CenterFlex)`
  width: 300px;
  height: 40px;
  background: linear-gradient(to bottom, #83c0fa, #488dee);
  margin-top: -1px;
  clip-path: path(
    'M45,40
         L255,40
         A30 30 0 0 0 277.5,20
         A30 30 0 0 1 300,0
         L0,0
         A30 30 0 0 1 22.5,20
         A30 30 0 0 0 45,40
         Z'
  );
`

const Reserve = () => {
  const { t } = useTranslation()
  const { total, outTotal } = useReserve()

  return (
    <StartFlex
      height="auto"
      borderRadius="8px"
      width="340px"
      flexDirection="column"
      bg="rgba(255, 255, 255, 0.8)"
      padding="0 10px"
      // boxShadow="0 0 12px 0 #cfdff0"
      border="1px solid #fff"
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        cursor: 'pointer',
        transform: 'translate(310px,-50%)',
        backdropFilter: 'blur(6px)'
      }}
      onClick={() => {
        navigate('/prize_pool')
      }}
    >
      <Trapezoid fontSize="20px" color="#fff" fontBold="bold">
        {t('奖池实时余额')}
      </Trapezoid>
      <CenterFlex width="auto" height="auto" mt="10px">
        <Img src={IMAGES.USDT} width="16px" height="auto" />
        <Text fontSize="14px" color="#575e71" ml="4px">
          {t('USDT奖池')}
        </Text>
      </CenterFlex>
      <Countup name="prizePool" end={total.balance} Component={PrizeNumber} />
      <CenterFlex width="auto" height="auto" mt="10px">
        <Img src={IMAGES.TRX} width="16px" height="auto" />
        <Text fontSize="14px" color="#575e71" ml="4px">
          {t('TRX奖池')}
        </Text>
      </CenterFlex>
      <Countup
        name="prizePoolTrx"
        end={total.trx_balance}
        Component={PrizeNumber}
      />
      <CenterFlex width="auto" height="auto" mt="4px">
        <Text fontSize="14px" color="#575e71">
          {t('历史返奖')}
        </Text>
        <Countup
          name="prizePoolOutTotal"
          end={outTotal}
          Component={OutTotalNumber}
          decimals={0}
        />
        <Text ffontSize="14px" color="#575e71">
          {t('次')}
        </Text>
      </CenterFlex>
      <CenterFlex
        width="120px"
        height="40px"
        margin="10px 0 20px"
        borderRadius="8px"
        border="1px solid #4080ff"
        color="active"
        fontSize="14px"
      >
        查看详情
      </CenterFlex>
    </StartFlex>
  )
}
export default () => {
  const { loaded } = useSelector(state => state.hash)
  return loaded ? <Reserve /> : null
}
