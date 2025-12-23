import React, { useRef } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import Countdown from 'react-countdown'
import {
  Flex,
  StartFlex,
  CenterFlex,
  BetweenFlex,
  Text,
  Img
} from 'components/El'

const supportIcon = require('assets/icons/support.png')
const unsupportedIcon = require('assets/icons/unsupported.png')
const wallets = [
  {
    name: 'imToken',
    link: 'https://token.im/',
    logo: require('assets/wallet/logo/imToken.png')
  },
  {
    name: '欧易WEB3.0',
    link: 'https://www.okx.com/',
    logo: require('assets/wallet/logo/okx.png')
  },
  {
    name: 'Tronlink',
    link: 'https://www.tronlink.org/',
    logo: require('assets/wallet/logo/tronlink.png')
  },
  {
    name: 'Ownbit',
    link: 'https://ownbit.io/zh/bitcoin-multisig-wallet/',
    logo: require('assets/wallet/logo/ownbit.png')
  },
  {
    name: 'Trust',
    link: 'https://web3-trusthk.org/',
    logo: require('assets/wallet/logo/trust.png')
  },
  {
    name: '比特派',
    link: 'https://bitpie.com/',
    logo: require('assets/wallet/logo/bitpie.png')
  },
  {
    name: 'TokenPocket',
    link: 'https://www.tokenpocket.pro',
    logo: require('assets/wallet/logo/tokenPocket.png')
  },
  {
    name: 'Ledger',
    link: 'https://www.ledger.com/',
    logo: require('assets/wallet/logo/ledger.png')
  },
  {
    name: 'Metamask',
    link: 'https://metamask.io/zh-CN/',
    logo: require('assets/wallet/logo/metamask.png')
  }
]

const unWallets = [
  {
    name: '火币',
    link: '',
    logo: require('assets/wallet/logo/hb.png')
  },
  {
    name: '欧易',
    link: '',
    logo: require('assets/wallet/logo/okx.png')
  },
  {
    name: '币安',
    link: '',
    logo: require('assets/wallet/logo/bian.png')
  },
  {
    name: 'Upbit',
    link: '',
    logo: require('assets/wallet/logo/upbit.png')
  },
  {
    name: 'Bybit',
    link: '',
    logo: require('assets/wallet/logo/bybit.png')
  },
  {
    name: 'Kraken',
    link: '',
    logo: require('assets/wallet/logo/kraken.png')
  },
  {
    name: 'OKpay',
    link: '',
    logo: require('assets/wallet/logo/oKpay.png')
  },
  {
    name: 'Gate.io',
    link: '',
    logo: require('assets/wallet/logo/gateio.png')
  },
  {
    name: 'Bitfinex',
    link: '',
    logo: require('assets/wallet/logo/bitfinex.png')
  }
]

const ScrollView = styled(Flex)`
  flex-direction: column;
  height: auto;
  max-height: 60vh;
  overflow-y: auto;
  overflow-x: hidden;
`

const ListBox = styled(BetweenFlex)`
  flex-wrap: wrap;
  height: auto;
  margin-top: 10px;
`
const ListItem = styled(CenterFlex)`
  width: 32.6%;
  height: 36px;
  margin-bottom: 5px;
  border-radius: 8px;
  background-color: #f6f9fe;
`

const ListContent = ({ wallets }) => {
  const { t } = useTranslation()
  return (
    <ListBox height="auto">
      {wallets.map((wallet, index) => (
        <ListItem
          key={index.toString()}
          onClick={() => {
            if (wallet.link) {
              window._open(wallet.link, '_blank')
            }
          }}
        >
          <Img src={wallet.logo} width="20px" height="20px" />
          <Text color="#575e71" fontSize="12px" lineHeight="20px" ml="3px">
            {t(wallet.name)}
          </Text>
        </ListItem>
      ))}
    </ListBox>
  )
}

const ButtonContent = ({ extra, hideClick }) => {
  const { t } = useTranslation()
  const timeCount = useRef(5000)
  return (
    <CenterFlex height="40px" mt="10px">
      {/* <CenterFlex
        color="active"
        fontSize="14px"
        bg="#e1f1ff"
        borderRadius="8px"
        width="48%"
        onClick={hideClick}
      >
        {t('返回验证')}
      </CenterFlex> */}
      <Countdown
        date={Date.now() + timeCount.current}
        onComplete={() => {}}
        renderer={time => {
          const { seconds } = time
          return (
            <CenterFlex
              fontSize="14px"
              bg={seconds > 0 ? '#e1f1ff' : 'active'}
              borderRadius="8px"
              width={'48%'}
              onClick={() => {
                if (seconds > 0) return
                timeCount.current = 0
                hideClick()
              }}
            >
              <Text color={seconds > 0 ? 'active' : '#fff'} fontSize="14px">
                {seconds > 0 ? t(`我已知晓(${seconds}秒)`) : t('我已知晓')}
              </Text>
            </CenterFlex>
          )
        }}
      />
    </CenterFlex>
  )
}

const UnBindingAddressContent = props => {
  const { t } = useTranslation()
  return (
    <>
      <Flex height="auto">
        <Text color="#575e71" fontSize="13px" lineHeight="18px">
          {t('使用去中心化冷钱包地址才能后续用于验证，')}
          <Text color="#ff3636" fontSize="13px" lineHeight="18px">
            {t('交易所热钱包无法进行验证')}
          </Text>
        </Text>
      </Flex>
      <ScrollView>
        <Flex height="auto" mt="5px">
          <Img src={supportIcon} width="16px" height="16px" />
          <Text color="#575e71" fontSize="13px" lineHeight="16px" ml="4px">
            {t('本站支持绑定但不限于以下类型的TRC20协议钱包地址：')}
          </Text>
        </Flex>
        <ListContent wallets={wallets} />
        <Flex height="auto" mt="5px">
          <Img src={unsupportedIcon} width="16px" height="16px" />
          <Text color="#ff3636" fontSize="13px" lineHeight="16px" ml="4px">
            {t('本站不支持绑定绑定如下交易所类型的TRC20协议钱包地址：')}
          </Text>
        </Flex>
        <ListContent wallets={unWallets} {...props} />
      </ScrollView>
    </>
  )
}

const MustReadTransferModalContent = props => {
  return (
    <StartFlex flexDirection="column" bg="#fff" padding="16px">
      <UnBindingAddressContent {...props} />
      <ButtonContent {...props} />
    </StartFlex>
  )
}

export default MustReadTransferModalContent
