import { useCallback } from 'react'
import { useDispatch } from 'react-redux'
import { setShowModal } from 'slices/ui'

export default () => {
    const dispatch = useDispatch()
    const handleOpenBindRealName = useCallback((values, callback) => {
        dispatch(setShowModal({ type: 'BindRealName', extra: { values, onComfirm: ({values}) => callback && callback({values})}}))
    }, [dispatch])
    return {
      handleOpenBindRealName
    }
}
