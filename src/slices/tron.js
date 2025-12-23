import { createSlice } from '@reduxjs/toolkit'
import request from '../utils/request'
import dappConfig from 'dapp/config'
import store from '../store'
// import TronWeb from 'tronweb'
// import CONFIG from 'config'
// const CONTRACT_ADDRESS = 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t'

const initialState = {
  loading: false,
  error: null,
  data: [],
  transBalance:{},
  reserve: 0, //备用金
  prizePool: 0, //奖池
  list: [
    {
      balance: 0,
      trx_balance: 0
    },
    {
      balance: 0,
      trx_balance: 0
    },
    {
      balance: 0,
      trx_balance: 0
    },
    {
      balance: 0,
      trx_balance: 0
    },
    {
      balance: 0,
      trx_balance: 0
    },
    {
      balance: 0,
      trx_balance: 0
    },
    {
      balance: 0,
      trx_balance: 0
    },
    {
      balance: 0,
      trx_balance: 0
    }
  ],
  IS_DAPP: false, //识别当前环境是否为 Dapp
  dapp_state: {
    address: '',
    trx_balance: 0,
    balance: 0,
    pass_amount: 0
  }
}

const s = createSlice({
  name: 'tron',
  initialState,
  reducers: {
    isLoading: (state, action) => {
      state.loading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
    },
    clearError: (state, action) => {
      state.error = null
    },
    setReserve: (state, action) => {
      state.reserve = action.payload.balance
    },
    setPrizePool: (state, action) => {
      state.prizePool = action.payload.balance
    },
    setDapp: (state, action) => {
      state.IS_DAPP = action.payload
    },
    setDappState: (state, action) => {
      const { address, trx_balance, balance, pass_amount } = action.payload
      state.dapp_state.address = address || ''
      state.dapp_state.trx_balance = trx_balance
      state.dapp_state.balance = balance
      state.dapp_state.pass_amount = pass_amount
    },
    setList: (state, action) => {
      const { index, value, type } = action.payload
      state.list[index][type] = value
    },
    setTransBalance: (state, action) => {
      state.transBalance = action.payload || {}
    },
  }
})
const { actions, reducer } = s
export default reducer
export const {
  isLoading,
  setError,
  clearError,
  setReserve,
  setPrizePool,
  setDapp,
  setDappState,
  setList,
  setTransBalance
} = actions

// export const fetchReserve = (isKeepDecimals = false) => {
//   getBalance(CONFIG.reserve_address, setReserve, isKeepDecimals)
// }
// export const fetchPrizePool = (isKeepDecimals = false) => {
//   getBalance(CONFIG.prize_pool_address, setPrizePool, isKeepDecimals)
// }

// const fullNode = 'https://api.trongrid.io'
// const solidityNode = 'https://api.trongrid.io'
// const eventServer = 'https://api.trongrid.io'
// const balanceTronWeb = new TronWeb({ fullNode, solidityNode, eventServer })
// balanceTronWeb.setHeader({
//   'TRON-PRO-API-KEY': '61bd0d62-6f1a-4616-8281-82692de3916e'
// })
// balanceTronWeb.setAddress(CONTRACT_ADDRESS)

//获取 USDT 余额
// export const getBalance = async (address, reducer, isKeepDecimals) => {
//   try {
//     const contract = await balanceTronWeb.contract().at(CONTRACT_ADDRESS)
//     const result = await contract.balanceOf(address).call()
//     const balance = isKeepDecimals
//       ? Number(result) / 1000000
//       : Math.floor(Number(result) / 1000000)
//     if (balance && reducer) {
//       const { dispatch } = store
//       dispatch(
//         reducer({
//           balance
//         })
//       )
//     }
//   } catch (error) {
//     console.error(error)
//   }
// }

// export const getAddressBalance = async (address, i) => {
//   let balance = 0
//   if (!address) {
//     return
//   }
//   try {
//     const contract = await balanceTronWeb.contract().at(CONTRACT_ADDRESS)
//     const result = await contract.balanceOf(address).call()
//     balance = Number(result) / 1000000
//   } catch (error) {
//     console.error(error)
//     setTimeout(() => {
//       getAddressBalance(address, i)
//     }, 20000)
//   }
//   const { dispatch } = store
//   if (balance > 0) {
//     dispatch(
//       setList({
//         index: i,
//         value: balance,
//         type: 'balance'
//       })
//     )
//   }
// }
// export const getAddressTrxBalance = async (address, i) => {
//   let balance = 0
//   if (!address) {
//     return
//   }
//   try {
//     const result = await balanceTronWeb.trx.getBalance(address)
//     balance = Number(result) / 1000000
//   } catch (error) {
//     console.error(error)
//     setTimeout(() => {
//       getAddressTrxBalance(address, i)
//     }, 20000)
//   }
//   const { dispatch } = store
//   if (balance > 0) {
//     dispatch(
//       setList({
//         index: i,
//         value: balance,
//         type: 'trx_balance'
//       })
//     )
//   }
// }
// export const fetchListData = list => {
//   list.forEach((s, i) => {
//     setTimeout(() => {
//       getAddressBalance(s.address, i)
//       getAddressTrxBalance(s.address, i)
//     }, i * 600)
//   })
// }

export function fetchTransBalance(data = {}) {
  return request({
    url: '/api/wallets/v2/trans_balance',
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError,
    dataLoaded: setTransBalance
  })
}

export const fetchListData = list => {
  list.forEach((s, i) => {
    // setTimeout(() => {
    const t = () => {
      fetchWalletsBalance(s.address, i)
    }
    // }, i * 200)
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(t)
    } else {
      setTimeout(t, i * 200)
    }
  })
}

export function fetchOutTotal(data = {}) {
  return request({
    url: '/api/wallets/transactions_out',
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError
  })
}

export const fetchWalletsBalance = async (address, i) => {
  const { dispatch } = store
  try {
    const res = await dispatch(
      request({
        url: '/api/wallets/balance',
        isLoading,
        options: {
          body: { address },
          method: 'POST'
        }
      })
    )
    dispatch(
      setList({
        index: i,
        value: res.trc20,
        type: 'balance'
      })
    )
    dispatch(
      setList({
        index: i,
        value: res.trx,
        type: 'trx_balance'
      })
    )
  } catch (error) {
    console.warn(error)
  }
}
class NBGameContract {
  address
  chain
  _contract
  // defaultOptions = { feeLimit: 1000000 };
  defaultOptions = {}

  constructor(address, chain) {
    this.address = address
    this.chain = chain
  }

  async getBalance() {
    console.debug(`trigger contract method: getBalance`)
    return await this._contract.balanceOf().call()
  }

  async transfer(txid, gid, values) {
    console.debug(`trigger contract method: transfer`)
    return await this._contract
      .transfer(txid, gid, values)
      .send(this.defaultOptions)
  }

  on(event, handler) {
    console.debug(`added contract event listener ${event}`)
    return this._contract[event]().watch(handler)
  }

  async setup() {
    this.chain.setAddress(this.address)
    this._contract = await this.chain.contract().at(this.address)
    return this
  }
}

export class Tron {
  config
  contract
  tokenContract

  constructor(config) {
    this.config = config
  }

  // 等待 TronWeb 加载完成
  waitReady() {
    return new Promise((resolve, reject) => {
      let attempts = 0,
        maxAttempts = 100
      const checkTron = () => {
        if (window.tronWeb) {
          resolve(true)
          return
        }
        attempts++
        if (attempts >= maxAttempts) {
          reject(false)
          return
        }
        console.log(`tronweb not ready yet, tried ${attempts} times`)
        setTimeout(checkTron, 100)
      }
      checkTron()
    })
  }

  // 请求连接钱包
  async requestConnectWallet() {
    const tronLink = window.tronLink
    if (tronLink !== undefined) {
      return await tronLink.request({ method: 'tron_requestAccounts' })
    }
  }

  async onLoaded() {
    let connectWalletStatus = false
    try {
      connectWalletStatus = await this.requestConnectWallet()
    } catch (error) {
      console.error(`request connect to wallet failed: ${error}`)
    }
    if (connectWalletStatus && connectWalletStatus.code === 200) {
      return true
    } else {
      return false
    }
  }

  // TronWeb 是否加载成功
  isReady() {
    return window.tronWeb !== undefined
  }

  // 获取游戏合约地址
  getContractAddress() {
    return this.config.contract.NBGame
  }

  //获取当前dapp链接的钱包地址 用户的钱包地址
  getUserAddress() {
    return window.tronWeb.defaultAddress.base58
  }

  async init() {
    let isWaitReady = false
    try {
      isWaitReady = await this.waitReady()
    } catch (error) {
      console.error(error)
    }
    let isConnectSuc = false
    if (isWaitReady) {
      isConnectSuc = await this.onLoaded()
    }

    const { dispatch } = store
    dispatch(setDapp(isConnectSuc))

    if (isConnectSuc) {
      // this.contract = await this.getContract()
      window.tronWeb.setAddress(this.config.contract.USDT)
      this.tokenContract = await window.tronWeb
        .contract()
        .at(this.config.contract.USDT)
      dispatch(
        setDappState({
          address: this.getUserAddress(),
          trx_balance: (await this.getTRXBalance()) / 1000000,
          balance: (await this.getUSDTBalance()) / 1000000,
          pass_amount: (await this.allowance()) / 1000000
        })
      )
    }
  }

  // 触发智能合约
  async getContract() {
    const contract = new NBGameContract(
      this.getContractAddress(),
      window.tronWeb
    )
    return await contract.setup()
  }

  // 获取USDT余额
  async getUSDTBalance() {
    const result = await this.tokenContract
      .balanceOf(this.getUserAddress())
      .call()
    return Number(result)
  }

  // 获取TRX余额
  async getTRXBalance() {
    return await window.tronWeb.trx.getBalance(this.getUserAddress())
  }

  // TRX转账
  async trxTransfer(
    inputValue = 1, //转入金额
    toAddress = 'TBLCmQRiPFti8ftrJqVYSggCMHJobVrtUM' //将要转入的游戏地址
  ) {
    //amount，单位转换为为sun 1trx = 1000000sun
    const amount = 1000000 * inputValue
    //创建一个未签名的TRX转账交易
    const tradeobj = await window.tronWeb.transactionBuilder.sendTrx(
      toAddress,
      amount,
      this.getUserAddress()
    )
    //签名
    const signedtxn = await window.tronWeb.trx.sign(tradeobj)
    //广播
    const receipt = await window.tronWeb.trx.sendRawTransaction(signedtxn)
    console.log(receipt)
  }
  //USDT授权额度
  async approve(
    inputValue = 100,
    address = 'TBLCmQRiPFti8ftrJqVYSggCMHJobVrtUM'
  ) {
    const amount = 1000000 * inputValue
    const result = await this.tokenContract
      .approve(address, amount)
      .send({ feeLimit: 100000000 })
    console.log(result)
  }
  //USDT授权额度余额查询
  async allowance(address = 'TBLCmQRiPFti8ftrJqVYSggCMHJobVrtUM') {
    const result = await this.tokenContract
      .allowance(this.getUserAddress(), address)
      .call()
    return Number(result)
  }
  //USDT转账
  async transfer(
    inputValue = 100,
    address = 'TBLCmQRiPFti8ftrJqVYSggCMHJobVrtUM'
  ) {
    const amount = 1000000 * inputValue
    try {
      let result = await this.tokenContract
        .transfer(address, amount)
        .send({})
        .then(output => {
          console.log('- Output:', output, '\n')
        })
      console.log('result: ', result)
    } catch (error) {
      console.error('trigger smart contract error', error)
    }
  }
  // 下注
  async bet(gid, values) {
    // TODO: txid 需要与后端通信获取
    const id = Date.now() // FIXME: hardcode
    return await this.contract?.transfer(id, gid, values)
  }

  // 修改通证转账限额
  async approveAllowance(value) {
    return await this.tokenContract
      .approve(this.config.contract.NBGame, value)
      .send()
  }

  // 查询剩余通证转账限额
  async getAllowance() {
    return await this.tokenContract
      .allowance(this.getUserAddress(), this.config.contract.NBGame)
      .call()
  }

  async getBlockHashByTransaction(txid) {
    const info = await window.tronWeb.trx.getTransactionInfo(txid)
    return await this.getBlockHashByBlockNumber(info['blockNumber'])
  }

  async getBlockHashByBlockNumber(blockNumer) {
    const data = await window.tronWeb.trx.getBlock(blockNumer)
    return data.blockID
  }

  // 监听合约事件
  onContractEvent(event, handler) {
    this.contract.on(event, handler)
  }
}

export const tron = new Tron(dappConfig)