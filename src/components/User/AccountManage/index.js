import React, { useEffect } from 'react'
import styled from 'styled-components'
import { Flex, CenterFlex, BetweenFlex, StartFlex, Text } from 'components/El'
import Icon from 'components/IconFont'
import Icon2 from 'components/IconFont2'
import CurrencyIcon from 'components/CurrencyIcon'
import { Header } from 'components/Header'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import { navigate } from '@reach/router'
import { removeLocalCache } from 'utils'
import useCheckBinding from 'hooks/useCheckBinding'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  width: 100%;
  padding: 44px 0 60px;
  overflow: hidden;
  background: #f6f9fe;
`

export default () => {
  const { t } = useTranslation()
  // const dispatch = useDispatch()
  const { address } = useSelector(state => state.user)
  const { cards = [] } = useSelector(state => state.cards)
  const address_confirmed = Boolean(address)
  const kkpay_confirmed =
    cards.find(i => i.name === 'kkpay')?.confirmed || false
  const bopay_confirmed =
    cards.find(i => i.name === 'bopay')?.confirmed || false
  const alipay_confirmed =
    cards.find(i => i.name === 'alipay')?.confirmed || false
  // const okpay_confirmed =
  //   cards.find(i => i.name === 'okpay')?.confirmed || false
  const bank_confirmed =
    cards.find(i => i.name === 'bank')?.confirmed || false 
  const { handleCheckBindingWp } = useCheckBinding()
  // const { cards_confirmed, notBoundCount } = useSelector(state => state.cards)
  const data = [
    {
      path: '/user/accountForm',
      label: 'TRC20地址',
      tip: address_confirmed ? 'icon-wc' : 'icon-wwc',
      confirmed: address_confirmed,
      accountName: 'TRC20'
    },
    {
      path: '/user/accountForm',
      label: '银行卡',
      tip: bank_confirmed ? 'icon-wc' : 'icon-wwc',
      confirmed: bank_confirmed,
      accountName: 'bank'
    },
    {
      path: '/user/accountForm',
      label: 'K-Plus钱包',
      tip: kkpay_confirmed ? 'icon-wc' : 'icon-wwc',
      confirmed: kkpay_confirmed,
      accountName: 'kkpay'
    },
    {
      path: '/user/accountForm',
      label: '波币钱包',
      tip: bopay_confirmed ? 'icon-wc' : 'icon-wwc',
      confirmed: bopay_confirmed,
      accountName: 'bopay'
    },
    {
      path: '/user/accountForm',
      label: '支付宝',
      tip: alipay_confirmed ? 'icon-wc' : 'icon-wwc',
      confirmed: alipay_confirmed,
      accountName: 'alipay'
    },
    // {
    //   path: '/user/accountForm',
    //   label: 'okPay',
    //   tip: alipay_confirmed ? 'icon-wc' : 'icon-wwc',
    //   confirmed: okpay_confirmed,
    //   accountName: 'okpay'
    // }
  ]
  useEffect(() => {
    removeLocalCache('tfa_key')
  }, [])
  return (
    <Layout>
      <Header title={`${t('账户管理')}`} right={<CenterFlex width="20px" />} />
      <StartFlex flexDirection="column" height="auto">
        <StartFlex flexDirection="column" padding="15px" height="auto">
          {data.map((s, i) => {
            return (
              <BetweenFlex
                mb="10px"
                padding="12px 16px"
                borderRadius="8px"
                bg="#fff"
                boxShadow="0 0 12px 0 #cfdff0"
                key={i.toString()}
                onClick={() => {
                  handleCheckBindingWp(() => {
                    if (s.handleClick) {
                      s.handleClick()
                    } else if (s.accountName) {
                      navigate(s.path, {
                        state: { accountName: s.accountName }
                      })
                    } else {
                      navigate(s.path)
                    }
                  })
                }}
              >
                {/* <Img src={s.icon} width="24px" height="auto" /> */}
                <CurrencyIcon type={s.accountName} width="16px" height="16px" />
                <BetweenFlex ml="8px">
                  <Flex flexDirection="column" width="auto">
                    <Text color="#575e71" fontSize="14px">
                      {t(s.label)}
                    </Text>
                  </Flex>
                  <StartFlex width="auto">
                    {Boolean(s.num) && (
                      <CenterFlex
                        width="14px"
                        height="14px"
                        borderRadius="50%"
                        bg="#ff3636"
                        color="#fff"
                        fontSize="10px"
                        mr="8px"
                      >
                        {s.num}
                      </CenterFlex>
                    )}
                    {s.tip && (
                      <Icon2
                        className={s.tip}
                        color={s.confirmed ? '#24b3a2' : '#ff3636'}
                        fontSize={'14px'}
                        mr="8px"
                      />
                    )}
                    <Icon
                      className={'icon-fanhui'}
                      color="#aab7cf"
                      style={{ fontSize: '10px', transform: 'rotate(180deg)' }}
                    />
                  </StartFlex>
                </BetweenFlex>
              </BetweenFlex>
            )
          })}
        </StartFlex>
      </StartFlex>
    </Layout>
  )
}
