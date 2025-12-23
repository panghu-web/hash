import React from 'react'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { setVisible } from 'slices/ui'
import MessageModel from 'components/MessageModel'
import { SecurityRetrieveAccountContent } from './'

export default () => {
  const { t } = useTranslation()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const dispatch = useDispatch()
  const show = visible && type === 'SecurityRetrieveAccountModal'
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t('忘记账号')}
      buttonShow={false}
      extra={extra}
      Contents={SecurityRetrieveAccountContent}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
    />
  ) : null
}
