import React, { useState, useCallback, useEffect } from 'react'
import styled from 'styled-components'
import { useSelector, useDispatch } from 'react-redux'
import { getRandomInt } from 'utils'
import { useTranslation } from 'react-i18next'
import { profile, setAvatarUrl } from 'slices/user'
import { MessageModelBottom } from 'components/MessageModel'
import {
  StartFlex,
  ColumnFlex,
  // AroundFlex,
  Img,
  CenterFlex
} from 'components/El'

const avatars = (ctx => {
  let keys = ctx.keys()
  let values = keys.map(ctx)
  return keys.reduce((o, k, i) => {
    o[k] = values[i]
    return o
  }, {})
})(require.context('assets/avatars', true, /.png*/))

const avatarsArr = Object.keys(avatars).map(key => avatars[key])
const defaultRandomAvatarIndex = getRandomInt(0, avatarsArr.length)
const defaultRandomAvatarURL = avatarsArr[defaultRandomAvatarIndex]

const AvatarSelectionModalWrap = styled(ColumnFlex)``
const AvatarSelectionModalContent = styled(StartFlex)`
  height: 50vh;
  overflow: scroll;
  flex-wrap: wrap;
  padding: 10px;
`
// const AvatarSelectionModalFooter = styled(AroundFlex)`
//   border: 0px;
//   border-top-width: 1px;
//   border-style: solid;
//   border-color: rgba(234, 241, 255);
// `
// const Button = styled.div`
//   padding: 15px 0px;
//   width: 100%;
//   text-align: center;
//   cursor: point;
// `
// const AvatarSelectionModalFooterButtonReset = styled(Button)`
//   font-size: 12px;
//   color: #aaaaaa;
// `
// const AvatarSelectionModalFooterButtonGap = styled(Button)`
//   width: 1px;
//   background-color: rgba(234, 241, 255);
// `
// const AvatarSelectionModalFooterButtonConfirm = styled(Button)`
//   font-size: 12px;
//   color: #4080ff;
// `

const AvatarWrap = styled.div`
  box-sizing: border-box;
  position: relative;
  flex: 0 0 20%;
  border: 2px solid ${props => (props.isMatch ? '#24b3a2' : 'white')};
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  margin: 5px 0;
`

const Avatar = styled(Img)`
  border-radius: 50%;
`

const CheckMarkWrap = styled.div`
  position: absolute;
  background: #4080ff;
  border-radius: 50%;
  width: 16px;
  height: 16px;
  right: 0;
  bottom: 0;
`

const CheckMark = styled.div`
  position: absolute;
  transform: rotate(45deg) translate(-50%, -50%);
  left: 24%;
  top: 55%;
  height: 7px;
  width: 3px;
  border-bottom: 2px solid white;
  border-right: 2px solid white;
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
              onClick={() => {
                setSelectedAvatarUrl(url)
                handleConfirm(url)
              }}
              isMatch={isMatch}
            >
              <Avatar src={url} />
              {isMatch && <CheckMarkIcon></CheckMarkIcon>}
            </AvatarWrap>
          )
        })}
      </AvatarSelectionModalContent>
      {/* <AvatarSelectionModalFooter>
        <AvatarSelectionModalFooterButtonReset onClick={handleReset}>
          重置
        </AvatarSelectionModalFooterButtonReset>
        <AvatarSelectionModalFooterButtonGap />
        <AvatarSelectionModalFooterButtonConfirm onClick={handleConfirm}>
          确定
        </AvatarSelectionModalFooterButtonConfirm>
      </AvatarSelectionModalFooter> */}
    </AvatarSelectionModalWrap>
  )
}
const AvatarSelectionModal = ({ avatars, open, setOpen }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { avatar_url } = useSelector(state => state.user)
  const [selectedAvatarUrl, setSelectedAvatarUrl] = useState(avatar_url)

  const handleReset = useCallback(() => {
    setSelectedAvatarUrl(avatar_url)
  }, [avatar_url])

  const handleConfirm = useCallback(
    url => {
      dispatch(setAvatarUrl(url || selectedAvatarUrl))
      setOpen(false)
    },
    [dispatch, selectedAvatarUrl, setOpen]
  )

  useEffect(() => {
    if (!open) {
      handleReset()
    }
  }, [open, handleReset])

  return (
    <MessageModelBottom
      ConfirmModel={() => setOpen(false)}
      mask={open}
      title={t('更换头像')}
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
        height: 'auto',
        background: '#fff',
        zIndex: 1000
      }}
    />
  )
}

export default ({
  size = '60px',
  showEdit = true,
  customHandleClick = null
}) => {
  const dispatch = useDispatch()
  const { avatar_url } = useSelector(state => state.user)
  const [
    avatarSelectionModalVisible,
    setAvatarSelectionModalVisible
  ] = useState(false)

  useEffect(() => {
    dispatch(profile()).catch(console.warn)
  }, [dispatch])

  useEffect(() => {
    if (
      avatar_url === '' ||
      avatarsArr.findIndex(url => url === avatar_url) === -1
    ) {
      dispatch(setAvatarUrl(defaultRandomAvatarURL))
    }
  }, [dispatch, avatar_url])
  return (
    <>
      <CenterFlex
        width={size}
        height={size}
        onClick={() =>
          customHandleClick
            ? customHandleClick()
            : setAvatarSelectionModalVisible(true)
        }
        style={{ position: 'relative', cursor: 'pointer' }}
      >
        <Img
          src={avatar_url || defaultRandomAvatarURL}
          width="100%"
          height="auto"
          style={{ borderRadius: '50%' }}
        />
        {showEdit && (
          <Img
            src={require('assets/icons/bjtx.png')}
            width="15px"
            height="auto"
            style={{
              position: 'absolute',
              bottom: '0',
              right: '-3px'
            }}
          />
        )}
      </CenterFlex>
      <AvatarSelectionModal
        avatars={avatarsArr}
        open={avatarSelectionModalVisible}
        setOpen={setAvatarSelectionModalVisible}
      />
    </>
  )
}
