import React from 'react'
import { useTranslation } from 'react-i18next'
// import { useSelector } from 'react-redux'
import { navigate } from '@reach/router'
import Countup from 'components/Countup'
import { CenterFlex, BetweenFlex, Text } from 'components/El'
import useReserve from 'hooks/useReserve'

const PrizeNumber = ({ id }) => {
  return <Text id={id} color="#4080ff" fontSize="14px" fontWeight="bold"></Text>
}

const OutTotalNumber = ({ id }) => {
  return <Text id={id} color="#fff" fontSize="12px" lineHeight="20px"></Text>
}

const Reserve = () => {
  const { t } = useTranslation()
  const { total, outTotal } = useReserve()
  return (
    <BetweenFlex
      height="54px"
      borderRadius="8px"
      padding="0 10px"
      boxShadow="0 0 12px 0 #cfdff0"
      style={{
        margin: 'auto',
        marginTop: '-15px',
        position: 'relative',
        zIndex: '1',
        backgroundColor: '#fff'
      }}
      onClick={() => {
        navigate('/prize_pool')
      }}
    >
      <CenterFlex
        flexDirection="column"
        width="auto"
        style={{ alignItems: 'flex-start' }}
      >
        <Text color="#6476a0" fontSize="12px" mb="3px">
          USDT{t('奖池')}
        </Text>
        <Countup name="prizePool" end={total.balance} Component={PrizeNumber} />
      </CenterFlex>
      <BetweenFlex
        flexDirection="column"
        width="auto"
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)'
        }}
      >
        <CenterFlex
          width="148px"
          bg="active"
          height="20px"
          borderRadius="0 0 6px 6px"
          color="white"
          fontSize="12px"
        >
          {t('历史返奖')}
          <Countup
            name="prizePoolOutTotal"
            end={outTotal}
            Component={OutTotalNumber}
            decimals={0}
          />
          {t('次')}
        </CenterFlex>
        <CenterFlex
          width="92px"
          bg="#e1f1ff"
          height="20px"
          borderRadius="6px 6px 0 0 "
          color="active"
          fontSize="12px"
        >
          {t('奖池实时余额')}
        </CenterFlex>
      </BetweenFlex>
      <CenterFlex
        flexDirection="column"
        width="auto"
        style={{ alignItems: 'flex-end' }}
      >
        <Text color="#6476a0" fontSize="12px" mb="3px">
          TRX{t('奖池')}
        </Text>
        <Countup
          name="prizePoolTrx"
          end={total.trx_balance}
          Component={PrizeNumber}
        />
      </CenterFlex>
    </BetweenFlex>
  )
}

export default () => {
  // const { loaded } = useSelector(state => state.hash)
  return (
    <CenterFlex padding="0 10px" height="auto" bg="#f6f9fe">
      {/* {loaded ? (
        <Reserve />
      ) : (
        <BetweenFlex
          height="54px"
          borderRadius="8px"
          padding="0 10px"
          boxShadow="0 0 12px 0 #cfdff0"
          style={{
            margin: 'auto',
            marginTop: '-15px',
            position: 'relative',
            zIndex: '1',
            backgroundColor: '#fff'
          }}
        ></BetweenFlex>
      )} */}
      <Reserve />
    </CenterFlex>
  )
}
