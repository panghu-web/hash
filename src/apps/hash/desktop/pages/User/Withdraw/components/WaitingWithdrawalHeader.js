import React, { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useDispatch } from 'react-redux'
import { StartFlex, Text, Button } from 'components/El'
import useWithdrawalStatus from 'hooks/useWithdrawalStatus'
import { setResultData } from 'slices/withdrawal'
import { setShowModal } from 'slices/ui'

export default ({ title }) => {
 const { t } = useTranslation()
 const dispatch = useDispatch()
  const { waitingData, getWithdrawalsList, onCancelWithdrawal } = useWithdrawalStatus()
  useEffect(() => {
    getWithdrawalsList()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <StartFlex height="auto"> 
      <Text fontSize="20px" fontWeight="500" style={{ fontFamily: 'PingFangSC' }}>
        {t(title)}
      </Text>
      {waitingData && (
        <StartFlex
            width="auto"
            height="auto"
            ml="10px"
            padding="5px 10px"
            bg="#e7ebf9"
            borderRadius="8px" 
        >
            <Text color="#575e71" fontSize="12px">
            {t('您有一笔提现订单正在进行中，请耐心等待！')}
            </Text>
            <Button
            padding="0 8px"
            width="auto"
            height="auto"
            bg="transparent"
            color="active"
            fontSize="12px"
            onClick={() => {
                dispatch(setResultData(waitingData))
                dispatch(setShowModal({ type: 'WithdrawalStatus'}))
            }}
            >
            {t('查看')}
            </Button>
            <Button
            width="auto"
            height="auto"
            padding="0 8px"
            bg="transparent"
            color="#909fbb"
            fontSize="12px"
            onClick={() => {
                onCancelWithdrawal(waitingData, () => getWithdrawalsList())
            }}
            >
            {t('取消')}
            </Button>
        </StartFlex>
      )}
      
    </StartFlex>
  )
}