/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  theme: 'default',
  showHeader: true,
  showFooter: true,
  mask: false, // 遮早层
  sideMenu: false,
  widget: true,
  tip: false,
  path: '/',
  gameTransferMask: false,
  visible: false,
  successVisible: false,
  type: 'ident', // 需要显示的对话框内容
  extra: {},
  showGameTransferFlag: false,
  backVisible: false,
  vipVisible: false,
  uiLoading: false,
  copyAddressState: {
    visible: false
  },
  serviceState: {
    visible: false
  },
  errorModal: {
    visible: false,
    type: '',
    extra: {}
  }
}

const s = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setServiceState: (state, action) => {
      state.serviceState = action.payload
    },
    setCopyAddressState: (state, action) => {
      state.copyAddressState = action.payload
    },
    setTheme: (state, action) => {
      state.theme = action.payload
    },
    reset: (state, action) => {
      return initialState
    },
    setShowHeader: (state, action) => {
      state.showHeader = !state.showHeader
    },
    setShowFooter: (state, action) => {
      state.showFooter = action.payload
    },
    setPath: (state, action) => {
      state.path = action.payload
    },
    setMask: (state, action) => {
      state.mask = !state.mask
    },
    hideMask: (state, action) => {
      state.mask = false
    },
    showSideMenu: (state, action) => {
      state.sideMenu = true
    },
    hideSideMenu: (state, action) => {
      state.sideMenu = false
    },
    setWidget: (state, action) => {
      state.widget = !state.widget
    },
    setGameTransferMask: (state, action) => {
      state.gameTransferMask = !state.gameTransferMask
    },
    setVisible: (state, action) => {
      state.visible = action.payload
      state.type = ''
      state.extra = {}
      document.body.style.overflow = action.payload ? 'hidden' : 'auto'
    },
    setShowModal: (state, action) => {
      const { type, extra = {}, overlay = false } = action.payload
      if (overlay && state.visible) {
        // 如果是叠加显示且当前有主弹框，使用 errorModal 状态
        state.errorModal.visible = true
        state.errorModal.type = type
        state.errorModal.extra = extra
      } else {
        // 原有逻辑，替换主弹框（包括没有主弹框时的 overlay 弹框）
        state.visible = true
        state.type = type
        state.extra = extra
      }
      document.body.style.overflow = 'hidden'
    },
    setShowGameTransferFlag: (state, action) => {
      state.showGameTransferFlag = action.payload
    },
    setVisiblePreview: (state, action) => {
      state.visiblePreview = action.payload
    },
    setPreviewState: (state, action) => {
      state.previewState = action.payload
    },
    setSuccessVisible: (state, action) => {
      state.successVisible = action.payload
    },
    setBackVisible: (state, actions) => {
      state.backVisible = actions.payload
    },
    setVipVisible: (state, actions) => {
      state.vipVisible = actions.payload
    },
    setErrorModal: (state, action) => {
      state.errorModal.visible = true
      state.errorModal.type = action.payload.type
      state.errorModal.extra = action.payload?.extra || {}
    },
    hideErrorModal: (state, action) => {
      state.errorModal.visible = false
      state.errorModal.type = ''
      state.errorModal.extra = {}
    },
    setUiLoading: (state, action) => {
      state.uiLoading = action.payload
    },
  }
})

const { actions, reducer } = s
export default reducer

export const {
  setServiceState,
  setCopyAddressState,
  setTheme,
  reset,
  setShowHeader,
  setShowFooter,
  setPath,
  setMask,
  hideMask,
  showSideMenu,
  hideSideMenu,
  setWidget,
  setGameTransferMask,
  setVisible,
  setShowModal,
  setShowGameTransferFlag,
  setVisiblePreview,
  setPreviewState,
  setSuccessVisible,
  setBackVisible,
  setVipVisible,
  setErrorModal,
  hideErrorModal,
  setUiLoading
} = actions
