/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import { fetchWallets, myWallet } from 'slices/wallet'
import { compose } from 'redux'
import { connect } from 'react-redux'
import withData from 'hoc/withData'
import { wallet as wallets } from 'data/wallet'
const mapStateToProps = ({ wallet }) => {
  return {
    options: [{ label: '我的钱包', value: '', balance: wallet.balance }].concat(
      myWallet(wallet)
        .filter(({ live }) => live)
        .map(({ platform, balance }) => ({
          label: wallets.filter(x => x.platform === platform)[0].name,
          value: platform,
          balance
        }))
    )
  }
}

const mapDispatchToProps = dispatch => ({
  fetchWallets: () => dispatch(fetchWallets())
})

export const withWallet = compose(
  withData({ action: fetchWallets }),
  connect(mapStateToProps, mapDispatchToProps)
)

export default withWallet
