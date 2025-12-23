import TronWeb from 'tronweb'
import config from './config'

export const mainchain = new TronWeb(config.chain)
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
    return await this._contract.getBalance().call()
  }

  async jackpotBalance() {
    console.debug(`trigger contract method: jackpotBalance`)
    return await this._contract.jackpotBalance().call()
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
    console.debug(`setup contract at: ${this.address}`)
    this._contract = await this.chain.contract().at(this.address)
    return this
  }
}

class Tron {
  config
  contract
  tokenContract

  constructor(config) {
    this.config = config
  }

  async init() {
    await this.waitReady()
    await this.onLoaded()

    //   this.contract = await this.getContract();
    //   this.tokenContract = await window.tronWeb.contract().at(this.config.contract.USDT);
    return true
  }

  // 检测钱包是否安装, 需要从钱包dapp浏览器打开，或浏览器安装 tronLink 插件
  hasWallet() {
    return window.tronLink !== undefined
  }

  // 请求连接钱包
  async requestConnectWallet() {
    const tronLink = window.tronLink
    if (tronLink !== undefined) {
      console.debug(`TronLink detected, send tron_requestAccounts`)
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
    // console.log(connectWalletStatus)
    if (connectWalletStatus && connectWalletStatus.code === 200) {
      return true
    } else {
      return false
    }
  }

  // 等待 TronWeb 加载完成
  waitReady() {
    console.debug('waitting for tronweb loaded.')
    return new Promise((resolve, reject) => {
      let attempts = 0,
        maxAttempts = 100
      const checkTron = () => {
        if (window.tronWeb) {
          console.debug('tronweb loadded')
          resolve(true)
          return
        }
        attempts++
        if (attempts >= maxAttempts) {
          console.warn('tronweb load failed, may be too slow?')
          reject(false)
          return
        }
        console.log(`tronweb not ready yet, tried ${attempts} times`)
        setTimeout(checkTron, 100)
      }
      checkTron()
    })
  }

  // TronWeb 是否加载成功
  isReady() {
    return window.tronWeb !== undefined
  }

  // 触发智能合约
  async getContract() {
    if (!this.isReady) {
      throw new Error('TronWeb not ready yet.')
    }
    const address = this.getContractAddress()
    const contract = new NBGameContract(address, window.tronWeb)
    console.debug(`setup contract at: ${address}`)
    return await contract.setup()
  }

  // 监听合约事件
  onContractEvent(event, handler) {
    this.contract.on(event, handler)
  }

  // 获取USDT代币金额
  async getUSDTBalance() {
    return await this.contract.getBalance()
  }

  // 获取 TRX 余额
  async getTRXBalance() {
    return await window.tronWeb?.trx.getBalance(this.getUserAddress())
  }

  // 获取奖池余额
  async getJackpotBalance() {
    return await this.contract.jackpotBalance()
  }

  // 获取游戏合约地址
  getContractAddress() {
    return this.config.contract.NBGame
  }

  // 下注
  async bet(gid, values) {
    // TODO: txid 需要与后端通信获取
    const id = Date.now() // FIXME: hardcode
    return await this.contract?.transfer(id, gid, values)
  }

  async getBlockHashByTransaction(txid) {
    const info = await window.tronWeb.trx.getTransactionInfo(txid)
    return await this.getBlockHashByBlockNumber(info['blockNumber'])
  }

  async getBlockHashByBlockNumber(blockNumer) {
    const data = await window.tronWeb.trx.getBlock(blockNumer)
    return data.blockID
  }

  //获取用户当前连接钱包地址
  getUserAddress() {
    return window.tronWeb.defaultAddress.base58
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
}

export default new Tron(config)
