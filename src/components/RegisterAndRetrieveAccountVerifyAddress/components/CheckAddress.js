import React from 'react'
import { Toast } from 'antd-mobile'
import { useTranslation } from 'react-i18next'
import { useDispatch } from 'react-redux'
import { QRCodeSVG } from 'qrcode.react'
import { copyTextToClipboard } from 'utils'
import { CenterFlex, BetweenFlex, Text, Button, Img } from 'components/El'
import { checkTransferVucherByAddress } from 'slices/user'

const CheckAddress = ({ extra, fetchCallback }) => {
  const { amount_type, trans_type, address, data } = extra
  const { t } = useTranslation()
  const dispatch = useDispatch()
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
        {t('请使用您绑定的地址，向以下地址转帐')}
      </Text>
      <CenterFlex mt="10px" height="auto">
        <Text color="active" fontSize="20px">
          {data?.amount}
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
            copyTextToClipboard(data?.amount)
            Toast.success(t('复制成功'), 2)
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
          {data?.address}
        </Text>
        <Img
          src={require('assets/icons/copy.png')}
          width="12px"
          height="auto"
          onClick={() => {
            copyTextToClipboard(data?.address)
            // Toast.success(t('复制成功，只支持TRX，请不要转账USDT'), 5)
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
              checkTransferVucherByAddress({
                address,
                amount_type,
                trans_type
              })
            )
              .then(res => {
                fetchCallback && fetchCallback('success', res)
              })
              .catch(err => {
                Toast.fail(err?.message, 2)
                fetchCallback && fetchCallback('fail', err)
              })
          }}
        >
          {t('我已转账')}
        </Button>
      </CenterFlex>
    </CenterFlex>
  )
}
export default CheckAddress
