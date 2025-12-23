import React, { useState, useCallback } from 'react'
import { StartFlex } from 'components/El'
import { useDispatch } from 'react-redux'
import { setShowModal } from 'slices/ui'
import { hasMobile } from 'utils'

const isMobile = hasMobile()
export default () => {
  const dispatch = useDispatch()
  const [visible, setVisible] = useState(false)
  const [data, setData] = useState(null)
  const openEmbeddedManualPayment = useCallback(
    ({ data }) => {
      //H5
      isMobile &&
        dispatch(
          setShowModal({
            type: 'Message',
            extra: {
              modalLocation: 'bottom',
              contentStyle: { padding: 0 },
              showTitle: false,
              Custom: (
                <StartFlex
                  height="85vh"
                  style={{ overflow: 'auto' }}
                  flexDirection="column"
                  borderRadius="10px 10px 0 0"
                  bg="#fff"
                >
                  <iframe
                    src={data?.credential?.url}
                    width="100%"
                    height="100%"
                    style={{ border: 'none' }}
                    title="zfkf"
                  />
                </StartFlex>
              )
            }
          })
        )
      //PC端
      setData(data)
      setVisible(true)
    },
    [dispatch]
  )
  const closeEmbeddedManualPayment = useCallback(() => {
    setVisible(false)
    setData(null)
  }, [])
  return {
    visible,
    data,
    openEmbeddedManualPayment,
    closeEmbeddedManualPayment
  }
}
