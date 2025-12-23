import React, { useEffect, useState } from 'react'
// import styled from 'styled-components'
import { Toast } from 'antd-mobile'
// import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { useDispatch } from 'react-redux'
import { QRCodeSVG } from 'qrcode.react'
import { copyTextToClipboard } from 'utils'
import HelpServer from 'components/HelpServer'
import { CenterFlex, BetweenFlex, Text, Button, Img } from 'components/El'
import { featchTransferWpPure, checkTransferAdressPure } from 'slices/user'

const ResetPwsAddress = ({ amountType, setStep, onData }) => {
  const { t } = useTranslation()
  // const { username } = useSelector(state => state.user)
  const [data, setData] = useState({
    address: '',
    amount: '',
    v_code: ''
  })
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(
      featchTransferWpPure({
        amount_type: amountType
      })
    )
      .then(res => {
        onData(res)
        setData(res)
      })
      .catch(console.warn)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [amountType, dispatch])
  return (
    <CenterFlex
      flexDirection="column"
      borderRadius="8px"
      padding="10px"
      boxShadow="0 0 12px 0 #cfdff0"
      bg="#fff"
      mt="10px"
    >
      <Text color="#ff3636" fontSize="12px" mt="15px">
        {t('请使用您绑定的地址')}
      </Text>
      <Text color="#ff3636" fontSize="12px" mt="15px">
        <Text color="active" fontSize="12px">
          {data.user_address}
        </Text>
        {t('向以下地址转账')}
      </Text>
      <CenterFlex mt="10px" height="auto">
        <Text color="active" fontSize="20px">
          {data.amount}
        </Text>
        <Text color="#575e71" fontSize="20px" ml="5px">
          TRX
        </Text>
        <Img
          src={require('assets/icons/copy.png')}
          width="12px"
          height="auto"
          style={{ marginLeft: 8 }}
          onClick={() => {
            copyTextToClipboard(data.amount)
            Toast.success(t('复制成功'), 5)
          }}
        />
      </CenterFlex>
      <CenterFlex mt="10px" height="160px">
        {data?.address && <QRCodeSVG value={data?.address} size={160} />}
      </CenterFlex>
      <BetweenFlex
        bg="#f6f9fe"
        borderRadius="8px"
        height="38px"
        padding="0 10px"
        mt="15px"
      >
        <Text color="#6476a0" fontSize="12px">
          {data.address}
        </Text>
        <Img
          src={require('assets/icons/copy.png')}
          width="12px"
          height="auto"
          onClick={() => {
            copyTextToClipboard(data.address)
            Toast.success(t('复制成功，只支持TRX，请不要转账USDT'), 5)
          }}
        />
      </BetweenFlex>

      <CenterFlex
        bg="active"
        height="40px"
        borderRadius="8px"
        mt="15px"
        width="109px"
      >
        <Button
          color="white"
          width="100%"
          height="100%"
          fontSize="14px"
          fontWeight="bold"
          type="button"
          onClick={() => {
            dispatch(
              checkTransferAdressPure({
                amount_type: amountType
              })
            )
              .then(res => {
                setStep && setStep('form')
              })
              .catch(err => {
                Toast.fail(err.message, 2)
              })
          }}
        >
          {t('我已转账')}
        </Button>
      </CenterFlex>
      <HelpServer mt="10px" />
    </CenterFlex>
  )
}

export default ResetPwsAddress
