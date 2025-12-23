import v6_CONFIG from './v6'
import m8_CONFIG from './m8'
import { TENANT_ID } from '../constants'

const getConfig = TENANT_ID => {
  const configObj = {
    v6: v6_CONFIG,
    m8: m8_CONFIG
  }
  return configObj[TENANT_ID]
}

const CONFIG = getConfig(TENANT_ID) || {}
document.title = CONFIG.title
export default CONFIG
