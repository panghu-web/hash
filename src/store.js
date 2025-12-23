import { configureStore } from '@reduxjs/toolkit'
import { saveState, loadState } from './storage/localStorage'
import user from './slices/user'
import loading from './slices/loading'
import error from './slices/error'
import gameTransfer from './slices/gameTransfer'
import register from './slices/register'
import login from './slices/login'
import recharge from './slices/recharge'
import channel from './slices/channel'
import bets from './slices/bets'
import message from './slices/message'
import ui from './slices/ui'
import withdrawal from './slices/withdrawal'
import transfer from './slices/transfer'
import wallet from './slices/wallet'
import hash from './slices/hash'
import agent from './slices/agent'
import discount from './slices/discount'
import tron from './slices/tron'
import web from './slices/web'
import cards from './slices/cards'
import global from './slices/global'
import games from './slices/games'
import lottery from './slices/lottery'
import envelope from './slices/envelope'
import security from './slices/security'
import energy from './slices/energy'
import panel from './slices/panel'
const reducer = {
  lottery,
  wallet,
  ui,
  error,
  user,
  loading,
  login,
  gameTransfer,
  register,
  recharge,
  channel,
  message,
  bets,
  withdrawal,
  transfer,
  hash,
  agent,
  discount,
  tron,
  cards,
  web,
  global,
  games,
  envelope,
  security,
  energy,
  panel
}

const preloadedState = loadState()

const store = configureStore({
  reducer,
  preloadedState,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      immutableCheck: false,
      serializableCheck: false
    })
})

/*
 * 订阅store变化的事件，持久化 store
 */
store.subscribe(() => {
  const {
    user,
    recharge,
    channel,
    cards,
    lottery,
    tron,
    games,
    agent /*, ui , tron */
  } = store.getState()
  saveState({
    user,
    recharge,
    channel,
    cards,
    lottery,
    tron,
    games,
    agent /*, ui, tron  */
  })
})

export default store
