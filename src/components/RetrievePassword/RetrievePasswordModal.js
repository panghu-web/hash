import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { setVisible } from 'slices/ui'
import MessageModel from 'components/MessageModel'
import { Retrieve } from './'

export default () => {
  const { t } = useTranslation()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const dispatch = useDispatch()
  const show = visible && type === 'RetrievePasswordModal'
  const [title, setTitle] = useState('找回密码')


  // const show = true
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t(title)}
      buttonShow={false}
      extra={extra}
      Contents={Retrieve}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
      setTitle={setTitle}
      style={{
        zIndex: 20
      }}
    />
  ) : null
}
