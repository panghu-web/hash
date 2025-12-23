import React from 'react'
import { Router } from '@reach/router'
import WalletTutorial from './WalletTutorial'
import WhatIsBlockChainHash from './WhatIsBlockChainHash'
import OverseasID from './OverseasID'
import Graphics from './Graphics'
import WinningInquiryTutorial from './WinningInquiryTutorial'
import BuyVirtualCurrency from './BuyVirtualCurrency'
//新版
import Home from './Home' //帮助教程
import Recharge from './Recharge' //充值教程
import AddAddressBook from './AddAddressBook' //如何添加到地址簿教程
import CreateWallet from './CreateWallet' //创建钱包教程
import HowToPlay from './HowToPlay' //游戏玩法介绍
import RelatedSoftwareDownload from './RelatedSoftwareDownload'
import FiatTutorial from './FiatTutorial'

export default () => (
  <Router>
    <WalletTutorial path="wallet_tutorial" />
    <WhatIsBlockChainHash path="what_is_block_chain_hash" />
    <OverseasID path="overseas_id" />
    <RelatedSoftwareDownload path="related_software_download" />
    <HowToPlay path="howtoplay" />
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
