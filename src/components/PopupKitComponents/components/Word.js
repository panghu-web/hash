import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { getLocalCache, removeLocalCache, setLocalCache } from 'utils'
import { setShowModal } from 'slices/ui'

import { Text, BetweenFlex, StartFlex } from 'components/El'
import { useTranslation } from 'react-i18next'
import { Img } from 'components/El'
const IMAGES = {
  checked: require('assets/icons/c.png'),
  unChecked: require('assets/icons/unc.png')
}

const Word = ({ setFieldValue }) => {
  const { t } = useTranslation()
  const value = getLocalCache('c') || {}
  const [checked, setChecked] = useState(Boolean(value))
  const c = {
    checked: true
  }
  useEffect(() => {
    if (value && value.checked) {
      setChecked(true)
    }
    checked && setLocalCache('c', c)
  }, [value, c, checked])
  const dispatch = useDispatch()
  return (
    <BetweenFlex marginTop="10px">
      <StartFlex
        width="auto"
        onClick={() => {
          setChecked(!checked)
          if (checked) {
            removeLocalCache('c')
            removeLocalCache('up')
            removeLocalCache('info')
          } else {
            setLocalCache('c', c)
          }
        }}
      >
        <Img
          src={checked ? IMAGES.checked : IMAGES.unChecked}
          width="14px"
          height="auto"
        />
        <Text fontSize="14px" color="#575e71" ml="3px" lineHeight="14px">
          {t('记住密码')}
        </Text>
      </StartFlex>

      <Text
        fontSize="14px"
        lineHeight="14px"
        color="active"
        style={{
          cursor: 'pointer'
        }}
        onClick={() => {
          // navigate('/change_password')
          dispatch(
            setShowModal({
              type: 'RetrievePasswordModal',
              extra: {
                maxWidth: '500px'
              }
            })
          )
        }}
      >
        {t('忘记密码?')}
      </Text>
    </BetweenFlex>
  )
}

export default Word
