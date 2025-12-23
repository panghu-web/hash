import { createSlice } from '@reduxjs/toolkit'
import { API } from '../constants'

const initialState = {
  loading: false,
  error: null,
  iframeLaunchGame: {
    visible: false
  }
}

const s = createSlice({
  name: 'global',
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
    openIframeLaunchGame: (state, action) => {
      const { url, ...ac } = action.payload
      state.iframeLaunchGame = {
        visible: true,
        ...ac,
        url: url?.startsWith('https') ? url : `${API}${url}`
      }
    },
    closeIframeLaunchGame: (state, action) => {
      state.iframeLaunchGame = {
        visible: false
      }
    }
  }
})
const { actions, reducer } = s
export default reducer
export const {
  isLoading,
  setError,
  clearError,
  openIframeLaunchGame,
  closeIframeLaunchGame
} = actions
