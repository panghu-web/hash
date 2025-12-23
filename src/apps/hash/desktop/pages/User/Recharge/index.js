import React, { useCallback, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { navigate, useLocation } from '@reach/router'
import { BetweenFlex, Text } from 'components/El'
import CurrencyTab from 'components/CurrencyTab'
import UserHeader from '../../../components/desktop/UserHeader'
import UserPageLayout from '../../../components/desktop/UserPageLayout'
import FiatRefactor from './FiatRefactor/index'
import Crypto from './Crypto'
import Assets from './Assets'
import { profile } from 'slices/user'
import { setShowModal } from 'slices/ui'
import { getCards } from 'slices/cards'
import { fetchRedPacketAmount, fetchRedPacketOfficial } from 'slices/envelope'
import { removeLocalCache } from 'utils'

const RechargeMap = {
  0: Crypto,
  1: Crypto,
  3: FiatRefactor,
  4: FiatRefactor,
  5: FiatRefactor
}

export default () => {
  const [showBalance, setShowBalance] = useState(true)
  const location = useLocation()
  const dispatch = useDispatch()
  const { currency } = useSelector(state => state.wallet)
  const Recharge = RechargeMap[currency || 0]

  const isTgLogin = location?.state?.isTgLogin || false
  const fetchInfo = useCallback(() => {
    dispatch(profile())
      .then(data => {
        if (isTgLogin && data && !data.address) {
          dispatch(
            setShowModal({
              type: 'UnBindingAddress',
              extra: {
                entrance: 'register',
                noSecurityPassword: !data?.wp_confirmed
              }
            })
          )
        }
      })
      .catch(console.warn)
    dispatch(getCards()).catch(console.warn)
    dispatch(fetchRedPacketAmount({ currency })).catch(console.warn)
    dispatch(fetchRedPacketOfficial()).catch(console.warn)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch])
  useEffect(() => {
    fetchInfo()
    removeLocalCache('tfa_key')
  }, [fetchInfo])
  return (
    <UserPageLayout>
      <UserHeader title="我的资产" />
      <Assets
        showBalance={showBalance}
        setShowBalance={setShowBalance}
        fetchInfo={fetchInfo}
      />
      <BetweenFlex height="40px">
        <Text fontSize="16px" color="#575e71" fontWeight="bold">
          充值中心
        </Text>
        <Text
          fontSize="14px"
          color="active"
          style={{ cursor: 'pointer' }}
          onClick={() => {
            navigate('/user/fund_details?tabIndex=withdrawal')
          }}
        >
          充值记录
        </Text>
      </BetweenFlex>
      <CurrencyTab
        customStyle={{
          padding: '10px 0',
          cursor: 'pointer'
        }}
      />
      <Recharge />
    </UserPageLayout>
  )
}
