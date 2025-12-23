import React, { useState, useCallback, useEffect } from 'react'
import styled from 'styled-components'
import FillImg from './Img'
import { StartFlex, ColumnFlex, AroundFlex } from './Flex'
import MessageModel from './model/MessageModel'
import { useSelector, useDispatch } from 'react-redux'
import { setAvatarUrl } from 'slices/user'

const AvatarSelectionModalWrap = styled(ColumnFlex)``

const AvatarSelectionModalContent = styled(StartFlex)`
  height: 50vh;
  overflow: scroll;
  flex-wrap: wrap;
  padding: 10px;
`

const AvatarSelectionModalFooter = styled(AroundFlex)`
  border: 0px;
  border-top-width: 1px;
  border-style: solid;
  border-color: rgba(234, 241, 255);
`

const Button = styled.div`
  padding: 15px 0px;
  width: 100%;
  text-align: center;
  cursor: point;
`

const AvatarSelectionModalFooterButtonReset = styled(Button)`
  font-size: 12px;
  color: #aaaaaa;
`

const AvatarSelectionModalFooterButtonGap = styled(Button)`
  width: 1px;
  background-color: rgba(234, 241, 255);
`

const AvatarSelectionModalFooterButtonConfirm = styled(Button)`
  font-size: 12px;
  color: #4080ff;
`

const AvatarWrap = styled.div`
  box-sizing: border-box;
  position: relative;
  flex: 0 0 25%;
  border: 4px solid ${props => (props.isMatch ? '#4080ff' : 'white')};
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
`

const Avatar = styled(FillImg)`
  border-radius: 50%;
`

const CheckMarkWrap = styled.div`
  position: absolute;
  background: #4080ff;
  border-radius: 50%;
  width: 24px;
  height: 24px;
  right: -6px;
  bottom: -6px;
`

const CheckMark = styled.div`
  position: absolute;
  transform: rotate(45deg) translate(-50%, -50%);
  left: 24%;
  top: 55%;
  height: 9px;
  width: 4px;
  border-bottom: 5px solid white;
  border-right: 5px solid white;
`

const CheckMarkIcon = () => (
  <CheckMarkWrap>
    <CheckMark></CheckMark>
  </CheckMarkWrap>
)
const Contents = ({
  avatars,
  selectedAvatarUrl,
  handleReset,
  setSelectedAvatarUrl,
  handleConfirm
}) => {
  return (
    <AvatarSelectionModalWrap>
      <AvatarSelectionModalContent>
        {avatars.map(url => {
          const isMatch = url === selectedAvatarUrl
          return (
            <AvatarWrap
              key={url}
              onClick={() => setSelectedAvatarUrl(url)}
              isMatch={isMatch}
            >
              <Avatar src={url} />
              {isMatch && <CheckMarkIcon></CheckMarkIcon>}
            </AvatarWrap>
          )
        })}
      </AvatarSelectionModalContent>
      <AvatarSelectionModalFooter>
        <AvatarSelectionModalFooterButtonReset onClick={handleReset}>
          重置
        </AvatarSelectionModalFooterButtonReset>
        <AvatarSelectionModalFooterButtonGap />
        <AvatarSelectionModalFooterButtonConfirm onClick={handleConfirm}>
          确定
        </AvatarSelectionModalFooterButtonConfirm>
      </AvatarSelectionModalFooter>
    </AvatarSelectionModalWrap>
  )
}
const AvatarSelectionModal = ({ avatars, open, setOpen }) => {
  const dispatch = useDispatch()
  const { avatar_url } = useSelector(state => state.user)
  const [selectedAvatarUrl, setSelectedAvatarUrl] = useState(avatar_url)

  const handleReset = useCallback(() => {
    setSelectedAvatarUrl(avatar_url)
  }, [avatar_url])

  const handleConfirm = useCallback(() => {
    dispatch(setAvatarUrl(selectedAvatarUrl))
    setOpen(false)
  }, [dispatch, selectedAvatarUrl, setOpen])

  useEffect(() => {
    if (!open) {
      handleReset()
    }
  }, [open, handleReset])

  return (
    <MessageModel
      ConfirmModel={() => setOpen(false)}
      mask={open}
      title="请选择头像"
      Contents={Contents}
      hideMaskClick={() => setOpen(false)}
      hideClick={() => setOpen(false)}
      handleConfirm={handleConfirm}
      handleReset={handleReset}
      setSelectedAvatarUrl={setSelectedAvatarUrl}
      selectedAvatarUrl={selectedAvatarUrl}
      avatars={avatars}
      buttonShow={false}
      style={{
        width: '80%',
        height: 'auto',
        background: '#fff'
      }}
    />
  )
}

export default AvatarSelectionModal
