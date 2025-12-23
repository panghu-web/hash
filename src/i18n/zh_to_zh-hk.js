const fs = require('fs')
const path = require('path')
const convert = require('chinese_convert')

const inJson = fs.readFileSync(path.resolve(__dirname, './language/zh.json'))
const inObj = JSON.parse(inJson)

const outObj = Object.keys(inObj).reduce((acc, key) => {
  acc[key] = convert.cn2tw(inObj[key])
  return acc
}, {})

const outJson = JSON.stringify(outObj)

fs.writeFileSync(path.resolve(__dirname, './language/hk.json'), outJson)
