import { useCallback } from 'react'
import { useSelector } from 'react-redux'
import { Toast } from 'antd-mobile'

const useTgGroup = () => {
  const { tg_url, red_envelope_center } = useSelector(state => state.hash)

  const gotoTgGroup = useCallback(
    props => {
      if (tg_url) {
        window._open(tg_url, '_blank')
      } else {
        Toast.fail('请先配置红包群地址')
      }
    },
    [tg_url]
  )
  return { gotoTgGroup, red_envelope_center }
}

export default useTgGroup
