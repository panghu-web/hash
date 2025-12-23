export default {
  chain: {
    fullNode: process.env.REACT_APP_CHAIN_FULL_NODE,
    solidityNode: process.env.REACT_APP_CHAIN_SOLIDITY_NODE
    // eventServer: process.env.REACT_APP_CHAIN_EVENT_NODE
  },
  contract: {
    USDT: process.env.REACT_APP_CONTRACT_TETHER,
    NBGame: process.env.REACT_APP_CONTRACT_NBGAME
  }
}
