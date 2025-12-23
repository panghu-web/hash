import React, { useCallback } from 'react'
import { shallowEqual, useDispatch, useSelector } from 'react-redux'
import { setServiceState } from 'slices/ui'
import { StartFlex } from 'components/El'
import Loading from 'components/Loading'
import { setShowModal, setUiLoading } from 'slices/ui'
import { fetchOutSitekfInfo } from 'slices/hash'
import { hasMobile } from 'utils'
const isMobile = hasMobile()

const MessageContent = (props) => {
  const dispatch = useDispatch()
  const { uiLoading } = useSelector(state => state.ui)
  const { extra = {} } = props
  const url = extra?.url || ''
  return (
    <StartFlex
      height="85vh"
      style={{ position: 'relative', overflow: 'auto' }}
      flexDirection="column"
      borderRadius="10px 10px 0 0"
      bg="#fff"
    >
      {uiLoading && (
        <StartFlex
          position="absolute"
          top="0"
          left="0"
          right="0"
          bottom="0"
          zIndex="1"
        >
          <Loading />
        </StartFlex>
      )}
      {url && (
        <iframe
          src={url}
          width="100%"
          height="100%"
          style={{ border: 'none' }}
          title="zfkf"
          onLoad={() => {
            dispatch(setUiLoading(false))
          }}
        />
      )}
      
    </StartFlex>
  )
}
const useService = () => {
  const dispatch = useDispatch()
  const { isAuthenticated} = useSelector(state => state.user)
  const kf = useSelector(state => state.hash.kf, shallowEqual)
  const serviceState = useSelector(state => state.ui.serviceState)
  const handleOpenServiceLink = (k = 'online_kf') => {
    window._open(kf[k], '_blank')
  }
  const handleOpenEmbedIframe = useCallback(
    (k = 'online_kf') => {
      dispatch(setUiLoading(true))
      dispatch(fetchOutSitekfInfo(isAuthenticated)).then((res) => {
        // H5-用内嵌iframe打开
        const url = res?.url || kf[k]
        if  (isMobile) {
            dispatch(
            setShowModal({
              type: 'Message',
              extra: {
                modalLocation: 'bottom',
                contentStyle: { padding: 0 },
                showTitle: false,
                url,
                Custom: MessageContent
              }
            })
          )
        } else {
          // pc-新窗口打开
          dispatch(setUiLoading(false))
          window._open(url, '_blank')
        }
      }).catch(() =>{
        dispatch(setUiLoading(false))
      })

    },
    [dispatch, isAuthenticated, kf]
  )
  const handleOpenServiceModel = () => {
    dispatch(
      setServiceState({
        visible: true
      })
    )
  }
  const handleCloseServiceModel = () => {
    dispatch(
      setServiceState({
        visible: false
      })
    )
  }
  return {
    serviceState,
    handleOpenServiceLink,
    handleOpenEmbedIframe,
    handleOpenServiceModel,
    handleCloseServiceModel
  }
}
export default useService
