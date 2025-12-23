import { createSlice } from '@reduxjs/toolkit'

/**
 * 此redux主要用于项目中的一些tab 切换 不参与接口的 优化用户体验tab
 */

const trendTypeTabData = [
  { label: '单双', field: 'ws_ds', trend: 'ws_ds', children: ['单', '双'] },
  { label: '大小', field: 'ws_dx', trend: 'ws_dx', children: ['大', '小'] }
]

// 定义 BetSettingsModal 的 tab 类型
const BET_SETTINGS_TABS = {
  QUICK_AMOUNT: 0, // 编辑快捷金额
  BET_AREA: 1 // 设置投注区域
}
// 所有可用的好路规则
const ALL_PATTERNS = [
  'long',
  'bigroad_jump',
  'bigroad_double_jump',
  'paipai_chain',
  'one_living_two_rooms',
  'meet_jump',
  'chain_chain',
  'slope_road'
]
const initialState = {
  fusionTab: trendTypeTabData[0].field,
  // BetSettingsModal 当前激活的 tab
  betSettingsActiveTab: BET_SETTINGS_TABS.QUICK_AMOUNT,
  // 隐藏投注区域设置 - 按游戏类型存储 默认
  // 格式: { [tyoe]: [] }
  hideBetAreaSettings: {},
  goodRoadRules: ALL_PATTERNS
}

const s = createSlice({
  name: 'panel',
  initialState,
  reducers: {
    /**
     * 融合游戏tab切换 大小/单双
     */
    setFusionTab: (state, action) => {
      console.log(action, 'action')
      state.fusionTab = action.payload
    },
    /**
     * 切换 BetSettingsModal 的 tab
     * @param {number} action.payload - 要切换到的 tab
     */
    setBetSettingsActiveTab: (state, action) => {
      state.betSettingsActiveTab = action.payload
    },
    /**
     * 设置需要隐藏的玩法
     * @param {object} action.payload - { gameName: string, selectedChildTypes: string[] }
     */
    setHideBetAreaSettings: (state, action) => {
      // type 游戏类型 groupType 游戏子类型
      const { type, groupKey } = action?.payload || {}
      if (!type || !groupKey) return
      /**
       * 如果已有type 则追加 如果没有 则新增
       * 如果当前type 中 已有 groupType 则移除 如果没有 则增加 flag 开关
       */
      // 如果当前type不存在 则新增
      if (!state.hideBetAreaSettings[type]) {
        state.hideBetAreaSettings[type] = [groupKey]
        return
      }
      const list = state.hideBetAreaSettings[type] || []
      const index = list.indexOf(groupKey)
      if (index > -1) {
        // 已存在 移除
        list.splice(index, 1)

        // 如果移除后为空 清除type
        if (list.length === 0) {
          delete state.hideBetAreaSettings[type]
        }
      } else {
        // 不存在 追加
        list.push(groupKey)
      }
    },
    /**
     * 设置可显示的好路规则
     */
    setGoodRoadRulesStiings: (state, action) => {
      state.goodRoadRules = action.payload
    }
  }
})
const { actions, reducer } = s
export default reducer
export const {
  setFusionTab,
  setBetSettingsActiveTab,
  setGoodRoadRulesStiings,
  setHideBetAreaSettings
} = actions

export { trendTypeTabData, BET_SETTINGS_TABS, ALL_PATTERNS }
