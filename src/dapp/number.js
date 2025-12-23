import _BigNumber from 'bignumber.js'

_BigNumber.config({ EXPONENTIAL_AT: 1e9 })

_BigNumber.prototype._toFixed = function(...arg) {
  return new _BigNumber(this.toFixed(...arg)).toString()
}

_BigNumber.prototype._toBg = function() {
  return this
}

_BigNumber.prototype._toHex = function() {
  return `0x${this.toString(16)}`
}

// 格式化数字
export const formatNumber = (_num, dp = 2, rm = 1) => {
  if (_num === '--') return '--'
  return _BigNumber(_num).toFormat(dp, rm)
}

export const BigNumber = _BigNumber
