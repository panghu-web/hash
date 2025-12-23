/** 读取 store
 *
 * @returns {any|undefined}
 */

export const loadSession = () => {
  try {
    const s = sessionStorage.getItem('sessionValue')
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
export const saveSession = state => {
  try {
    const s = JSON.stringify(state)
    sessionStorage.setItem('sessionValue', s)
  } catch (err) {
    console.warn('save state failed', err)
  }
}

/**
 * 移除session
 */
export const removeSession = () => {
  try {
    sessionStorage.removeItem('sessionValue')
  } catch (err) {
    console.warn('remove state failed', err)
  }
}
