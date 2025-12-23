/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

/** 读取 store
 *
 * @returns {any|undefined}
 */

export const loadState = () => {
  try {
    const s = localStorage.getItem('state')
    if (s == null) {
      return undefined
    }
    return JSON.parse(s)
  } catch (err) {
    console.warn('load state failed', err)
    return undefined
  }
}

/**
 * 存储store
 * @param state
 */
export const saveState = state => {
  try {
    const s = JSON.stringify(state)
    localStorage.setItem('state', s)
  } catch (err) {
    console.warn('save state failed', err)
  }
}
