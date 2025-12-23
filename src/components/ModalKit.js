import React from 'react'
import styled from 'styled-components'
import { Modal } from 'antd-mobile'
// import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { setVisible } from 'slices/ui'

import { PickerSelectorContent, PickerSelectorSearchContent } from '../components/ModalKitComponents/PopupContents'

const ModalLayout = styled(Modal)`
  .am-modal-content {
    border-top-left-radius: 20px;
    border-top-right-radius: 20px;
  }
`

const componentMap = {
    pickerSelector: PickerSelectorContent,
    PickerSelectorSearch: PickerSelectorSearchContent
}
export default () => {
    const dispatch = useDispatch()
    const { visible, type, extra = {} } = useSelector(state => state.ui)
    const { styles = {} } = extra
    const Component = componentMap[type]
    const show = visible && componentMap?.hasOwnProperty(type)
    const handleClose = () => {
        dispatch(setVisible(false))
    }
    return show ? (
        <ModalLayout
            popup
            visible={visible}
            onClose={handleClose}
            animationType="slide-up"
            style={{
                ...styles
            }}
        >
            <Component {...extra} onClose={handleClose} />
        </ModalLayout>
    ) : null
}