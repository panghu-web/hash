import React from 'react'
import { Router } from '@reach/router'
import WalletTutorial from './WalletTutorial'
import WhatIsBlockChainHash from './WhatIsBlockChainHash'
import OverseasID from './OverseasID'
import Graphics from './Graphics'
import WinningInquiryTutorial from './WinningInquiryTutorial'
import BuyVirtualCurrency from './BuyVirtualCurrency'
//新版
import Home from 'components/Help/Home' //帮助教程
import Recharge from 'components/Help/Recharge' //充值教程
import AddAddressBook from 'components/Help/AddAddressBook' //如何添加到地址簿教程
import CreateWallet from 'components/Help/CreateWallet' //创建钱包教程
import HowToPlay from 'components/Help/HowToPlay' //游戏玩法介绍
import HowtoBet from './HowtoBet' //游戏玩法介绍
import RelatedSoftwareDownload from 'components/Help/RelatedSoftwareDownload'
import FiatTutorial from 'components/Help/FiatTutorial'

export default () => (
  <Router>
    <WalletTutorial path="wallet_tutorial" />
    <WhatIsBlockChainHash path="what_is_block_chain_hash" />
    <OverseasID path="overseas_id" />
    <RelatedSoftwareDownload path="related_software_download" />
    <HowToPlay path="howtoplay" />
    <HowtoBet path="howtoBet" />
    <Graphics path="graphics" />
    <WinningInquiryTutorial path="winning_inquiry_tutorial" />
    <BuyVirtualCurrency path="buy_virtual_currency" />
    {/* 新版 */}
    <FiatTutorial path="fiat_tutorial" />
    <Recharge path="recharge" />
    <AddAddressBook path="add_address_book" />
    <CreateWallet path="create_wallet" />
    <Home path="home" />
  </Router>
)
