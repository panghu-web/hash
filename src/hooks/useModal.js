import { useCallback } from 'react'
import { useDispatch } from 'react-redux'
import { setShowModal } from 'slices/ui'

export default () => {
    const dispatch = useDispatch()

    // 打开模态框
    const handleOpenModal = useCallback((type, extra = {}) => {
        dispatch(setShowModal({ type, extra }))
    }, [dispatch])

    // 打开模态框并返回 Promise
    const handleOpenModalPromise = useCallback(({ type, extra = {} }) => {
        return new Promise((resolve) => {
            dispatch(setShowModal({
                type,
                extra: {
                    ...extra,
                    onComfirm: (val) => resolve({ action: 'confirm', data: val }),
                    onCancel: (val) => resolve({ action: 'cancel', data: val }),
                    onCallBack: (val) => resolve({ action: 'callback', data: val }),
                }
            }))
        })
    }, [dispatch])

    return { handleOpenModal, handleOpenModalPromise }
}