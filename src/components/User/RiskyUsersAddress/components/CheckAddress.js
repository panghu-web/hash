import React, { useState } from 'react'
// import styled from 'styled-components'
import { Toast } from 'antd-mobile'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { useDispatch } from 'react-redux'
import { QRCodeSVG } from 'qrcode.react'
import { copyTextToClipboard } from 'utils'
import { setShowModal } from 'slices/ui'
import { CenterFlex, BetweenFlex, Text, Button, Img } from 'components/El'
import { checkTransferAdress, checkTransferVerifyAddress } from 'slices/user'

const CheckAddress = ({
  type,
  data,
  amountType,
  withdrawal,
  trcAddress,
  password,
  onChange,
  isBindAddressCheck,
  isNewRegisterAndNoAddress
}) => {
  const { t } = useTranslation()
  const { username } = useSelector(state => state.user)
  const dispatch = useDispatch()
  const [loading, setLoading] = useState(false)

  const handleCheckAddress = () => {
    setLoading(true)
    if (!isBindAddressCheck) {
      // 已经绑定过地址
      dispatch(
        checkTransferAdress({
          username: username,
          p_type: type,
          amount_type: amountType,
          trans_type: withdrawal ? 'withdrawal_cny' : 'dangerous'
        })
      )
        .then(res => {
          setLoading(false)
          if (withdrawal) {
            if (amountType === 'large') {
              Toast.success(t(`已提交，${data.amount}TRX已存入您的钱包余额`), 2)
            } else {
              Toast.success(t('已提交'), 2)
            }
          }
          onChange && onChange('success', res?.data?.transaction_success_key)
        })
        .catch(err => {
          setLoading(false)
          if (withdrawal) {
            Toast.fail(err.message, 2)
            onChange && onChange('fail')
          } else {
            onChange && onChange('fail')
          }
        })
    } else {
      dispatch(
        checkTransferVerifyAddress({
          address: trcAddress,
          amount_type: amountType,
          wp_password: password,
          trans_type: 'verify_address'
        })
      )
        .then(res => {
          setLoading(false)
          onChange && onChange('checkedSuccess')
        })
        .catch(err => {
          setLoading(false)
          if (err?.code === 40039) {
            dispatch(setShowModal({ type: 'Code40039Modal' }))
          } else if (
            err?.code === 40000 &&
            err?.message === '请检查钱包地址是否正确'
          ) {
            dispatch(
              setShowModal({
                type: 'Authentication',
                extra: { type: 'FORMAT' }
              })
            )
          } else {
            Toast.fail(err?.message || '校验失败', 2)
          }
        })
    }
  }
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
        {t(
          type === 'recharge'
            ? '请使用您首次充值的TRC20地址，向以下地址转账'
            : '请使用您绑定的TRC20地址，向以下地址转账'
        )}
      </Text>
      {/* <Text color="#ff3636" fontSize="12px" mt="15px">
        <Text color="active" fontSize="12px">
          {data.user_address}
        </Text>
        {t('向以下地址转账')}
      </Text> */}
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
            // Toast.success(t('复制成功，只支持TRX，请不要转账USDT'), 5)
          }}
        />
      </BetweenFlex>
      <CenterFlex height="auto">
        {trcAddress && (
          <CenterFlex
            bg="#e1f1ff"
            height="40px"
            borderRadius="8px"
            mt="15px"
            mr="5px"
            width="109px"
          >
            <Button
              color="active"
              width="100%"
              height="100%"
              fontSize="14px"
              fontWeight="bold"
              type="button"
              disabled={loading}
              onClick={() => {
                dispatch(
                  setShowModal({
                    type: 'UnBindingAddress',
                    extra: {
                      values: {
                        address: trcAddress || '',
                        wp_password: password || ''
                      },
                      isNewRegisterAndNoAddress
                    }
                  })
                )
              }}
            >
              {t('无法验证')}?
            </Button>
          </CenterFlex>
        )}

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
            disabled={loading}
            onClick={handleCheckAddress}
          >
            {t('我已转账')}
          </Button>
        </CenterFlex>
      </CenterFlex>
    </CenterFlex>
  )
}

export default CheckAddress
