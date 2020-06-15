// 本地化储存
export const setLocalStorage = (key, value) => {
  if (!key) {
    return
  }
  if (typeof value !== 'string') {
    value = JSON.stringify(value)
  }
  window.localStorage.setItem(key, value)
}

// 本地化读取
export const getLocalStorage = (key) => {
  if (!key) {
    return
  }
  return JSON.parse(window.localStorage.getItem(key))
}

// 本地化移除
export const removeLocalStorage = (key) => {
  if (!key) {
    return
  }
  return window.localStorage.removeItem(key)
}
