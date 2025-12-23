import React, { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useDispatch } from 'react-redux'
import { navigate } from '@reach/router'
import { StartFlex, BetweenFlex, Text, Button } from 'components/El'
import useWithdrawalStatus from 'hooks/useWithdrawalStatus'
import { setResultData } from 'slices/withdrawal'

export default (props) => {
     const { t } = useTranslation()
     const dispatch = useDispatch()
      const { waitingData, getWithdrawalsList, onCancelWithdrawal } = useWithdrawalStatus()
      useEffect(() => {
        getWithdrawalsList()
      // eslint-disable-next-line react-hooks/exhaustive-deps
      }, [])
    if  (!waitingData) return null
    return (
        <BetweenFlex
            width="auto"
            height="auto"
            padding="5px 2px 5px 10px"
            bg="#ffe8e8"
        >
            <Text color="#575e71" fontSize="12px">
            {t('您有一笔提现订单正在进行中，请耐心等待！')}
            </Text>
            <StartFlex width="auto" height="auto">
                <Button
                    padding="0 8px"
                    width="auto"
                    height="auto"
                    bg="transparent"
                    color="active"
                    fontSize="12px"
                    onClick={() => {
                        dispatch(setResultData(waitingData))
                        navigate('/user/withdrawal_details')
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

        </BetweenFlex>
    )
}
