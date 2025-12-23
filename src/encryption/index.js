import fernet from 'fernet'

export const ENCRYPTION_KEY = '0oh6986UyQL-5jpkLeW1MrerzJmfee56BhTt9L6UZS4='

const secret = new fernet.Secret(ENCRYPTION_KEY)

const token = new fernet.Token({
  secret: secret
})

export const encrypt = value => token.encode(value)
export const decrypt = token => {
  let res = ''
  try {
    res = new fernet.Token({
      secret: secret,
      token,
      ttl: 0
    }).decode()
  } catch (e) {}
  return res
}
