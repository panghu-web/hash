import React, { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useSelector, useDispatch } from 'react-redux'
import { StartFlex, BetweenFlex, Text, Img } from 'components/El'
import CurrencyIcon from 'components/CurrencyIcon'
import { CURRENCY_BALANCE } from 'enum'
import { copyTextToClipboard } from 'utils'
import { fetchBopayInfo, fetchPostBopayBuyUrl } from 'slices/recharge'
import { Toast } from 'antd-mobile'

export default props => {
  const { t } = useTranslation()
  const { channel } = props
  const { account } = useSelector(state => state.user)
  const { currency } = useSelector(state => state.wallet)
  const balance = account?.[CURRENCY_BALANCE?.[currency]] || '0.00'
  const isBopay = channel?.name === 'bopay'
  const { bopayData } = useSelector(state => state.recharge)
  const dispatch = useDispatch()
  useEffect(() => {
    if (isBopay) {
      dispatch(fetchBopayInfo()).catch(
        error => error && Toast.fail(error.message, 1.5)
      )
      dispatch(fetchPostBopayBuyUrl()).catch(
        error => error && Toast.fail(error.message, 1.5)
      )
    }
  }, [isBopay, dispatch])
  return (
    <StartFlex
      height="auto"
      flexDirection="column"
      borderBottom="1px solid #f6f9fe"
    >
      <BetweenFlex height="auto" pb="10px">
        <StartFlex alignItems="flex-start" width="auto" flexDirection="column">
          <Text color="#909fbb" fontSize="12px">
            {t('当前持有')}CNY{t('余额')}
          </Text>
          <StartFlex height="16px" mt="5px">
            <CurrencyIcon />
            <Text color="#575e71" fontSize="16px" ml="5px" lineHeight="16px">
              {balance}
            </Text>
          </StartFlex>
        </StartFlex>
        {isBopay && (
          <StartFlex alignItems="flex-end" width="auto" flexDirection="column">
            <Text color="#909fbb" fontSize="12px">
              BOB{t('钱包余额')}
            </Text>
            <StartFlex
              height="16px"
              mt="5px"
              alignItems="flex-end"
              width="auto"
            >
              <CurrencyIcon type={channel?.name} />
              <Text color="#575e71" fontSize="16px" ml="5px" lineHeight="16px">
                {bopayData.balance}
              </Text>
            </StartFlex>
          </StartFlex>
        )}
      </BetweenFlex>
      {isBopay && (
        <BetweenFlex height="auto" mt="5px" pb="10px">
          <Text fontSize="12px" color="#333">
            {t('钱包地址')}
          </Text>
          <StartFlex
            width="auto"
            onClick={() => {
              copyTextToClipboard(bopayData.address)
              Toast.success('复制成功', 2)
            }}
          >
            <Text fontSize="12px" color="#909fbb" mr="4px">
              {bopayData.address}
            </Text>
            <Img
              src={require('assets/agent/copy.png')}
              width="12px"
              height="auto"
            />
          </StartFlex>
        </BetweenFlex>
      )}
    </StartFlex>
  )
}
