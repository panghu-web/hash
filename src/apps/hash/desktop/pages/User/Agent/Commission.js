import React, { useState } from 'react'
import styled from 'styled-components'
import { useSelector } from 'react-redux'
import { navigate } from '@reach/router'
import { useTranslation } from 'react-i18next'
import { CenterFlex, BetweenFlex, StartFlex, Text, Img } from 'components/El'
import { CURRENCY_C_FLOW_BALANCE } from 'enum'
import CurrencyIcon from 'components/CurrencyIcon'
import Transfer from '../Transfer'
import CommisionExchangeModal from '../../../../../../components/Exchange/Commision'
import useStartBehavior from 'hooks/useStartBehavior'

const Layout = styled.div`
  box-sizing: border-box;
  position: relative;
  padding: 10px 10px 40px;
`
const Buttons = styled(CenterFlex)`
  width: 31%;
  height: 40px;
  border-radius: 8px;
  color: #fff;
  font-size: 14px;
  background-image: linear-gradient(to bottom, #f66 50%, #d43030);
`
const My = ({ setShowBalanceModal, setShowCommisionModal }) => {
  const { t } = useTranslation()
  const { account_c } = useSelector(state => state.user)

  const { startTransfer, startWithdrawToWallet } = useStartBehavior()

  return (
    <StartFlex
      flexDirection="column"
      height="auto"
      bg="#f6f9fe"
      padding="10px 15px"
      borderRadius="8px"
      mt="10px"
    >
      <BetweenFlex height="auto">
        <StartFlex width="auto">
          <Text color="#909fbb" fontSize="14px" mr="3px">
            {t('可领佣金')}
          </Text>
        </StartFlex>
        <StartFlex
          width="auto"
          onClick={() => {
            navigate('/user/fund_details?tabIndex=withdrawal')
          }}
        >
          <Text color="active" fontSize="14px" mr="4px">
            {t('提现明细')}
          </Text>
          <Img
            src={require('assets/agent/arrow_right.png')}
            width="6px"
            height="auto"
          />
        </StartFlex>
      </BetweenFlex>
      <BetweenFlex height="46px">
        <Text
          color="#575e71"
          fontSize="30px"
          style={{ textAlign: 'center', width: '100%' }}
        >
          <CurrencyIcon
            style={{ marginRight: '5px' }}
            type={'USDT'}
            width="28px"
          />
          {account_c?.[CURRENCY_C_FLOW_BALANCE['0']] || '0.00'}
        </Text>
        <Text
          color="#575e71"
          fontSize="30px"
          style={{ textAlign: 'center', width: '100%' }}
        >
          <CurrencyIcon
            style={{ marginRight: '5px' }}
            type={'TRX'}
            width="28px"
          />
          {account_c?.[CURRENCY_C_FLOW_BALANCE['1']] || '0.00'}
        </Text>
        <Text
          color="#575e71"
          fontSize="30px"
          style={{ textAlign: 'center', width: '100%' }}
        >
          <CurrencyIcon
            style={{ marginRight: '5px' }}
            type={'CNY'}
            width="28px"
          />
          {account_c?.[CURRENCY_C_FLOW_BALANCE['3']] || '0.00'}
        </Text>
      </BetweenFlex>
      <BetweenFlex height="auto" mt="5px">
        <CenterFlex
          width="31%"
          height="40px"
          bg="#24b3a2"
          color="white"
          fontSize="14px"
          borderRadius="8px"
          onClick={() => {
            startTransfer()
          }}
        >
          {t('转为游戏余额')}
        </CenterFlex>
        <CenterFlex
          width="31%"
          height="40px"
          bg="active"
          color="white"
          fontSize="14px"
          borderRadius="8px"
          onClick={() => {
            startWithdrawToWallet()
          }}
        >
          {t('提现至钱包')}
        </CenterFlex>
        <Buttons
          onClick={() => {
            setShowCommisionModal(true)
          }}
        >
          {t('兑换')}
        </Buttons>
      </BetweenFlex>
    </StartFlex>
  )
}
const MyCommission = () => {
  const [showBalanceModal, setShowBalanceModal] = useState(false) //佣金转余额
  const [showCommisionModal, setShowCommisionModal] = useState(false) //佣金转余额
  return (
    <>
      <Layout>
        <My
          setShowBalanceModal={setShowBalanceModal}
          setShowCommisionModal={setShowCommisionModal}
        />
      </Layout>
      {showBalanceModal && (
        <Transfer
          showBalanceModal={showBalanceModal}
          setShowBalanceModal={setShowBalanceModal}
        />
      )}
      {showCommisionModal && (
        <CommisionExchangeModal
          show={showCommisionModal}
          setShow={setShowCommisionModal}
        />
      )}
    </>
  )
}
export default MyCommission
