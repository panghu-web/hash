import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { CenterFlex } from 'components/El'
import IconFont from 'components/IconFont'
import useSoundEffects from 'hooks/useSoundEffects'
import { userSettings } from 'slices/user'
import { Toast } from 'antd-mobile'

export default ({ fontSize = '16px' }) => {
  const { playSound } = useSoundEffects()
  const dispatch = useDispatch()
  const { f_voice, isLoading } = useSelector(state => state.user)
  const [isMuted, setIsMuted] = useState(f_voice === 0)
  const saveSetting = () => {
    if (isLoading) return
    const v = f_voice !== 0 ? 0 : 80
    setIsMuted(v === 0)
    v !== 0 && playSound('click', v)
    dispatch(userSettings({ f_voice: v }))
      .then(res => {})
      .catch(e => {
        Toast.fail(e.message, 2)
        setIsMuted(r => !r)
      })
  }
  return (
    <CenterFlex
      width="auto"
      style={{
        cursor: 'pointer'
      }}
      onClick={saveSetting}
    >
      <IconFont
        className={isMuted ? 'icon-jingyin' : 'icon-sysz'}
        color="active"
        style={{ fontSize }}
      />
    </CenterFlex>
  )
}
