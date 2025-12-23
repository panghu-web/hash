const TOKEN_FIELD = 'spinach-token'

const getData = () => {
  JSON.parse(localStorage.getItem(TOKEN_FIELD))
}

const getToken = () => {
  return getData()
}

const saveToken = data => {
  return localStorage.setItem(JSON.stringify(data))
}

const setToken = (name, value) => {
  const token = getToken()
  token[name] = value
  saveToken(token)
}

export { getToken, setToken, saveToken }
