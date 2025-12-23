/**
 * 遮罩层
 */

import React from 'react'
import styled from 'styled-components'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux'
import { setMask, hideSideMenu, setGameTransferMask } from 'slices/ui'
import { hideGameTransfer } from 'slices/gameTransfer'

const Layout = styled.div`
  width: 100%;
  height: 100%;
  background: rgba(20, 30, 57, 0.6);
  display: ${props => (props.maskFlag ? 'block' : 'none')};
  position: fixed;
  z-index: ${props => props.theme.zIndex[2]};
`
const Mask = () => {
  const dispatch = useDispatch()
  const { mask } = useSelector(state => state.ui)
  return (
    <MaskContent
      maskFlag={mask}
      handClick={() => {
        dispatch(hideSideMenu())
        dispatch(setMask())
      }}
    />
  )
}

export const TransferMask = () => {
  const dispatch = useDispatch()
  const { visible } = useSelector(state => state.gameTransfer)
  // const { showGameTransferFlag } = useSelector(state => state.ui)
  return (
    <>
      <MaskContent
        maskFlag={visible}
        handClick={() => {
          dispatch(setGameTransferMask())
          dispatch(hideGameTransfer())
        }}
      />
    </>
  )
}

const MaskContent = ({ maskFlag, handClick }) => {
  return (
    <Layout
      maskFlag={maskFlag}
      onClick={() => {
        handClick()
      }}
    />
  )
}

export default Mask
