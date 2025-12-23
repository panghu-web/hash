import React, { useEffect } from 'react'
import { CenterFlex } from './El'
import { useTranslation } from 'react-i18next'
import { useWithdrawalLimitStatus } from 'hooks/useWithdrawalLimitStatus'

const MaskLayerLocal = () => {
  const { t } = useTranslation()
  const {
    countDown,
    isWithinLimit,
    startCountDown,
    stopCountDown
  } = useWithdrawalLimitStatus()

  useEffect(() => {
    if (isWithinLimit) {
      startCountDown()
    } else {
      stopCountDown()
    }
    return () => stopCountDown()
  }, [isWithinLimit, startCountDown, stopCountDown])

  if (!isWithinLimit) return null

  const formatTime = sec => {
    const h = String(Math.floor(sec / 3600)).padStart(2, '0')
    const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0')
    const s = String(sec % 60).padStart(2, '0')
    return `${h}:${m}:${s}`
  }

  return (
    <CenterFlex
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
        zIndex: 10,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        fontSize: '16px'
      }}
    >
      <CenterFlex
        width="auto"
        height="auto"
        padding="5px 10px"
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.2)',
          borderRadius: '10px',
          fontSize: '12px'
        }}
      >
        {t('可使用提现剩余时间')}: {formatTime(countDown)}
      </CenterFlex>
    </CenterFlex>
  )
}

export default MaskLayerLocal
