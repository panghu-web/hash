/**
 * 存储浏览器localStorage
 * @param {String} key
 * @param {Object | String} value
 */
export const setLocalCache = (key, value) => {
  if (typeof value === 'object') {
    value = JSON.stringify(value)
  }
  window.localStorage.setItem(key, value)
}

/**
 * 获取浏览器localStorage
 * @param {String} key
 * @returns Object | String
 */
export const getLocalCache = key => {
  const data = window.localStorage.getItem(key)
  try {
    return JSON.parse(data)
  } catch (err) {
    return data
  }
}

/**
 * 删除浏览器localStorage
 * @param {String} key
 */
export const removeLocalCache = key => {
  window.localStorage.removeItem(key)
}

export function clearLocalStorageByRegex(regex) {
  const keys = [];
  for (let i = 0; i < localStorage.length; i++) {
    keys.push(localStorage.key(i));
  }
  keys.forEach(key => {
    if (regex.test(key)) {
      console.log(`Deleting key: ${key}`);
      localStorage.removeItem(key);
    }
  });
}